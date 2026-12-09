#!/usr/bin/env node
// PDF com TEXTO VIVO do carrossel v05 (ciclo de correção 1 do CD, item 6).
// Diferente de ferramentas/exportar-design.mjs (que imprime os PNGs como imagens), este script imprime
// as próprias lâminas HTML: o texto fica selecionável/pesquisável e as fontes do projeto são embutidas.
// Uso: node exportar-pdf-vivo.mjs <arquivo-de-saida.pdf>
// Como funciona: junta o <main class="lamina"> das 8 lâminas (peca.json) num único documento temporário
// nesta pasta (mesmo estilos.css, mesmos caminhos relativos), uma lâmina por página de 1080×1350 px,
// e chama page.pdf() com fundo impresso. Rede externa bloqueada; confere document.fonts antes de imprimir.
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const saida = process.argv[2];
if (!saida) { console.error("Uso: node exportar-pdf-vivo.mjs <saida.pdf>"); process.exit(2); }
let chromium;
for (const base of [AQUI, "/home/user/MovixTrack/ferramentas/", "/opt/node-tools/"]) {
  try { ({ chromium } = createRequire(join(base, "x.js"))("playwright")); break; } catch {}
}
if (!chromium) { console.error("Playwright não encontrado."); process.exit(2); }

const peca = JSON.parse(readFileSync(join(AQUI, "peca.json"), "utf8"));
const W = peca.largura, H = peca.altura;
const laminas = peca.paginas.map((arq) => {
  const html = readFileSync(join(AQUI, arq), "utf8");
  return html.slice(html.indexOf("<main"), html.lastIndexOf("</main>") + 7);
});
const doc = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${peca.nome}</title>
<link rel="stylesheet" href="estilos.css">
<style>@page{size:${W}px ${H}px;margin:0}html,body{width:${W}px;height:auto;overflow:visible}
.lamina{break-after:page;page-break-after:always}.lamina:last-child{break-after:auto;page-break-after:auto}</style>
</head><body>${laminas.join("\n")}</body></html>`;
const tmp = join(AQUI, ".pdf-vivo-temp.html");
writeFileSync(tmp, doc);

const nav = await chromium.launch();
const pg = await nav.newPage({ viewport: { width: W, height: H } });
await pg.route(/^https?:\/\//, (r) => r.abort());
await pg.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
await pg.evaluate(() => document.fonts.ready);
const falhas = await pg.evaluate(() => [...document.fonts].filter((f) => f.status === "error").map((f) => f.family));
await pg.pdf({ path: resolve(saida), width: `${W}px`, height: `${H}px`, printBackground: true, preferCSSPageSize: true });
await nav.close();
unlinkSync(tmp);
console.log(`PDF (texto vivo) gerado: ${resolve(saida)} · ${laminas.length} páginas${falhas.length ? " · AVISO fontes com erro: " + falhas.join(", ") : ""}`);
