#!/usr/bin/env node
// Checagem automática de tempo de leitura em composições HyperFrames (GSAP).
// Nasceu de uma lição recorrente do QA (texto que fica legível por pouco tempo) e a transforma
// em código para não custar tokens (ver documentacao/autoaprendizado.md). Rodar antes do render final.
//
// Uso:
//   node ferramentas/verificar-motion.mjs <pasta-da-composicao> [--arquivo index.html] [--json]
//
// Requer: `npm install` já feito na pasta da composição (gsap local) e Playwright.
// Para cada clip ([data-start]) com texto, percorre a timeline window.__timelines[<id>] em passos
// de 50 ms e mede o maior intervalo contínuo em que TODO o texto do clip está legível
// (opacidade efetiva ≥ 0,9, visível e dentro do quadro). Compara com:
//   ERRO  legível por menos que max(1,0 s, palavras ÷ 3)  (teto de 3 palavras/s de redacao-publicitaria)
//   AVISO legível por menos que 1,5 s
// Saída: 0 = sem erros · 1 = erros · 2 = uso incorreto / ambiente.

import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const pasta = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--arquivo");
const arquivo = opt("--arquivo") ?? "index.html";
const json = args.includes("--json");
if (!pasta || !existsSync(join(pasta, arquivo))) {
  console.error("Uso: node ferramentas/verificar-motion.mjs <pasta-da-composicao> [--arquivo index.html] [--json]");
  process.exit(2);
}
let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Playwright não encontrado (já vem no ambiente de nuvem; localmente: npm i -D playwright).");
  process.exit(2);
}

const PASSO = 0.05;
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.route(/^https?:\/\//, (r) => r.abort());
await pagina.goto(pathToFileURL(resolve(pasta, arquivo)).href, { waitUntil: "load" });
await pagina.evaluate(() => document.fonts.ready);

const resultado = await pagina.evaluate((PASSO) => {
  const raiz = document.querySelector("[data-composition-id]");
  if (!raiz) return { falha: "Nenhum elemento com data-composition-id." };
  const tl = (window.__timelines || {})[raiz.dataset.compositionId];
  if (!tl) return { falha: `window.__timelines["${raiz.dataset.compositionId}"] não encontrada (gsap instalado na pasta?).` };
  const W = Number(raiz.dataset.width) || innerWidth, H = Number(raiz.dataset.height) || innerHeight;
  const total = Number(raiz.dataset.duration) || tl.duration();
  const clips = [...raiz.querySelectorAll("[data-start]")];
  const folhas = (el) => [...el.querySelectorAll("*")].concat(el).filter((e) =>
    [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const comTexto = clips.map((c) => ({ c, f: folhas(c) })).filter((x) => x.f.length);
  const opac = (e) => { let o = 1; for (; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === "hidden" || cs.display === "none") return 0; o *= Number(cs.opacity); } return o; };
  const dentro = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= -1 && r.top >= -1 && r.right <= W + 1 && r.bottom <= H + 1; };
  const medidas = comTexto.map(({ c, f }) => ({ id: c.id || c.className, texto: (c.innerText || c.textContent).replace(/\s+/g, " ").trim(), atual: 0, melhor: 0, inicio: null, melhorInicio: null }));
  for (let t = 0; t <= total + 1e-6; t += PASSO) {
    tl.seek(t, false);
    for (const c of clips) { const s = Number(c.dataset.start), d = Number(c.dataset.duration); c.style.visibility = t >= s && t < s + d ? "visible" : "hidden"; }
    comTexto.forEach(({ f }, i) => {
      const m = medidas[i];
      const ok = f.every((e) => opac(e) >= 0.9 && dentro(e));
      if (ok) { if (m.atual === 0) m.inicio = t; m.atual += PASSO; if (m.atual > m.melhor) { m.melhor = m.atual; m.melhorInicio = m.inicio; } }
      else m.atual = 0;
    });
  }
  return { total, medidas: medidas.map(({ id, texto, melhor, melhorInicio }) => ({ id, texto, legivel_s: Number(melhor.toFixed(2)), a_partir_de_s: melhorInicio == null ? null : Number(melhorInicio.toFixed(2)) })) };
}, PASSO);
await navegador.close();

if (resultado.falha) { console.error(resultado.falha); process.exit(2); }
const erros = [], avisos = [];
for (const m of resultado.medidas) {
  const palavras = m.texto.split(/\s+/).filter(Boolean).length;
  const minimo = Math.max(1, palavras / 3);
  const linha = `${m.id}: "${m.texto}" legível por ${m.legivel_s.toFixed(2)} s${m.a_partir_de_s != null ? ` (a partir de ${m.a_partir_de_s.toFixed(2)} s)` : ""}`;
  if (m.legivel_s + PASSO < minimo) erros.push(`${linha}; mínimo ${minimo.toFixed(2)} s para ${palavras} palavra(s). Entre mais cedo ou saia mais tarde.`);
  else if (m.legivel_s + PASSO < 1.5) avisos.push(`${linha}; recomendado ≥ 1,5 s.`);
}
if (json) console.log(JSON.stringify({ pasta, ...resultado, erros, avisos }, null, 2));
else {
  console.log(`${erros.length ? "REPROVADO" : "APROVADO"} · verificar-motion · ${pasta}`);
  erros.forEach((e) => console.log(`  ERRO  ${e}`));
  avisos.forEach((a) => console.log(`  AVISO ${a}`));
}
process.exit(erros.length ? 1 : 0);
