#!/usr/bin/env node
// [DADOS DE DEMONSTRAÇÃO] Exporta capa.html para PNG 1080×1920 (Playwright/Chromium) e, opcionalmente, uma prévia do recorte 3:4 central.
// Uso: node exportar-capa.mjs <saida.png> [previa-3x4.png]
// Playwright: usa o pacote instalado no ambiente (PLAYWRIGHT_MODULE aponta para outro, se preciso). Nada é instalado.
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
const AQUI = dirname(fileURLToPath(import.meta.url));
const mod = process.env.PLAYWRIGHT_MODULE || "/opt/node22/lib/node_modules/playwright/index.mjs";
const { chromium } = await import(pathToFileURL(mod).href);
const [saida, previa] = process.argv.slice(2);
if (!saida) { console.error("uso: node exportar-capa.mjs <saida.png> [previa-3x4.png]"); process.exit(1); }
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(join(AQUI, "capa.html")).href);
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
await p.screenshot({ path: resolve(saida), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
if (previa) await p.screenshot({ path: resolve(previa), clip: { x: 0, y: 240, width: 1080, height: 1440 } }); // --capa-crop-y0/y1
await b.close();
console.log("ok", resolve(saida), previa ? resolve(previa) : "");
