#!/usr/bin/env node
// Exporta uma peça de design HTML/CSS para PNG (uma imagem por página) e, opcionalmente, PDF multipágina.
// Uso:
//   node ferramentas/exportar-design.mjs <pasta-da-peca> --saida <pasta> [--pdf] [--escala 1]
// A pasta da peça deve conter peca.json:
//   { "formato": "instagram-feed-retrato", "paginas": ["slide-01.html", "slide-02.html"] }
//   (largura/altura vêm do formato em ferramentas/formatos.json; podem ser sobrescritas em peca.json)
// Requer Playwright + Chromium (já presentes no ambiente de nuvem; localmente: npx playwright install chromium).

import { readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opc = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const pasta = args.find((a, i) => !a.startsWith("--") && !["--saida", "--escala"].includes(args[i - 1]));
const saida = opc("--saida");
const escala = Number(opc("--escala") || 1);
const comPdf = args.includes("--pdf");

if (!pasta || !saida) {
  console.error("Uso: node ferramentas/exportar-design.mjs <pasta-da-peca> --saida <pasta> [--pdf] [--escala 1]");
  process.exit(2);
}

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  console.error("Playwright não encontrado. Instale localmente (npm i -D playwright && npx playwright install chromium) ou rode no ambiente de nuvem.");
  process.exit(2);
}

const manifestoPath = join(pasta, "peca.json");
if (!existsSync(manifestoPath)) {
  console.error(`peca.json não encontrado em ${pasta}`);
  process.exit(2);
}
const manifesto = JSON.parse(readFileSync(manifestoPath, "utf8"));
const specs = JSON.parse(readFileSync(join(aqui, "formatos.json"), "utf8"));
const fmt = specs.formatos[manifesto.formato] || {};
const largura = manifesto.largura || fmt.largura;
const altura = manifesto.altura || fmt.altura;
const paginas = manifesto.paginas || ["index.html"];
if (!largura || !altura) {
  console.error(`Formato "${manifesto.formato}" sem dimensões. Defina largura/altura em peca.json.`);
  process.exit(2);
}

mkdirSync(saida, { recursive: true });
const navegador = await chromium.launch();
const contexto = await navegador.newContext({ viewport: { width: largura, height: altura }, deviceScaleFactor: escala });
const pagina = await contexto.newPage();
const gerados = [];
const avisos = [];

// Bloqueia rede externa: a peça deve ser autocontida (fontes e imagens locais).
await pagina.route(/^https?:\/\//, (rota) => {
  avisos.push(`Requisição externa bloqueada: ${rota.request().url()}`);
  rota.abort();
});

for (const arq of paginas) {
  const caminho = resolve(pasta, arq);
  await pagina.goto(pathToFileURL(caminho).href, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  const transbordo = await pagina.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
  if (transbordo.w > largura || transbordo.h > altura) avisos.push(`${arq}: conteúdo transborda o canvas (${transbordo.w}x${transbordo.h}).`);
  const fontesFalhas = await pagina.evaluate(() => [...document.fonts].filter((f) => f.status === "error").map((f) => f.family));
  if (fontesFalhas.length) avisos.push(`${arq}: fontes não carregadas: ${fontesFalhas.join(", ")}`);
  const png = join(saida, basename(arq).replace(/\.html?$/i, ".png"));
  await pagina.screenshot({ path: png, clip: { x: 0, y: 0, width: largura, height: altura } });
  gerados.push(png);
}

if (comPdf) {
  // Monta um HTML temporário com cada página como imagem de página inteira e imprime em PDF.
  const pdfPath = join(saida, `${manifesto.nome || basename(resolve(pasta))}.pdf`);
  const html = `<!doctype html><html><head><style>@page{size:${largura}px ${altura}px;margin:0}html,body{margin:0}img{display:block;width:${largura}px;height:${altura}px;page-break-after:always}img:last-child{page-break-after:auto}</style></head><body>${gerados
    .map((g) => `<img src="${pathToFileURL(resolve(g)).href}">`)
    .join("")}</body></html>`;
  const tmp = join(saida, ".pdf-temp.html");
  writeFileSync(tmp, html);
  await pagina.goto(pathToFileURL(resolve(tmp)).href, { waitUntil: "load" });
  await pagina.pdf({ path: pdfPath, width: `${largura}px`, height: `${altura}px`, printBackground: true, pageRanges: "" });
  (await import("node:fs")).unlinkSync(tmp);
  gerados.push(pdfPath);
}

await navegador.close();
console.log(`Exportados ${gerados.length} arquivo(s) de ${pasta} (${largura}x${altura}, escala ${escala}):`);
for (const g of gerados) console.log("  " + g);
for (const a of avisos) console.log("  AVISO: " + a);
process.exit(0);
