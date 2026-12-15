#!/usr/bin/env node
// Checagens automáticas de acabamento para peças de design HTML/CSS (post, carrossel, banner).
// Nasceram das lições recorrentes do QA: transformam regra em código para não custar tokens
// (ver documentacao/autoaprendizado.md). Rodar antes de mandar a peça ao QA.
//
// Uso:
//   node ferramentas/verificar-design.mjs <pasta-da-peca> [--json]
//
// A pasta precisa ter peca.json (o mesmo de exportar-design.mjs). Checa em cada página:
//   ERRO  logo/ícone da marca na variante errada para o fundo (marca/logotipos/LEIAME.md:
//         o nome do arquivo indica a cor do FUNDO: *-preto = fundo escuro, *-branco = fundo claro)
//   ERRO  peca.json ausente (a peça não reexporta com a ferramenta do estúdio)
//   AVISO aspas retas (") em texto visível; use aspas tipográficas “ ”
//   AVISO palavra curta (1–2 letras) sozinha no fim de uma linha
//   AVISO última linha de um bloco com uma palavra só
//   AVISO corpo de texto < 28 px ou rótulo curto < 20 px (em canvas de 1080 px de largura)
// Saída: 0 = sem erros · 1 = erros · 2 = uso incorreto / ambiente.

import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const pasta = args.find((a) => !a.startsWith("--"));
const json = args.includes("--json");
if (!pasta) {
  console.error("Uso: node ferramentas/verificar-design.mjs <pasta-da-peca> [--json]");
  process.exit(2);
}

const erros = [];
const avisos = [];
const manifestoPath = join(pasta, "peca.json");
if (!existsSync(manifestoPath)) {
  erros.push("peca.json ausente: crie { \"formato\": \"<id>\", \"paginas\": [\"slide-01.html\", …] } para a peça reexportar com exportar-design.mjs.");
  relatar();
}
const manifesto = JSON.parse(readFileSync(manifestoPath, "utf8"));
const fmt = JSON.parse(readFileSync(join(aqui, "formatos.json"), "utf8")).formatos[manifesto.formato] || {};
const largura = manifesto.largura || fmt.largura;
const altura = manifesto.altura || fmt.altura;
if (!largura || !altura) {
  console.error(`Formato "${manifesto.formato}" sem dimensões.`);
  process.exit(2);
}

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Playwright não encontrado (já vem no ambiente de nuvem; localmente: npm i -D playwright).");
  process.exit(2);
}

const navegador = await chromium.launch();
const pagina = await (await navegador.newContext({ viewport: { width: largura, height: altura } })).newPage();
await pagina.route(/^https?:\/\//, (r) => r.abort());

for (const arq of manifesto.paginas || ["index.html"]) {
  await pagina.goto(pathToFileURL(resolve(pasta, arq)).href, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  const r = await pagina.evaluate(({ largura }) => {
    const out = { erros: [], avisos: [] };
    const cor = (s) => {
      const m = s.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return { r, g, b, a };
    };
    const lum = ({ r, g, b }) => {
      const c = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
    };
    const fundo = (el) => {
      for (let e = el.parentElement; e; e = e.parentElement) {
        const c = cor(getComputedStyle(e).backgroundColor);
        if (c && c.a > 0.5) return c;
      }
      return { r: 255, g: 255, b: 255 };
    };
    const visivel = (el) => {
      const cs = getComputedStyle(el);
      const rc = el.getBoundingClientRect();
      return cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05 && rc.width > 0 && rc.height > 0;
    };
    const nome = (el) => el.id ? `#${el.id}` : el.className && typeof el.className === "string" ? `.${el.className.trim().split(/\s+/)[0]}` : el.tagName.toLowerCase();

    // 1. Variante do logo × cor do fundo
    for (const img of document.querySelectorAll("img")) {
      const m = (img.getAttribute("src") || "").match(/(logo|icon)-(preto|branco)\.(png|svg|webp)/i);
      if (!m || !visivel(img)) continue;
      const escuro = lum(fundo(img)) < 0.4;
      const pedido = m[2].toLowerCase() === "preto" ? "escuro" : "claro";
      if ((pedido === "escuro") !== escuro)
        out.erros.push(`${m[0]} sobre fundo ${escuro ? "escuro" : "claro"}: o nome indica fundo ${pedido}. Use ${m[1]}-${escuro ? "preto" : "branco"}.${m[3]} (marca/logotipos/LEIAME.md).`);
    }

    // 2–4. Texto visível
    const curtas = /^(a|à|o|e|é|ou|de|da|do|em|na|no|um|as|os|ao|se)$/i;
    const blocos = [...document.querySelectorAll("body *")].filter((el) =>
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && visivel(el));
    for (const el of blocos) {
      const texto = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("");
      if (texto.includes('"')) out.avisos.push(`${nome(el)}: aspas retas em "${texto.trim().slice(0, 40)}…". Use aspas tipográficas “ ”.`);
      // Corpo (4+ palavras) pede ≥ 28 px; rótulos curtos (n/N, "Deslize", tags) podem ir a 20 px.
      const tam = parseFloat(getComputedStyle(el).fontSize) * (1080 / largura);
      const corpo = texto.trim().split(/\s+/).length >= 4;
      if (tam < (corpo ? 28 : 20)) out.avisos.push(`${nome(el)}: ${corpo ? "corpo" : "rótulo"} de ${tam.toFixed(0)} px (mínimo ${corpo ? 28 : 20} px em 1080 de largura).`);
      // Posição de cada palavra para reconstruir as linhas renderizadas
      const palavras = [];
      for (const n of el.childNodes) {
        if (n.nodeType !== 3) continue;
        const re = /\S+/g;
        let m;
        while ((m = re.exec(n.textContent))) {
          const rg = document.createRange();
          rg.setStart(n, m.index);
          rg.setEnd(n, m.index + m[0].length);
          const rc = rg.getClientRects()[0];
          if (rc) palavras.push({ p: m[0], top: Math.round(rc.top) });
        }
      }
      if (palavras.length < 3) continue;
      const linhas = [];
      for (const w of palavras) {
        const ult = linhas[linhas.length - 1];
        if (ult && Math.abs(ult.top - w.top) < 4) ult.p.push(w.p);
        else linhas.push({ top: w.top, p: [w.p] });
      }
      if (linhas.length < 2) continue;
      linhas.slice(0, -1).forEach((l, i) => {
        const fim = l.p[l.p.length - 1].replace(/[.,;:!?…]$/, "");
        if (curtas.test(fim)) out.avisos.push(`${nome(el)}: "${fim}" sozinha no fim da linha ${i + 1}. Quebre com &nbsp; ou text-wrap: pretty.`);
      });
      const ultima = linhas[linhas.length - 1];
      if (ultima.p.length === 1) out.avisos.push(`${nome(el)}: última linha só com "${ultima.p[0]}". Reequilibre a quebra (text-wrap: pretty / balance).`);
    }
    return out;
  }, { largura });
  r.erros.forEach((e) => erros.push(`${arq}: ${e}`));
  r.avisos.forEach((a) => avisos.push(`${arq}: ${a}`));
}
await navegador.close();
relatar();

function relatar() {
  if (json) console.log(JSON.stringify({ pasta, erros, avisos }, null, 2));
  else {
    console.log(`${erros.length ? "REPROVADO" : "APROVADO"} · verificar-design · ${pasta}`);
    erros.forEach((e) => console.log(`  ERRO  ${e}`));
    avisos.forEach((a) => console.log(`  AVISO ${a}`));
  }
  process.exit(erros.length ? 1 : 0);
}
