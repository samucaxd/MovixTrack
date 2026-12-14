// [DADOS DE DEMONSTRAÇÃO] — 2026-002-teste-tokens-b3-reels · motion-director · 2026-12-14
// Gera o mapa ABSTRATO (procedural, semente fixa, sem cidade real, sem texto) e o injeta em
// compositions/cena.html e capa.html entre <!-- MAPA:INICIO --> e <!-- MAPA:FIM -->. Uso: node gerar-mapa.mjs
// Coordenadas locais da tela do celular (396×836); ponto de pouso = centro (198, 418), num cruzamento comum.
import { readFileSync, writeFileSync } from "node:fs";

let s = 20261214;
const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const r = (a, b) => a + (b - a) * rnd();
const X0 = -120, X1 = 516, Y0 = -140, Y1 = 976, CX = 198, CY = 418;

// eixos da malha a partir do cruzamento central, espaçamento irregular
const eixos = (c, min, max, lo, hi) => { const v = [c]; for (let p = c; p > min; ) { p -= r(lo, hi); v.unshift(+p.toFixed(1)); } for (let p = c; p < max; ) { p += r(lo, hi); v.push(+p.toFixed(1)); } return v; };
const xs = eixos(CX, X0, X1, 36, 64), ys = eixos(CY, Y0, Y1, 42, 74);

const parques = [
  { x: 236, y: 470, w: 150, h: 112, rx: 14 },
  { x: 8, y: 112, w: 118, h: 86, rx: 14 },
  { x: 250, y: -90, w: 210, h: 120, rx: 18 },
];
const dentro = (x, y) => parques.some((p) => x > p.x - 2 && x < p.x + p.w + 2 && y > p.y - 2 && y < p.y + p.h + 2);
const perto = (x, y) => Math.abs(x - CX) < 70 && Math.abs(y - CY) < 70; // em volta do pouso a malha fica completa

const seg = [];
for (const x of xs) for (let i = 0; i < ys.length - 1; i++) { const my = (ys[i] + ys[i + 1]) / 2; if (dentro(x, my)) continue; if (!perto(x, my) && rnd() < 0.13) continue; seg.push(`M${x} ${ys[i]}V${ys[i + 1]}`); }
for (const y of ys) for (let i = 0; i < xs.length - 1; i++) { const mx = (xs[i] + xs[i + 1]) / 2; if (dentro(mx, y)) continue; if (!perto(mx, y) && rnd() < 0.13) continue; seg.push(`M${xs[i]} ${y}H${xs[i + 1]}`); }

const malha = [];
for (let x = -300; x <= 700; x += 118) malha.push(`M${x} -300V1140`);
for (let y = -300; y <= 1140; y += 118) malha.push(`M-300 ${y}H700`);

const svg = `            <svg id="c-svg-malha" viewBox="0 0 396 836" aria-hidden="true">
              <g id="c-malha" fill="none" stroke="#4C67A3" stroke-opacity="0.18" stroke-width="0.6" transform="rotate(8 198 418)"><path d="${malha.join("")}"/></g>
            </svg>
            <svg id="c-svg-mapa" viewBox="0 0 396 836" aria-hidden="true">
              <g id="c-mapa-mov">
                <g id="c-parques" fill="#0B1D4C">${parques.map((p) => `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.rx}"/>`).join("")}<path d="M-120 700 C -40 690, 60 720, 110 780 S 150 900, 160 976 L -120 976 Z"/></g>
                <g id="c-ruas" fill="none" stroke="#4C67A3" stroke-opacity="0.35" stroke-width="0.65" stroke-linecap="round"><path d="${seg.join("")}"/></g>
                <g id="c-avenidas" fill="none" stroke="#4A7FF3" stroke-opacity="0.55" stroke-width="1.9" stroke-linecap="round"><path d="M-120 900 L 516 200"/><path d="M-120 170 C 80 110, 250 250, 516 200"/><path d="M-120 660 L 516 612"/></g>
              </g>
            </svg>`;

for (const arq of ["./compositions/cena.html", "./capa.html"]) {
  const f = new URL(arq, import.meta.url);
  const html = readFileSync(f, "utf8").replace(/<!-- MAPA:INICIO -->[\s\S]*<!-- MAPA:FIM -->/, `<!-- MAPA:INICIO -->\n${svg}\n<!-- MAPA:FIM -->`);
  writeFileSync(f, html);
}
console.log(`mapa: ${seg.length} segmentos de rua, ${xs.length}×${ys.length} eixos`);
