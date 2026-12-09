#!/usr/bin/env node
// Comps do carrossel v04 (L3 e L5, 1080×1350) — art-director, 2026-12-09.
// Textos: criacao/copy.md v04. Componentes: ../componentes.mjs + ../componentes.css. Fundo liso (sem brilho).
// Uso: node criacao/comps-carrossel-v04/montar.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import * as C from "../componentes.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const W = 1080, H = 1350, X = 540;
const icone = `<img class="logo" src="../../producao/recursos/logotipos/icon-preto.png" alt="Movix Track" style="left:96px;top:1210px;width:44px">`;
const cabeca = (titulo, apoio) => `<header class="abs" style="left:96px;top:112px;width:888px">
<h1 style="margin:0;font:600 72px/1.08 var(--fonte-display);letter-spacing:-0.025em;text-wrap:balance">${titulo}</h1>
<p style="margin:28px 0 0;font:400 34px/1.42 var(--fonte-texto);color:var(--cor-texto-2);text-wrap:pretty;max-width:888px">${apoio}</p></header>`;

// ---------- L3 · A equipe (lista: bloco à esquerda, nome + função à direita) ----------
const item = (g, nome, funcao, opt = {}) => `<div style="display:flex;gap:16px;align-items:flex-start">
<div style="position:relative;width:80px;height:80px;flex:none">${C.bloco({ cx: 40, cy: 40, lado: 80, g, tracejado: !!opt.tracejado })}</div>
<div style="display:flex;flex-direction:column;gap:2px;padding-top:4px;min-width:0">
<span style="font:600 38px/1.2 var(--fonte-texto);color:var(--cor-texto)">${nome}</span>
<span style="font:400 30px/1.25 var(--fonte-texto);color:var(--cor-texto-2);text-wrap:pretty">${funcao}</span></div></div>`;
const grupo = (nome, itens) => `<section style="display:flex;flex-direction:column;gap:14px"><h2 style="margin:0 0 -4px;font:500 48px/1.15 var(--fonte-display);letter-spacing:-0.015em;color:var(--cor-texto-agente)">${nome}</h2>${itens.join("")}</section>`;
const L3 = [
  cabeca("Quem faz o quê.", "O diretor escolhe quem participa de cada pedido. Nem todo pedido usa a equipe toda."),
  `<div class="abs" style="left:96px;top:345px;display:flex;gap:24px;align-items:center;width:888px">
<div style="position:relative;width:112px;height:112px;flex:none">${C.bloco({ cx: 56, cy: 56, lado: 112, g: "diretor", diretor: true })}</div>
<div style="display:flex;flex-direction:column;gap:2px"><span style="font:600 38px/1.2 var(--fonte-texto)">Diretor<span style="font-weight:400;color:var(--cor-texto-2)"> · agente de IA</span></span>
<span style="font:400 30px/1.25 var(--fonte-texto);color:var(--cor-texto-2)">seu único contato; distribui o trabalho</span></div></div>`,
  C.linhas([["M152 473V497", "l-ativa"], ["M96 497H984", "l-ativa"]], W, H),
  `<div class="abs" style="left:96px;top:525px;width:428px;display:flex;flex-direction:column;gap:32px">
${grupo("Estratégia", [item("pesquisador", "Pesquisador", "levanta os fatos"), item("estrategista", "Estrategista", "define mensagem, público e canal")])}
${grupo("Criação", [item("redator", "Redator", "escreve títulos, legendas e roteiros"), item("diretor-arte", "Diretor de arte", "define como a peça vai parecer")])}</div>`,
  `<div class="abs" style="left:556px;top:525px;width:428px;display:flex;flex-direction:column;gap:32px">
${grupo("Produção", [item("designer", "Designer", "monta posts e carrosséis"), item("motion", "Diretor de vídeo", "faz vídeos e animações"), item("artista-3d", "Artista 3D", "cria cenas em 3D, quando a peça pede", { tracejado: true })])}
${grupo("Qualidade", [item("revisor", "Revisor", "confere tudo e dá nota")])}</div>`,
  icone,
];

// ---------- L5 · A revisão (fluxo vertical centrado de 3 nós + um desvio lateral) ----------
const seta = (x, y, ang, cls) => `<path d="M-9 -8 0 0 -9 8" transform="translate(${x} ${y}) rotate(${ang})" class="${cls}"/>`;
const L5 = [
  cabeca("Nenhuma peça chega a você sem revisão.", "O revisor confere e dá nota. Abaixo de 85 em 100, volta para quem fez. Não passou em duas rodadas? A decisão volta para você."),
  C.peca({ cx: X, y: 500, w: 96 }),
  `<svg class="linhas" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
<path d="M${X} 636V680" class="l-ativa"/>${seta(X, 684, 90, "l-ativa")}
<path d="M612 740H728" class="l-ativa l-tracejada"/>${seta(732, 740, 0, "l-ativa")}
<path d="M728 772H616" class="l-ativa l-tracejada"/>${seta(612, 772, 180, "l-ativa")}
<path d="M${X} 930V1014" class="l-voce"/>${seta(X, 1018, 90, "l-voce")}</svg>`,
  C.bloco({ cx: X, cy: 756, lado: 112, g: "revisor" }),
  C.rotuloH({ cx: X, y: 828, r: "Revisor", s: "confere e dá nota", tam: 38, tamS: 30 }),
  C.bloco({ cx: 792, cy: 756, lado: 80, g: "redator" }),
  C.bloco({ cx: 888, cy: 756, lado: 80, g: "diretor-arte" }),
  `<div class="rotulo" style="left:840px;top:828px;--r-tam:38px;--s-tam:30px"><span class="r">Não passou:</span><span class="s">quem fez corrige</span><span class="s" style="margin-top:0">(até 2 rodadas)</span></div>`,
  `<div class="abs" style="right:${W - 516}px;top:944px;text-align:right;white-space:nowrap"><div style="font:600 30px/1.3 var(--fonte-texto)">Passou: 85 ou mais,</div><div style="font:400 30px/1.3 var(--fonte-texto);color:var(--cor-texto-2)">sem erro grave</div></div>`,
  C.voce({ cx: X, y: 1030, lado: 96, rotulo: true, tamRotulo: 40, gap: 16 }),
  `<div class="abs" style="left:620px;top:1046px;white-space:nowrap"><div style="font:400 30px/1.3 var(--fonte-texto);color:var(--cor-texto-2)">Ainda não passou?</div><div style="font:600 30px/1.3 var(--fonte-texto);color:var(--cor-voce)">Você decide.</div></div>`,
  icone,
];

const pagina = (titulo, corpo) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<!-- GERADO por montar.mjs (comps do carrossel v04). Textos: copy.md v04. Não editar à mão. -->
<title>Comp carrossel v04 · ${titulo}</title>
<link rel="stylesheet" href="../componentes.css">
<style>html,body{width:${W}px;height:${H}px;overflow:hidden}.quadro{width:${W}px;height:${H}px}</style>
</head>
<body>
<main class="quadro">
${corpo.join("\n")}
</main>
</body>
</html>
`;
const Q = [["L3-equipe-v04", "lâmina 3 · A equipe", L3], ["L5-revisao-v04", "lâmina 5 · A revisão", L5]];
for (const [id, t, c] of Q) writeFileSync(join(AQUI, `${id}.html`), pagina(t, c));

let chromium;
for (const base of [AQUI, "/opt/node-tools/"]) { try { ({ chromium } = createRequire(join(base, "x.js"))("playwright")); break; } catch {} }
const nav = await chromium.launch();
const pg = await nav.newPage({ viewport: { width: W, height: H } });
for (const [id] of Q) {
  await pg.goto(pathToFileURL(join(AQUI, `${id}.html`)).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(150);
  const info = await pg.evaluate(() => {
    const fontes = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replaceAll('"', "")} ${f.weight}`);
    const caixas = [];
    document.querySelectorAll("main span, main div, main h1, main h2, main p").forEach((e) => {
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      caixas.push({ t: e.textContent.trim().slice(0, 30), px: cs.fontSize, x0: Math.round(r.left), x1: Math.round(r.right), y0: Math.round(r.top), y1: Math.round(r.bottom), linhas: Math.round(r.height / parseFloat(cs.lineHeight)) });
    });
    return { fontes, caixas };
  });
  const fora = info.caixas.filter((b) => b.x0 < 96 || b.x1 > 984 || b.y1 > 1200);
  console.log(id, "| fontes:", info.fontes.join(", "), "| fora da zona:", fora.length ? JSON.stringify(fora) : 0);
  console.log(info.caixas.map((b) => `${b.t} [${b.px}] ${b.x0}-${b.x1} × ${b.y0}-${b.y1} (${b.linhas} l)`).join("\n"));
  await pg.screenshot({ path: join(AQUI, `${id}.png`) });
}
// conferência no tamanho do feed: 390 px de largura
const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:#1b1f2a;display:flex;gap:24px}img{display:block;width:390px;border:1px solid #3a4256}</style></head><body>${Q.map(([id]) => `<img src="${id}.png">`).join("")}</body></html>`;
writeFileSync(join(AQUI, "_folha.html"), html);
const p2 = await nav.newPage({ viewport: { width: 2 * 390 + 3 * 24 + 4, height: 540 } });
await p2.goto(pathToFileURL(join(AQUI, "_folha.html")).href);
await p2.screenshot({ path: join(AQUI, "folha-390.png"), fullPage: true });
await nav.close();
