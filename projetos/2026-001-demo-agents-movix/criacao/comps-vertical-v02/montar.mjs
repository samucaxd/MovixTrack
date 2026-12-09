#!/usr/bin/env node
// Comps estáticos do motion vertical v02 (1080×1920) — art-director, 2026-12-09.
// Gera um HTML por quadro-chave (componentes de ../componentes.mjs + ../componentes.css),
// exporta PNG limpo e PNG com grade (eixo 540, margens, faixas, zonas da interface) e as folhas de contato.
// Uso: node criacao/comps-vertical-v02/montar.mjs   (requer Playwright; no ambiente de nuvem: /opt/node-tools)
// Textos = PROVISÓRIOS (roteiro v01 + crítica + L3). O texto final vem do roteiro-motion-vertical.md v02.
import { writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import * as C from "../componentes.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const X = 540;                     // eixo único
const VT = 664;                    // âncora (topo) da pessoa
const VG = 160, VP = 112;          // Você herói / coadjuvante
const DIR_Y = 977, DIR_L = 240;    // diretor como assunto: 977–1217, rótulo 1237–1285
const PECA_Y = 816;                // peça herói 816–1216

const rotDiretor = (y, inativo = false) => C.rotuloH({ cx: X, y, r: "Diretor", cat: " · agente de IA", inativo });
const ind = (atual) => C.indicador({ x0: 150, x1: 930, y: 1356, atual });
const trilho = (y0, y1, cls = "l-ativa") => C.linhas([[`M${X} ${y0}V${y1}`, cls]]);

// ---------- Organograma (versão motion da L3) ----------
// Colunas simétricas: centro 335 (Estratégia, Criação) e 745 (Produção, Qualidade); espinha no eixo 540.
const GRUPOS = [
  { g: "Estratégia", col: 335, y: 960, nomes: ["Pesquisador", "Estrategista"] },
  { g: "Criação", col: 335, y: 1132, nomes: ["Redator", "Diretor de arte"] },
  { g: "Produção", col: 745, y: 960, nomes: ["Designer", "Diretor de vídeo", "Artista 3D"] },
  { g: "Qualidade", col: 745, y: 1180, nomes: ["Revisor"] },
];
const FORA_DO_EXEMPLO = ["Diretor de vídeo", "Artista 3D"]; // pedido = carrossel: não participam (roteiro v02, 5d)
function organograma(ativos) {
  const cols = GRUPOS.map((gr, i) => `<div class="coluna${ativos.includes(i) ? "" : " inativo"}" data-grupo="${i}" style="left:${gr.col}px;top:${gr.y}px;--g-tam:44px;--n-tam:40px;gap:4px"><span class="grupo" style="margin-bottom:8px">${gr.g}</span>${gr.nomes.map((n) => `<span class="nome"${FORA_DO_EXEMPLO.includes(n) ? ' style="color:var(--cor-inativo)"' : ""}>${n}</span>`).join("")}</div>`).join("");
  // Espinha e ramos: desenhados depois de medir os títulos (script abaixo), 16 px antes do texto.
  const ramos = GRUPOS.map((gr, i) => `<path data-ramo="${i}" class="${ativos.includes(i) ? "l-ativa" : "l-inativa"}" d=""/>`).join("");
  const fimEspinha = Math.max(...ativos.map((i) => GRUPOS[i].y + 24), 936);
  const espinha = `<path class="l-inativa" d="M${X} 936V1204"/>` + (ativos.length ? `<path class="l-ativa" d="M${X} 936V${fimEspinha}"/>` : "");
  const script = `<script>document.fonts.ready.then(()=>{document.querySelectorAll('[data-ramo]').forEach(p=>{const i=p.dataset.ramo;const s=document.querySelector('[data-grupo="'+i+'"] .grupo').getBoundingClientRect();const y=s.top+s.height/2;const esq=s.right<${X};const xf=esq? s.right+16 : s.left-16;p.setAttribute('d','M${X} '+y+'H'+xf);});document.body.dataset.pronto=1;});</script>`;
  return `<svg class="linhas" width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">${espinha}${ramos}</svg>${cols}${script}`;
}

// ---------- Quadros-chave (textos do roteiro-motion-vertical.md v02) ----------
const Q = [];
const q = (id, titulo, corpo) => Q.push({ id, titulo, corpo });
const seloExemplo = (y) => `<span class="abs selo-exemplo" style="left:${X}px;top:${y}px;transform:translateX(-50%);color:var(--cor-texto-3)">Exemplo ilustrativo</span>`;

q("01-capa", "1 · Capa (quadro 0)", [
  C.cartela({ texto: "Do pedido<br>à peça pronta,<br>o que acontece?", destaque: true }),
  C.voce({ cx: X, y: VT, lado: VG, rotulo: true }),
  C.linhas([[`M${X} 909V969`, "l-inativa l-tracejada"]]),
  C.bloco({ cx: X, cy: DIR_Y + DIR_L / 2, lado: DIR_L, g: "diretor", diretor: true, estado: "inativo" }),
]);
q("02-pedido", "2 · O pedido", [
  C.voce({ cx: X, y: VT, lado: VG, rotulo: true }),
  C.balao({ cx: X, y: 941, w: 680, texto: "Quero um carrossel<br>do Movix Track<br>no Instagram.<br>Até sexta." }),
]);
q("03-diretor", "3 · O diretor recebe", [
  C.cartela({ texto: "Um diretor de IA<br>recebe o pedido" }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 969),
  C.peca({ cx: X, y: 852, w: 160, conteudo: "pedido" }),
  C.bloco({ cx: X, cy: DIR_Y + DIR_L / 2, lado: DIR_L, g: "diretor", diretor: true }),
  rotDiretor(DIR_Y + DIR_L + 20),
  ind(0),
]);
// Tela 4: o diretor passa a 160 (rótulo fica no mesmo lugar) para abrir o corredor das perguntas (776–1057).
q("04-perguntas", "4 · Perguntas", [
  C.cartela({ texto: "e pergunta<br>o que falta." }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 1049),
  C.mini({ cx: X, y: 800, texto: "Para qual público?", de: "diretor", selo: true }),
  C.mini({ cx: X, y: 949, texto: "Quem tem carro.", de: "voce" }),
  C.bloco({ cx: X, cy: 1137, lado: 160, g: "diretor", diretor: true }),
  rotDiretor(1237),
  ind(0),
]);
q("05a-equipe-grupo1", "5b · Equipe: Estratégia recebe a tarefa", [
  C.cartela({ texto: "Ele escolhe<br>quem participa." }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 808),
  C.bloco({ cx: X, cy: 872, lado: 112, g: "diretor", diretor: true }),
  organograma([0]),
  C.fatia({ cx: 498, cy: 984, w: 40 }),
  ind(1),
]);
q("05b-equipe-organograma", "5f · Equipe completa", [
  C.cartela({ texto: "Especialistas<br>de IA, cada um<br>com uma função." }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 808),
  C.bloco({ cx: X, cy: 872, lado: 112, g: "diretor", diretor: true }),
  organograma([0, 1, 2, 3]),
  ind(1),
]);
q("06-texto-visual", "6 · Texto e visual", [
  C.cartela({ texto: "Texto e visual,<br>ao mesmo tempo." }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 808),
  C.peca({ cx: 360, y: PECA_Y, w: 320, conteudo: "texto" }),
  C.peca({ cx: 720, y: PECA_Y, w: 320, conteudo: "visual" }),
  C.rotuloH({ cx: 360, y: 1236, r: "Texto" }),
  C.rotuloH({ cx: 720, y: 1236, r: "Visual" }),
  ind(2),
]);
const CART7 = "Um revisor confere.<br>Se precisar,<br>quem fez corrige.";
const revisor = [C.bloco({ cx: 276, cy: 872, lado: 160, g: "revisor" }), C.rotuloH({ cx: 276, y: 972, r: "Revisor" })];
const lista = (fim) => C.checklist({ x: 724, y: 896, g: 36, itens: [{ t: "Marca", estado: "ok" }, { t: "Formato", estado: "ok" }, fim ? { t: "Texto", estado: "ok" } : { t: "Texto", estado: "ajustar", sub: "ajustar" }] });
q("07a-revisao-ajustar", "7 · Revisão: ajustar", [
  C.cartela({ texto: CART7 }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 808),
  C.peca({ cx: X, y: PECA_Y, w: 320, ajustar: true }),
  ...revisor, lista(false), seloExemplo(1240),
  ind(3),
]);
q("07b-revisao-correcao", "7 · Revisão: correção na Criação (extra)", [
  C.cartela({ texto: CART7 }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 1012),
  ...revisor, lista(false),
  C.bloco({ cx: 380, cy: 1120, lado: 112, g: "redator" }),
  C.bloco({ cx: 700, cy: 1120, lado: 112, g: "diretor-arte", estado: "inativo" }),
  C.peca({ cx: X, y: 1020, w: 160, refeito: true }),
  seloExemplo(1240),
  ind(3),
]);
q("07c-revisao-revisado", "7 · Revisão: Revisado", [
  C.cartela({ texto: CART7 }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 808),
  C.peca({ cx: X, y: PECA_Y, w: 320, refeito: true }),
  ...revisor, lista(true), seloExemplo(1240),
  C.seloRevisado({ x: 700 - 36, y: PECA_Y + 400 - 28 - 56 }),
  ind(3),
]);
const pecaComVoce = [C.peca({ cx: X, y: 800, w: 160, refeito: true }), C.seloRevisado({ x: 620 - 36, y: 1000 - 28 - 56 })];
q("08-volta", "8 · Volta para você", [
  C.cartela({ texto: 'A única pessoa<br>nesta história<br>é <span class="cor-voce">você</span>.' }),
  C.voce({ cx: X, y: VT, lado: VP }),
  trilho(784, 1240, "l-voce"),
  ...pecaComVoce,
  ind(3),
]);
q("09-decisao", "9 · Você decide (toque em Aprovar)", [
  C.cartela({ texto: "E decide:" }),
  C.voce({ cx: X, y: VT, lado: VP }),
  ...pecaComVoce,
  C.checkAprovado({ cx: X, cy: 900 }),
  `<div class="anel-toque" style="left:${X - 252}px;top:${1040 - 12}px;width:504px;height:136px"></div>`,
  C.botao({ cx: X, y: 1040, w: 480, h: 112, texto: "Aprovar", tipo: "aprovar tocado" }),
  C.botao({ cx: X, y: 1176, w: 480, h: 112, texto: "Pedir ajuste" }),
  ind(3),
]);
q("10-publicar", "10 · Publicar", [
  C.cartela({ texto: "Publicar?<br>Só com sua<br>autorização." }),
  C.voce({ cx: X, y: VT, lado: VP }),
  ...pecaComVoce,
  C.checkAprovado({ cx: X, cy: 900 }),
  C.botao({ cx: X, y: 1040, w: 480, h: 112, texto: "Publicar", tipo: "bloqueado", glifoNome: "cadeado" }),
  C.rotuloH({ cx: X, y: 1172, r: '<span class="cat">aguardando você</span>', tam: 36 }),
  ind(3),
]);
q("11-final", "11 · Final", [
  C.cartela({ texto: 'A palavra final<br>é <span class="cor-voce">sua</span>.', destaque: true }),
  C.voce({ cx: X, y: VT, lado: VG, rotulo: true }),
]);
q("12-assinatura", "12 · Assinatura (versão LinkedIn)", [
  `<img class="logo" src="../../producao/recursos/logotipos/logo-preto.png" alt="Movix Track" style="left:270px;top:924px;width:540px">`,
  `<p class="abs" style="left:150px;width:780px;top:1064px;margin:0;text-align:center;text-wrap:balance;font:400 44px/1.2 var(--fonte-texto);color:var(--cor-texto-2)">Passo a passo completo no carrossel.</p>`,
]);

const pagina = ({ id, titulo, corpo }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<!-- GERADO por montar.mjs (comps do vertical v02). Textos PROVISÓRIOS. Não editar à mão. -->
<title>Comp vertical v02 · ${titulo}</title>
<link rel="stylesheet" href="../componentes.css">
<style>html,body{width:1080px;height:1920px;overflow:hidden}.quadro{width:1080px;height:1920px}</style>
</head>
<body>
<main class="quadro" data-comp="${id}">
${corpo.join("\n")}
</main>
</body>
</html>
`;
for (const c of Q) writeFileSync(join(AQUI, `${c.id}.html`), pagina(c));

// ---------- Grade sobreposta (só no PNG "-grade") ----------
const GRADE = `(() => {
  const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
  s.setAttribute('width', 1080); s.setAttribute('height', 1920);
  s.style.cssText = 'position:absolute;left:0;top:0;z-index:99;pointer-events:none';
  const zona = (x, y, w, h, t) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="rgb(255 59 92 / .20)" stroke="rgb(255 59 92 / .9)" stroke-width="2" stroke-dasharray="10 8"/><text x="'+(x+12)+'" y="'+(y+30)+'" fill="#FF8FA3" font: >'+t+'</text>';
  s.innerHTML = [
    zona(0, 0, 1080, 250, 'UI topo 0–250'), zona(940, 860, 140, 740, 'trilho'), zona(0, 1460, 1080, 340, 'legenda/conta 1460–1800'), zona(0, 1800, 1080, 120, 'barra 1800–1920'),
    '<rect x="150" y="300" width="780" height="290" fill="none" stroke="#FFD23F" stroke-width="2"/><line x1="150" x2="930" y1="580" y2="580" stroke="#FFD23F" stroke-width="2" stroke-dasharray="6 6"/><text x="160" y="296" fill="#FFD23F">faixa de texto 300–590 · base da cartela 580</text>',
    '<rect x="150" y="640" width="780" height="660" fill="none" stroke="#3DFFA2" stroke-width="2"/><text x="160" y="634" fill="#3DFFA2">palco 640–1300</text>',
    '<rect x="150" y="1300" width="780" height="160" fill="rgb(61 255 162 / .08)" stroke="#3DFFA2" stroke-width="2" stroke-dasharray="4 8"/><text x="160" y="1452" fill="#3DFFA2">faixa suave 1300–1460 (só indicador)</text>',
    '<line x1="150" x2="150" y1="0" y2="1920" stroke="#28E7FF" stroke-width="2" stroke-dasharray="8 8"/><line x1="930" x2="930" y1="0" y2="1920" stroke="#28E7FF" stroke-width="2" stroke-dasharray="8 8"/>',
    '<line x1="540" x2="540" y1="0" y2="1920" stroke="#FF2BD6" stroke-width="2"/><circle cx="540" cy="970" r="14" fill="none" stroke="#FF2BD6" stroke-width="2"/><line x1="510" x2="570" y1="970" y2="970" stroke="#FF2BD6" stroke-width="2"/><text x="550" y="1880" fill="#FF2BD6">eixo 540</text>'
  ].join('');
  s.querySelectorAll('text').forEach(t => { t.setAttribute('font-family', 'MX Mono'); t.setAttribute('font-size', '22'); });
  document.body.appendChild(s);
})()`.replace("font: >", ">");

// ---------- Render ----------
let chromium;
for (const base of [AQUI, "/opt/node-tools/"]) {
  try { ({ chromium } = createRequire(join(base, "x.js"))("playwright")); break; } catch {}
}
if (!chromium) { console.error("Playwright não encontrado."); process.exit(2); }
const nav = await chromium.launch();
const pg = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
const relatorio = [];
for (const c of Q) {
  await pg.goto(pathToFileURL(join(AQUI, `${c.id}.html`)).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(150);
  const fontes = await pg.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replaceAll('"', "")} ${f.weight}`));
  const usadas = await pg.evaluate(() => { const fora = []; document.querySelectorAll("main *:not(script)").forEach((e) => { if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { const cs = getComputedStyle(e); const fam = cs.fontFamily.split(",")[0].replaceAll('"', "").trim(); if (!fam.startsWith("MX")) fora.push(fam + ":" + e.textContent.trim().slice(0, 20)); else if (!document.fonts.check(`${cs.fontWeight} ${cs.fontSize} "${fam}"`)) fora.push("não carregada:" + fam + " " + cs.fontWeight); } }); return fora; });
  // Caixas de texto: nada fora de x 150–930 nem abaixo de y 1300 (exceto o indicador); nada sobreposto.
  const caixas = await pg.evaluate(() => {
    const out = [];
    document.querySelectorAll(".cartela,.rotulo,.coluna .grupo,.coluna .nome,.balao,.mini,.botao,.checklist .t,.selo-revisado,.et,p.abs,span.selo-exemplo").forEach((e) => {
      const r = e.getBoundingClientRect();
      out.push({ cls: e.className.baseVal ?? e.className, txt: (e.textContent || "").trim().slice(0, 28), x0: Math.round(r.left), x1: Math.round(r.right), y0: Math.round(r.top), y1: Math.round(r.bottom) });
    });
    return out;
  });
  const fora = caixas.filter((b) => b.x0 < 150 || b.x1 > 930 || (b.y1 > 1300 && !String(b.cls).startsWith("et")) || b.y0 < 250);
  await pg.screenshot({ path: join(AQUI, `${c.id}.png`) });
  await pg.evaluate(GRADE);
  await pg.screenshot({ path: join(AQUI, `${c.id}-grade.png`) });
  relatorio.push({ id: c.id, fontes, usadas, fora });
}
// Folhas de contato: cada comp reduzido a 360 px de largura (360×640).
for (const [nome, suf] of [["folha", ""], ["folha-grade", "-grade"]]) {
  const cel = Q.map((c) => `<figure><img src="${c.id}${suf}.png" width="360" height="640"><figcaption>${c.id}</figcaption></figure>`).join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../componentes.css"><style>
  body{margin:0;padding:32px;background:#1b1f2a;display:grid;grid-template-columns:repeat(5,360px);gap:32px 24px;width:max-content}
  figure{margin:0}img{display:block;border:1px solid #3a4256}figcaption{font:500 20px/1.4 var(--fonte-mono);color:#c9d2e6;margin-top:8px}</style></head><body>${cel}</body></html>`;
  writeFileSync(join(AQUI, `_${nome}.html`), html);
  const p2 = await nav.newPage({ viewport: { width: 5 * 360 + 4 * 24 + 64, height: 800 } });
  await p2.goto(pathToFileURL(join(AQUI, `_${nome}.html`)).href);
  await p2.evaluate(() => document.fonts.ready);
  await p2.screenshot({ path: join(AQUI, `${nome}.png`), fullPage: true });
  await p2.close();
}
await nav.close();
writeFileSync(join(AQUI, "_verificacao.json"), JSON.stringify(relatorio, null, 2));
for (const r of relatorio) console.log(r.id, "| carregadas:", r.fontes.join(", "), "| texto fora das fontes do projeto:", r.usadas.length ? r.usadas : 0, "| fora:", r.fora.length ? JSON.stringify(r.fora) : "0");
