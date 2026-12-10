#!/usr/bin/env node
// Motion vertical v04 (1080×1920, 73,7 s) — motion-director, 2026-12-09. Ciclo de correção 2 do CD (último automático):
// título do grupo centrado no eixo sob o diretor com ramo vertical, título acende antes das linhas, balão encolhe enquanto
// o texto sai, blocos da tela 6 nascem separados, junção Texto/Visual → peça sem sobreposição.
// Versão final (v04). Versões anteriores removidas a pedido do usuário (2026-12-10); recuperáveis pelo histórico do git.
// Gera compositions/historia.html, compositions/assinatura.html e index.html a partir dos componentes
// compartilhados (criacao/componentes.mjs + componentes.css + tokens.css v04), nas MESMAS coordenadas
// dos comps aprovados (criacao/comps-vertical-v02/montar.mjs). Tempos: criacao/roteiro-motion-vertical.md v02.
//
// Coordenadas: como nos comps, tudo é escrito na grade da rodada 1 e o palco inteiro desce 48 px
// (#palco { transform: translateY(48px) }, nunca animado). Logo e CTA (fora do palco) usam a grade nova.
// Uso: node gerar.mjs   (depois: hyperframes check / render). O HTML gerado é a fonte editável versionada.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../../../../criacao/componentes.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const CRIACAO = join(AQUI, "../../../../criacao");
const X = 540;
const DUR = 74.0;          // duração total (roteiro v02 72,6 s + 1,1 s do ciclo 1 + 0,3 s na 5d do ciclo 2)
const T_ASS = 70.5;        // início da assinatura
const DUR_HIST = DUR;      // a história vai até o fim: "Você" volta no último 0,3 s (laço)

// ---------- CSS: fontes do projeto + tokens v04 + componentes.css ----------
const FONTES = [
  ["MX Display", "InterDisplay-Medium.otf", 500], ["MX Display", "InterDisplay-SemiBold.otf", 600], ["MX Display", "InterDisplay-Bold.otf", 700],
  ["MX Texto", "Inter-Regular.otf", 400], ["MX Texto", "Inter-Medium.otf", 500], ["MX Texto", "Inter-SemiBold.otf", 600],
  ["MX Mono", "JetBrainsMono-Regular.ttf", 400], ["MX Mono", "JetBrainsMono-Medium.ttf", 500],
];
const fontFace = (lista = FONTES) => lista.map(([f, a, w]) => `@font-face { font-family: "${f}"; src: url("assets/fontes/${a}") format("${a.endsWith("ttf") ? "truetype" : "opentype"}"); font-weight: ${w}; font-style: normal; font-display: block; }`).join("\n");
const tokens = readFileSync(join(CRIACAO, "tokens.css"), "utf8");
const decl = tokens.slice(tokens.indexOf(":root {") + 7, tokens.lastIndexOf("}"));
const comp = readFileSync(join(CRIACAO, "componentes.css"), "utf8")
  .replace(/@import[^;]+;/, "")
  .replace(/\*, \*::before, \*::after \{[^}]*\}/, "")
  .replace(/html, body \{[^}]*\}/, "");

// ---------- utilitários ----------
const cam = (id, html, extra = "") => `<div id="${id}" class="cam${extra ? " " + extra : ""}">${html}</div>`;
// Cartela com uma <span> por linha (entrada por linha). Base em y 580 (grade antiga) = 628 na grade nova.
function cartela(id, linhas, destaque = false, visivel = false) {
  const html = C.cartela({ texto: linhas.map((l, i) => `<span class="lin${visivel ? "" : " o0"}" id="${id}-${i + 1}">${l}</span>`).join(""), destaque });
  return html.replace("<h1 ", `<h1 id="${id}" data-hold `);
}
const ind = (atual) => C.indicador({ x0: 150, x1: 930, y: 1314, atual }) // v03: 24 px acima (nomes terminam em y 1431 na grade nova);

// ---------- Organograma (05f / 5a) — mesmas medidas do montar.mjs; ramos medidos nos comps (_verificacao.json) ----------
const GRUPOS = [
  { g: "Estratégia", col: 335, y: 960, nomes: ["Pesquisador", "Estrategista"], ramo: "M540 984H458" },
  { g: "Criação", col: 335, y: 1132, nomes: ["Redator", "Diretor de arte"], ramo: "M540 1156H434" },
  { g: "Produção", col: 745, y: 960, nomes: ["Designer", "Diretor de vídeo", "Artista 3D"], ramo: "M540 984H627" },
  { g: "Qualidade", col: 745, y: 1180, nomes: ["Revisor"], ramo: "M540 1204H621" },
];
const FORA = ["Diretor de vídeo", "Artista 3D"];
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
function organograma(pref, ativo) {
  const linhas = `<svg id="${pref}-lin" class="linhas" width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">`
    + `<path class="l-inativa" d="M540 936V1204"/>` + (ativo ? `<path class="l-ativa" d="M540 936V1204"/>` : "")
    + GRUPOS.map((gr) => `<path class="${ativo ? "l-ativa" : "l-inativa"}" d="${gr.ramo}"/>`).join("") + `</svg>`;
  const cols = GRUPOS.map((gr, i) => `<div id="${pref}-col-${i}" class="coluna${ativo ? "" : " inativo"}" style="left:${gr.col}px;top:${gr.y}px;--g-tam:44px;--n-tam:40px;gap:4px"><span class="grupo" style="margin-bottom:8px">${gr.g}</span>${gr.nomes.map((n) => `<span class="nome" id="${pref}-${slug(n)}"${ativo && FORA.includes(n) ? ' style="color:var(--cor-inativo)"' : ""}>${n}</span>`).join("")}</div>`).join("");
  return linhas + cols;
}

// ---------- Cartões de grupo (5b–5e) ----------
// v03/v04 (ciclos 1–2 do CD): cada cartão é CENTRADO no eixo 540 pela sua linha mais larga (bloco + nome + função como conjunto,
// alinhado à esquerda por dentro). Substitui a margem fixa x 176 dos comps. Funções a 38 px (antes 32); para a Produção
// caber até y 1440, bloco 96 e nome 40 em todos os cartões (mesma escala nos quatro). Larguras medidas no navegador
// com as fontes do projeto (MX Texto 400 38 px / 600 40 px; MX Display 500 56 px).
const CARTOES = [
  { g: "Estratégia", tw: 250, linhas: [["pesquisador", "Pesquisador", ["levanta os fatos"]], ["estrategista", "Estrategista", ["define mensagem, público e canal"]]], larg: 615.5 },
  { g: "Criação", tw: 193, linhas: [["redator", "Redator", ["escreve títulos, legendas e roteiros"]], ["diretor-arte", "Diretor de arte", ["define como a peça vai parecer"]]], larg: 626.5 },
  { g: "Produção", tw: 239, linhas: [["designer", "Designer", ["monta posts e carrosséis"]], ["motion", "Diretor de vídeo", ["faz vídeos e animações"], "inativo"], ["artista-3d", "Artista 3D", ["cria cenas em 3D,", "quando a peça pede"], "inativo", true]], larg: 451.2 },
  { g: "Qualidade", tw: 252, linhas: [["revisor", "Revisor", ["confere tudo e dá nota"]]], larg: 407.5 },
];
const K = { titulo: 944, tamT: 56, gapT: 24, lado: 96, gapL: 12, gapTx: 24, tamN: 40, tamF: 38 };
const INATIVO = "#4C67A3", AGENTE = "#4A7FF3"; // cores literais no título (a cor é animada; var() não interpola)
const hNome = Math.round(K.tamN * 1.1), hFun = K.tamF * 1.25;
CARTOES.forEach((c) => {
  c.x0 = Math.round(X - (K.lado + K.gapTx + c.larg) / 2);
  let y = K.titulo + Math.round(K.tamT * 1.1) + K.gapT;
  c.ys = c.linhas.map((l) => { const y0 = y; y += Math.max(K.lado, hNome + 4 + hFun * l[2].length) + K.gapL; return y0; });
  c.fim = y - K.gapL;
});
function cartao(c, n) {
  let h = `<div id="t-${n}" class="abs cartao-titulo" style="left:${X - c.tw / 2}px;top:${K.titulo}px;font:500 ${K.tamT}px/1.1 var(--fonte-display);letter-spacing:-0.015em;color:${INATIVO};white-space:nowrap">${c.g}</div>`;
  c.linhas.forEach(([gl, nome, fun, estado = "ativo", trac = false], i) => {
    const y = c.ys[i], ina = estado !== "ativo";
    h += `<div id="r-${n}-${i}" class="cam o0">` + C.bloco({ cx: c.x0 + K.lado / 2, cy: y + K.lado / 2, lado: K.lado, g: gl, estado, tracejado: trac })
      + `<div class="abs cartao-linha" style="left:${c.x0 + K.lado + K.gapTx}px;top:${y}px;white-space:nowrap"><div class="cartao-nome" style="font:600 ${K.tamN}px/1.1 var(--fonte-texto);color:${ina ? "var(--cor-inativo)" : "var(--cor-texto)"}">${nome}</div><div class="cartao-funcao" style="margin-top:4px;font:400 ${K.tamF}px/1.25 var(--fonte-texto);color:${ina ? "var(--cor-inativo)" : "var(--cor-texto-2)"}">${fun.join("<br>")}</div></div></div>`;
  });
  return h;
}
const ramosCartao = `<svg class="linhas" width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">${CARTOES.map((c, n) => `<path id="ramo-${n}" class="l-ativa" pathLength="1" style="opacity:0;stroke-dasharray:1 1;stroke-dashoffset:1" d="M540 904V${K.titulo - 8}"/>`).join("")}</svg>`;

// ---------- Peças ----------
const PECA_Y = 816;
// Erro ilustrativo legível (v03): a barra do título vaza 44 px além da BORDA do papel (340 px de barra; 296 dentro);
// o trecho fora do papel fica em cor de papel-linha (corte visível sobre o fundo escuro) e tem o contorno tracejado.
const pecaA = C.peca({ cx: X, y: PECA_Y, w: 320, ajustar: true })
  .replace('<div class="titulo" style="height:28px;width:299px;', '<div class="titulo" id="pa-tit" style="height:28px;width:340px;background:linear-gradient(90deg,var(--cor-papel-texto) 0 296px,var(--cor-papel-linha) 296px 100%);')
  .replace('<svg class="marca-ajustar" style="', '<svg id="marca-aj" class="marca-ajustar" style="opacity:0;')
  .replace('width="319" height="48" viewBox="0 0 319 48"', 'width="360" height="48" viewBox="0 0 360 48"')
  .replace('width="315" height="44"', 'width="356" height="44"');
if (!pecaA.includes('id="pa-tit"') || !pecaA.includes('width="356"')) throw new Error("peça A: substituição falhou");
// Peça corrigida: as duas linhas mais curtas DENTRO da margem, com o mesmo contorno tracejado no mesmo lugar
// (some quando "ajustar" vira "Texto ✓").
const pecaB = C.peca({ cx: X, y: PECA_Y, w: 320, refeito: true })
  .replace(/<div style="display:flex;flex-direction:column;gap:(\d+)px;flex:none">/, (m, g) => `<div style="display:flex;flex-direction:column;gap:${g}px;flex:none;position:relative"><svg id="marca-b" class="marca-ajustar" style="opacity:0;left:-10px;top:-10px" width="238" height="69" viewBox="0 0 238 69" aria-hidden="true"><rect x="2" y="2" width="234" height="65" rx="20" fill="none" stroke="var(--cor-ajustar)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/></svg>`);
if (!pecaB.includes('id="marca-b"')) throw new Error("peça B: substituição falhou");
const lista = (fim) => C.checklist({ x: 724, y: 896, g: 36, itens: [{ t: "Marca", estado: "ok" }, { t: "Formato", estado: "ok" }, fim ? { t: "Texto", estado: "ok" } : { t: "Texto", estado: "ajustar", sub: "ajustar" }] });
let nItem = 0;
const ck = lista(false).replace(/<div class="item">/g, () => `<div class="item" id="ck-${++nItem}" style="opacity:0">`);
nItem = 0;
const ckFim = lista(true).replace(/<div class="item">/g, () => (++nItem < 3 ? `<div class="item" style="opacity:0">` : `<div class="item" id="ck-3b" style="opacity:0">`));
const seloExemplo = (y) => `<span class="abs selo-exemplo" style="left:${X}px;top:${y}px;transform:translateX(-50%);color:var(--cor-texto-3)">Exemplo ilustrativo</span>`;
// Telas 8–10 (v03): peça 220×275 (escala 0,6875 da peça herói), topo y 780; botões 480×96 com 12 px entre eles
const P8 = { esc: 0.6875, topo: 780 }; P8.cy = P8.topo + 137.5; P8.fim = P8.topo + 275;
const BT = { h: 96, y1: P8.fim + 20 }; BT.y2 = BT.y1 + BT.h + 12;
const SELO8 = { x: X - 123, y: P8.fim - 24 - 56 }; // selo "Revisado" centrado no eixo, dentro da peça
// Ida à Criação (v03): peça 220×275; Criação à esquerda (Redator aceso junto da peça, Diretor de arte inativo ao lado)
const CRI = { cy: 1120, red: 338, arte: 210, pecaCy: 1089.5 };

// ---------- Camadas (ordem = empilhamento) ----------
const L = [];
L.push(cam("ln-capa", C.linhas([[`M${X} 909V969`, "l-inativa l-tracejada"]])));
L.push(`<div id="tronco" class="barra o0"></div>`);
L.push(`<div id="fio" class="barra voce o0"></div>`);
L.push(cam("ramos", ramosCartao));
for (let i = 0; i < 4; i++) L.push(cam(`ind-${i}`, ind(i), "o0"));
// a peça do pedido entra NO diretor: recortada na borda de cima dele (y 977), desliza por trás
L.push(`<div id="peca3c" class="cam" style="clip-path:inset(0px 0px 943px 0px)">${cam("peca3", C.peca({ cx: X, y: 777, w: 160, conteudo: "pedido" }), "o0")}</div>`);
L.push(cam("mini-r", C.mini({ cx: X, y: 949, texto: "Quem tem carro.", de: "voce" }), "o0"));
L.push(cam("mini-p", C.mini({ cx: X, y: 800, texto: "Para qual público?", de: "diretor", selo: true }), "o0"));
L.push(cam("fatia", C.fatia({ cx: X, cy: 870, w: 40 }), "o0"));
L.push(cam("dir240i", C.bloco({ cx: X, cy: 1097, lado: 240, g: "diretor", diretor: true, estado: "inativo" })));
L.push(cam("dir240a", C.bloco({ cx: X, cy: 1097, lado: 240, g: "diretor", diretor: true }), "o0"));
L.push(cam("dir160", C.bloco({ cx: X, cy: 1137, lado: 160, g: "diretor", diretor: true }), "o0"));
L.push(cam("dir112", C.bloco({ cx: X, cy: 872, lado: 112, g: "diretor", diretor: true }), "o0"));
L.push(cam("rot-dir", C.rotuloH({ cx: X, y: 1237, r: "Diretor", cat: " · agente de IA" }), "o0"));
L.push(cam("org-i", organograma("oi", false), "o0"));
L.push(cam("org-a", organograma("oa", true), "o0"));
CARTOES.forEach((c, n) => L.push(cam(`card-${n}`, cartao(c, n), "o0")));
// Tela 6: blocos nascem onde estavam os nomes e viram os cartões (preenchimento opaco o tempo todo)
L.push(cam("blk-red", C.bloco({ cx: 360, cy: 1016, lado: 112, g: "redator" }), "o0"));
L.push(cam("blk-arte", C.bloco({ cx: 720, cy: 1016, lado: 112, g: "diretor-arte" }), "o0"));
L.push(cam("card-v", C.peca({ cx: 720, y: PECA_Y, w: 320, conteudo: "visual" }), "o0"));
L.push(cam("card-t", C.peca({ cx: 360, y: PECA_Y, w: 320, conteudo: "texto" }), "o0"));
L.push(cam("rot-t", C.rotuloH({ cx: 360, y: 1236, r: "Texto" }), "o0"));
L.push(cam("rot-v", C.rotuloH({ cx: 720, y: 1236, r: "Visual" }), "o0"));
// Tela 7: revisão
L.push(cam("arte7", C.bloco({ cx: CRI.arte, cy: CRI.cy, lado: 112, g: "diretor-arte", estado: "inativo" }), "o0"));
L.push(cam("red7i", C.bloco({ cx: CRI.red, cy: CRI.cy, lado: 112, g: "redator", estado: "inativo" }), "o0"));
L.push(cam("red7a", C.bloco({ cx: CRI.red, cy: CRI.cy, lado: 112, g: "redator" }), "o0"));
L.push(cam("rot-red", C.rotuloH({ cx: CRI.red, y: CRI.cy + 56 + 20, r: "Redator" }), "o0"));
L.push(cam("selo-ex", seloExemplo(1252), "o0"));
L.push(`<div id="peca7" class="cam">${cam("peca-a", pecaA, "o0")}${cam("peca-b", pecaB, "o0")}</div>`);
L.push(`<div id="leitura" class="o0"></div>`);
L.push(cam("revisor", C.bloco({ cx: 276, cy: 872, lado: 160, g: "revisor" }), "o0"));
L.push(cam("rot-rev", C.rotuloH({ cx: 276, y: 972, r: "Revisor" }), "o0"));
L.push(cam("ck", ck));
L.push(cam("ck-fim", ckFim));
L.push(cam("selo-rev", C.seloRevisado({ x: 700 - 36, y: PECA_Y + 400 - 28 - 56 }), "o0"));
// Telas 9–10
L.push(cam("check", C.checkAprovado({ cx: X, cy: P8.cy }), "o0"));
L.push(cam("anel", `<div class="anel-toque" style="left:${X - 252}px;top:${BT.y1 - 12}px;width:504px;height:${BT.h + 24}px"></div>`, "o0"));
L.push(cam("bt-apr", C.botao({ cx: X, y: BT.y1, w: 480, h: BT.h, texto: "Aprovar", tipo: "aprovar" }), "o0"));
L.push(cam("bt-apr-t", C.botao({ cx: X, y: BT.y1, w: 480, h: BT.h, texto: "Aprovar", tipo: "aprovar tocado" }), "o0"));
L.push(cam("bt-aj", C.botao({ cx: X, y: BT.y2, w: 480, h: BT.h, texto: "Pedir ajuste" }), "o0"));
L.push(cam("pub", C.botao({ cx: X, y: BT.y1, w: 480, h: BT.h, texto: "Publicar", tipo: "bloqueado", glifoNome: "cadeado" }), "o0"));
L.push(cam("aguarda", C.rotuloH({ cx: X, y: BT.y1 + BT.h + 16, r: '<span class="cat">aguardando você</span>', tam: 36 }), "o0"));
// Você e o pedido
L.push(cam("voce", C.voce({ cx: X, y: 664, lado: 160 })));
L.push(cam("voce-rot", C.rotuloH({ cx: X, y: 844, r: "Você", tam: 52, voce: true })));
L.push(cam("balao", C.balao({ cx: X, y: 941, w: 680, texto: "Quero um carrossel<br>do Movix Track<br>no Instagram.<br>Até sexta." }), "o0"));
L.push(cartela("cc", ["Do pedido", "à peça pronta,", "o que acontece?"], true, true));
L.push(cartela("cd", ["Um diretor de IA", "recebe o pedido"]));
L.push(cartela("cp", ["e pergunta", "o que falta."]));
L.push(cartela("ce", ["Ele escolhe os", "especialistas de IA."]));
L.push(cartela("ct", ["Texto e visual,", "ao mesmo tempo."]));
L.push(cartela("cr", ["Um revisor confere.", "Se precisar,", "quem fez corrige."]));
L.push(cartela("cu", ["A única pessoa", "nesta história", 'é <span class="cor-voce">você</span>.']));
L.push(cartela("cx", ["E decide:"]));
L.push(cartela("cb", ["Publicar?", "Só com sua", "autorização."]));
L.push(cartela("cf", ["A palavra final", 'é <span class="cor-voce">sua</span>.'], true));

// ---------- Timeline ----------
// Tempos-base = roteiro v02; v03 desloca +0,6 s a partir da tela 4 (tela 3 com eventos escalonados) e +0,5 s a partir
// da tela 7 (passagem 5f → 6 em duas etapas). A função S() aplica os deslocamentos.
const DESL = [[13.8, 0.6], [36.0, 0.3], [45.95, 0.5]];
const CARDS_JS = JSON.stringify(CARTOES.map((c) => ({ bx: c.x0 + K.lado / 2, by: c.ys[0] + K.lado / 2, n: c.linhas.length })));
const TL = String.raw`
(function () {
  const tl = gsap.timeline({ paused: true });
  const DESL = ${JSON.stringify(DESL)};
  const S = (t) => DESL.reduce((a, [de, d]) => a + (t >= de ? d : 0), t);
  const CARDS = ${CARDS_JS};
  const IN = "expo.out", OUT = "power3.in", MV = "power2.inOut", TXT = "power2.out", LN = "sine.inOut";
  const entra = (s, t, o = {}) => tl.fromTo(s, { opacity: 0, x: o.x || 0, y: o.y ?? 12 }, { opacity: 1, x: 0, y: 0, duration: o.d || 0.5, ease: o.ease || IN, stagger: o.st || 0, immediateRender: false }, S(t));
  const sai = (s, t, d = 0.3) => tl.to(s, { opacity: 0, duration: d, ease: OUT }, S(t));
  const liga = (s, t, d = 0.3) => tl.to(s, { opacity: 1, duration: d, ease: "power1.inOut" }, S(t));
  const set = (s, v, t) => tl.set(s, v, S(t));
  const to = (s, v, t) => tl.to(s, v, S(t));
  const fromTo = (s, a, b, t) => tl.fromTo(s, a, Object.assign({ immediateRender: false }, b), S(t));
  const linhas = (id) => "#" + id + " .lin";
  const cartIn = (id, t) => fromTo(linhas(id), { opacity: 0, y: 24, filter: "blur(4px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.35, ease: TXT, stagger: 0.1 }, t);
  const cartOut = (id, t) => to(linhas(id), { opacity: 0, duration: 0.25, ease: OUT, stagger: 0.04 }, t);
  const morph = (a, ca, la, b, cb, lb, t, d) => {
    fromTo(a, { scale: 1, y: 0 }, { scale: lb / la, y: cb - ca, duration: d, ease: MV, transformOrigin: "540px " + ca + "px" }, t);
    to(a, { opacity: 0, duration: d * 0.6, ease: "none" }, t + d * 0.4);
    fromTo(b, { scale: la / lb, y: ca - cb }, { scale: 1, y: 0, duration: d, ease: MV, transformOrigin: "540px " + cb + "px" }, t);
    fromTo(b, { opacity: 0 }, { opacity: 1, duration: d * 0.6, ease: "none" }, t + d * 0.2);
  };
  const voce = (esc, t, d = 0.5) => to("#voce", { scale: esc, duration: d, ease: MV, transformOrigin: "540px 664px" }, t);
  const tronco = (topo, comp, t, d = 0.4) => to("#tronco", { y: topo - 784, scaleY: comp / 100, duration: d, ease: MV, transformOrigin: "50% 0%" }, t);
  const desenha = (s, t, d = 0.3) => { set(s, { opacity: 1 }, t); fromTo(s, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: LN }, t); };

  tl.set("#tronco", { scaleY: 0, transformOrigin: "50% 0%" }, 0);
  tl.set("#card-t .titulo, #card-t .ln, #card-v .titulo", { scaleX: 0, transformOrigin: "0% 50%" }, 0);
  tl.set("#card-v .img", { clipPath: "inset(100% 0% 0% 0%)" }, 0);
  tl.set("#peca3 .titulo, #peca3 .ln", { opacity: 0 }, 0);
  tl.set("#fio", { scaleY: 0, transformOrigin: "50% 100%" }, 0);

  // ===== 1 · Capa (0,0–3,4): tudo pronto no quadro 0. A cartela sai antes de o balão entrar =====
  cartOut("cc", 3.1);

  // ===== 2 · O pedido: o balão nasce da cauda, POR CIMA do diretor inativo (que fica no lugar) =====
  // opacidade quase instantânea: o balão nunca fica translúcido sobre o diretor
  fromTo("#balao", { scale: 0.35 }, { scale: 1, duration: 0.6, ease: IN, transformOrigin: "540px 919px" }, 3.45);
  fromTo("#balao", { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, 3.45);

  // ===== 3 · O diretor recebe — eventos em degraus de >= 0,25 s =====
  // 8,10: o texto do balão sai; você 160 → 112
  sai("#balao .txt, #balao .selo-exemplo, #balao .cauda", 8.1, 0.12);
  voce(0.7, 8.1); sai("#voce-rot, #ln-capa", 8.1, 0.15);
  // 8,10–8,50: o próprio balão se recolhe até 160×200 logo abaixo de você ENQUANTO o texto sai (sem caixa vazia parada)
  fromTo("#balao .balao", { clipPath: "inset(-24px 0px 0px 0px round 28px)" }, { clipPath: "inset(0px 260px 148px 260px round 13px)", duration: 0.4, ease: "power2.out" }, 8.1);
  // sobe só depois que o rótulo "Você" já está saindo (não passa por cima dele)
  fromTo("#balao", { y: 0 }, { y: -164, duration: 0.3, ease: MV }, 8.2);
  // 8,50: vira a peça (o conteúdo aparece)
  set("#peca3", { opacity: 1 }, 8.5); set("#balao", { opacity: 0 }, 8.5);
  to("#peca3 .titulo, #peca3 .ln", { opacity: 1, duration: 0.2, ease: "none" }, 8.5);
  // 8,95: a peça desce e ENTRA no diretor (recortada na borda dele); o diretor acende no contato
  to("#peca3", { y: 200, duration: 0.6, ease: MV }, 8.95);
  liga("#dir240a", 9.0, 0.3);
  // 9,30: o conector se desenha; 9,60: rótulo e cartela juntos; 10,15: indicador (depois da cartela)
  set("#tronco", { opacity: 1 }, 9.3); tronco(784, 185, 9.3, 0.3);
  entra("#rot-dir", 9.6, { y: 8, d: 0.4 }); cartIn("cd", 9.6);
  entra("#ind-0", 10.15, { y: 8 });
  cartOut("cd", 13.9);

  // ===== 4 · Perguntas =====
  set("#dir240i, #peca3", { opacity: 0 }, 14.2);
  morph("#dir240a", 1097, 240, "#dir160", 1137, 160, 14.2, 0.4);
  tronco(784, 265, 14.2, 0.4);
  cartIn("cp", 14.25);
  fromTo("#mini-p", { y: 150, opacity: 0 }, { y: 0, duration: 0.5, ease: MV }, 14.9);
  to("#mini-p", { opacity: 1, duration: 0.25, ease: "none" }, 14.9);
  fromTo("#mini-r", { y: -109, opacity: 0 }, { y: 0, duration: 0.5, ease: MV }, 16.0);
  to("#mini-r", { opacity: 1, duration: 0.2, ease: "none" }, 16.05);
  cartOut("cp", 19.0); sai("#mini-p, #mini-r, #rot-dir", 19.0);

  // ===== 5a · Equipe: estrutura =====
  sai("#ind-0", 19.3); liga("#ind-1", 19.3);
  morph("#dir160", 1137, 160, "#dir112", 872, 112, 19.3, 0.45);
  tronco(784, 24, 19.3, 0.45);
  entra("#org-i", 19.75, { y: 12, d: 0.45 });
  cartIn("ce", 20.2);
  sai("#org-i, #ind-1", 22.85, 0.25);
  voce(0.6, 22.9, 0.3);
  to("#dir112", { y: -32, duration: 0.3, ease: MV }, 22.9);
  tronco(768, 8, 22.9, 0.3);

  // um grupo por vez: ramo + título (inativo) → a fatia chega → o título ACENDE (cor, 0,3 s, sem passar por opacidade 0) → linhas
  const grupo = (n, t0) => {
    const c = CARDS[n];
    set("#card-" + n, { opacity: 1, y: 0 }, t0);
    entra("#t-" + n, t0, { y: 12, d: 0.3 });
    desenha("#ramo-" + n, t0, 0.2);
    // a fatia desce reta pelo ramo e para acima do título (y 870 → 910; não cobre o texto)
    set("#fatia", { opacity: 0, x: 0, y: 0, scale: 1 }, t0 + 0.09);
    to("#fatia", { opacity: 1, duration: 0.08, ease: "none" }, t0 + 0.1);
    fromTo("#fatia", { y: 0 }, { y: 40, duration: 0.2, ease: "power2.out" }, t0 + 0.1);
    // o título ACENDE (cor, 0,25 s, sem passar por opacidade 0); a primeira linha só entra 0,25 s depois de aceso
    to("#t-" + n, { color: "${AGENTE}", duration: 0.25, ease: "power1.inOut" }, t0 + 0.35);
    let tl0 = t0 + 0.85;
    if (n === 2) {
      // Produção: a fatia segue até o Designer pela esquerda do título (sem cruzar o texto); os outros entram inativos
      fromTo("#fatia", { x: 0 }, { x: c.bx - 540, duration: 0.25, ease: MV }, t0 + 0.6);
      fromTo("#fatia", { y: 40 }, { y: c.by - 870, duration: 0.25, ease: MV }, t0 + 0.85);
      tl0 = t0 + 1.1;
      to("#fatia", { opacity: 0, scale: 0.6, duration: 0.15, ease: OUT }, t0 + 1.1);
    } else to("#fatia", { opacity: 0, scale: 0.6, duration: 0.15, ease: OUT }, t0 + 0.35);
    for (let i = 0; i < c.n; i++) entra("#r-" + n + "-" + i, tl0 + i * 0.12, { y: 16, d: 0.5 });
  };
  const saiCartao = (n, t) => { to("#card-" + n, { y: 24, opacity: 0, duration: 0.25, ease: OUT }, t); sai("#ramo-" + n, t, 0.2); };
  grupo(0, 23.15);
  saiCartao(0, 28.35); grupo(1, 28.6);
  saiCartao(1, 33.45); grupo(2, 33.7);
  saiCartao(2, 36.35); grupo(3, 36.6);

  // ===== 5f · Equipe completa =====
  cartOut("ce", 39.4); saiCartao(3, 39.4);
  voce(0.7, 39.45, 0.4);
  to("#dir112", { y: 0, duration: 0.4, ease: MV }, 39.45);
  tronco(784, 24, 39.45, 0.4);
  entra("#org-a", 39.75, { y: 12, d: 0.45 }); liga("#ind-1", 39.75);

  // ===== 6 · Texto e visual: 1) o organograma sai inteiro; 2) Redator e Diretor de arte nascem onde estavam os
  // nomes, viajam até os centros dos cartões e viram os cartões (troca seca, sem transparência) =====
  sai("#org-a, #dir112", 41.9, 0.25);
  sai("#ind-1", 41.9); liga("#ind-2", 41.9);
  fromTo("#blk-red", { scale: 0.4, x: 335 - 360, y: 1210 - 1016 }, { scale: 1, x: 0, y: 0, duration: 0.45, ease: MV, transformOrigin: "360px 1016px" }, 42.15);
  // Diretor de arte abre para a direita primeiro (x rápido): os dois blocos já nascem e seguem separados
  fromTo("#blk-arte", { scale: 0.4, x: 335 - 720 }, { scale: 1, x: 0, duration: 0.45, ease: "power3.out", transformOrigin: "720px 1016px" }, 42.15);
  fromTo("#blk-arte", { y: 1258 - 1016 }, { y: 0, duration: 0.45, ease: MV }, 42.15);
  fromTo("#blk-red, #blk-arte", { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, 42.15);
  set("#blk-red, #blk-arte", { opacity: 0 }, 42.6);
  set("#card-t, #card-v", { opacity: 1 }, 42.6);
  fromTo("#card-t", { scale: 0.35 }, { scale: 1, duration: 0.35, ease: IN, transformOrigin: "360px 1016px" }, 42.6);
  fromTo("#card-v", { scale: 0.35 }, { scale: 1, duration: 0.35, ease: IN, transformOrigin: "720px 1016px" }, 42.6);
  to("#card-t .titulo, #card-t .ln", { scaleX: 1, duration: 0.35, ease: TXT, stagger: 0.07 }, 42.8);
  to("#card-v .img", { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: TXT }, 42.8);
  to("#card-v .titulo", { scaleX: 1, duration: 0.35, ease: TXT }, 43.2);
  entra("#rot-t, #rot-v", 42.95, { y: 8, d: 0.35 });
  cartIn("ct", 43.1);
  cartOut("ct", 46.0); sai("#rot-t, #rot-v", 46.0, 0.25);

  // ===== 7 · Revisão e correção =====
  sai("#ind-2", 46.0); liga("#ind-3", 46.0);
  // junção sem sobreposição: os dois cartões encolhem em direção ao eixo SEM se tocar e saem; depois a peça única entra
  to("#card-t", { x: 90, scale: 0.5, duration: 0.35, ease: MV, transformOrigin: "360px 1016px" }, 46.1);
  to("#card-v", { x: -90, scale: 0.5, duration: 0.35, ease: MV, transformOrigin: "720px 1016px" }, 46.1);
  sai("#card-t, #card-v", 46.2, 0.25);
  fromTo("#peca-a", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: IN, transformOrigin: "540px 1016px" }, 46.47);
  entra("#revisor", 46.7, { x: -48, y: 0, d: 0.5 });
  entra("#rot-rev", 46.95, { y: 8, d: 0.35 });
  cartIn("cr", 47.15);
  fromTo("#leitura", { y: 0, opacity: 0 }, { y: 360, duration: 0.6, ease: LN }, 47.8);
  to("#leitura", { opacity: 1, duration: 0.08 }, 47.8); to("#leitura", { opacity: 0, duration: 0.12 }, 48.28);
  entra("#ck-1", 47.9, { x: -16, y: 0, d: 0.35 });
  entra("#ck-2", 48.2, { x: -16, y: 0, d: 0.35 });
  entra("#ck-3", 48.5, { x: -16, y: 0, d: 0.35 });
  liga("#marca-aj", 48.5); liga("#selo-ex", 48.5);
  // a peça (220×275) desce até a Criação; Criação entra; só o Redator acende, com o rótulo
  to("#peca7", { scale: ${P8.esc}, y: ${CRI.pecaCy - 1016}, duration: 0.6, ease: MV, transformOrigin: "540px 1016px" }, 49.2);
  tronco(784, ${Math.round(CRI.pecaCy - 137.5 - 8 - 784)}, 49.2, 0.6);
  entra("#arte7, #red7i", 49.5, { y: 12, d: 0.3 });
  liga("#red7a", 49.9); set("#red7i", { opacity: 0 }, 50.2);
  entra("#rot-red", 49.95, { y: 8, d: 0.35 });
  // correção à vista: a barra que vazava recolhe para dentro da margem (o contorno vai junto) e vira duas linhas
  to("#pa-tit", { scaleX: 218 / 340, duration: 0.3, ease: MV, transformOrigin: "0% 50%" }, 50.15);
  set("#peca-b", { opacity: 1 }, 50.45); set("#marca-b", { opacity: 1 }, 50.45); set("#peca-a", { opacity: 0 }, 50.45);
  // volta (contorno ainda lá), Criação sai
  to("#peca7", { scale: 1, y: 0, duration: 0.6, ease: MV }, 50.75);
  tronco(784, 24, 50.75, 0.6);
  sai("#red7a, #arte7, #rot-red", 50.85);
  // "ajustar" vira "Texto ✓" e o contorno some no mesmo instante; depois o selo
  sai("#ck-3", 51.45, 0.2); entra("#ck-3b", 51.5, { x: 0, y: 0, d: 0.3 }); sai("#marca-b", 51.45, 0.25);
  fromTo("#selo-rev", { opacity: 0, scale: 1.2, x: 0, y: -12 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: IN, transformOrigin: "787px 1160px" }, 51.85);

  // ===== 8 · Volta para você: a peça (220×275) sobe; o fio teal acompanha e se recolhe =====
  cartOut("cr", 54.3);
  sai("#revisor, #rot-rev, #ck, #ck-fim, #selo-ex", 54.3);
  to("#peca7", { scale: ${P8.esc}, y: ${P8.cy - 1016}, duration: 0.6, ease: MV, transformOrigin: "540px 1016px" }, 54.45);
  to("#selo-rev", { x: ${SELO8.x - 664}, y: ${SELO8.y - 1132}, duration: 0.6, ease: MV }, 54.45);
  sai("#tronco", 54.45, 0.2);
  set("#fio", { opacity: 1 }, 54.45);
  fromTo("#fio", { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: LN, transformOrigin: "50% 100%" }, 54.45);
  sai("#fio", 55.1, 0.25);
  cartIn("cu", 54.95);

  // ===== 9 · Você decide =====
  cartOut("cu", 58.0);
  entra("#bt-apr, #bt-aj", 58.35, { y: 16, d: 0.5, st: 0.06 });
  cartIn("cx", 58.7);
  fromTo("#anel", { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.15, ease: TXT, transformOrigin: "540px ${BT.y1 + BT.h / 2}px" }, 60.9);
  to("#anel", { opacity: 0, scale: 1.05, duration: 0.35, ease: TXT }, 61.15);
  liga("#bt-apr-t", 60.9, 0.2);
  fromTo("#check", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.2)", transformOrigin: "540px ${P8.cy}px" }, 61.2);

  // ===== 10 · Publicar =====
  cartOut("cx", 62.2); sai("#bt-apr, #bt-apr-t, #bt-aj", 62.2, 0.25);
  entra("#pub", 62.5, { y: 16, d: 0.5 });
  entra("#aguarda", 62.8, { y: 8, d: 0.35 });
  cartIn("cb", 62.95);

  // ===== 11 · Final =====
  cartOut("cb", 66.2);
  sai("#peca7, #selo-rev, #check, #pub, #aguarda, #ind-3", 66.2);
  voce(1, 66.4, 0.5);
  entra("#voce-rot", 66.8, { y: 0, d: 0.25, ease: "power1.inOut" });
  cartIn("cf", 66.75);
  cartOut("cf", 69.1); sai("#voce, #voce-rot", 69.1);
  // laço: nos últimos 0,3 s o logo sai (assinatura) e "Você" 160 volta à posição da capa — último quadro emenda com o primeiro
  tl.to("#voce, #voce-rot", { opacity: 1, duration: 0.25, ease: "power1.inOut" }, ${DUR} - 0.3);

  window.__timelines["historia"] = tl;
})();`;

const historia = `<template>
  <style>
${fontFace()}
#root { position: absolute; inset: 0; overflow: hidden; background: transparent;
${decl}
  font-family: var(--fonte-texto); color: var(--cor-texto); -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; font-kerning: normal; }
#root *, #root *::before, #root *::after { box-sizing: border-box; }
/* ---- componentes.css (criacao/, v04) ---- */
${comp}
/* ---- produção (motion) ---- */
#palco { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform: translateY(48px); } /* grade da rodada 2: +48 px; nunca animado */
.cam { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; pointer-events: none; }
.o0 { opacity: 0; }
.cartela .lin { display: block; }
.barra { position: absolute; left: 538px; top: 784px; width: 4px; height: 100px; border-radius: 2px; background: var(--cor-linha); }
.barra.voce { height: 456px; background: var(--cor-voce); }
#leitura { position: absolute; left: 356px; top: 836px; width: 360px; height: 4px; border-radius: 2px; background: var(--cor-linha); }
  </style>
  <div id="root" data-composition-id="historia" data-width="1080" data-height="1920">
    <div id="palco" data-layout-allow-overflow data-layout-allow-overlap>
${L.join("\n")}
    </div>
  </div>
  <script>${TL}
  </script>
</template>
`;

const assinatura = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; }
    /* logo oficial (sem redesenhar nem recolorir), 540 px centrado no eixo 540 (x 270–810, y 972–1065) — comp 12 */
    #a-logo { position: absolute; left: 270px; top: 972px; width: 540px; height: auto; opacity: 0; }
  </style>
  <div id="root" data-composition-id="assinatura" data-width="1080" data-height="1920">
    <img id="a-logo" src="assets/logo/logo-preto.png" alt="Movix Track" />
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      // logo: opacidade, desfoque e escala uniforme só na entrada (comp 12); parado a partir de ~0,8 s
      tl.fromTo("#a-logo", { opacity: 0, filter: "blur(8px)", scale: 1.03 }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.5, ease: "expo.out", immediateRender: false }, 0.3);
      // laço: o logo sai 0,6 s antes do fim; o último quadro é o fundo liso com "Você" na posição da capa
      tl.to("#a-logo", { opacity: 0, duration: 0.25, ease: "power3.in" }, ${+(DUR - T_ASS - 0.6).toFixed(2)});
      window.__timelines["assinatura"] = tl;
    })();
  </script>
</template>
`;

const index = `<!doctype html>
<html lang="pt-BR" data-resolution="portrait" data-composition-variables='[{"id":"cta","type":"string","label":"CTA da assinatura (vazio = versão sem CTA para Reels, TikTok, Facebook e site)","default":"Passo a passo completo no carrossel."}]'>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Do pedido à aprovação · motion vertical 9:16 v04 · 2026-001-demo-agents-movix</title>
    <!-- GERADO por gerar.mjs (v04). GSAP 3.15.0 local (licença Standard "no charge"); a CDN não é usada -->
    <script src="node_modules/gsap/dist/gsap.min.js"></script>
    <style>
      ${fontFace([["MX Texto", "Inter-Regular.otf", 400]])}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #061335; }
      #root { position: relative; width: 100%; height: 100%; }
      /* fundo LISO (--fundo-cena), sem brilho radial nem vinheta */
      #fundo { position: absolute; inset: 0; background: #061335; }
      #historia { z-index: 1; }
      /* grão estático neutro (~2%) contra faixas no H.264; abaixo da assinatura (o logo não recebe textura) */
      #grao { position: absolute; inset: 0; z-index: 2; pointer-events: none; background-image: url("assets/textura/grao-512.png"); background-size: 512px 512px; }
      #assinatura { z-index: 3; }
      /* CTA (variável "cta"): comp 12 — x 150–930, topo y 1112, 44 px Inter 400 --cor-texto-2, centrado no eixo 540 */
      #cta { position: absolute; left: 150px; top: 1112px; width: 780px; z-index: 4; text-align: center; text-wrap: balance;
        font: 400 44px/1.2 "MX Texto", sans-serif; color: #bfcbe2; }
      #cta-texto { display: block; opacity: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1080" data-height="1920">
      <div id="fundo"></div>
      <div id="historia" data-composition-id="historia" data-composition-src="compositions/historia.html" data-start="0" data-duration="${DUR_HIST}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="assinatura" data-composition-id="assinatura" data-composition-src="compositions/assinatura.html" data-start="${T_ASS}" data-duration="${+(DUR - T_ASS).toFixed(2)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="grao" data-layout-ignore></div>
      <div id="cta" class="clip" data-start="${+(T_ASS + 0.7).toFixed(2)}" data-duration="${+(DUR - T_ASS - 0.7).toFixed(2)}" data-track-index="2"><span id="cta-texto" data-var-text="cta">Passo a passo completo no carrossel.</span></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      (function () {
        const tl = gsap.timeline({ paused: true });
        tl.fromTo("#cta-texto", { opacity: 0, y: 12, filter: "blur(4px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, ease: "power2.out", immediateRender: false }, ${+(T_ASS + 0.8).toFixed(2)});
        tl.to("#cta-texto", { opacity: 0, duration: 0.25, ease: "power3.in" }, ${+(DUR - 0.6).toFixed(2)});
        window.__timelines["main"] = tl;
      })();
    </script>
  </body>
</html>
`;

writeFileSync(join(AQUI, "compositions/historia.html"), historia);
writeFileSync(join(AQUI, "compositions/assinatura.html"), assinatura);
writeFileSync(join(AQUI, "index.html"), index);
console.log("ok: index.html, compositions/historia.html, compositions/assinatura.html");
