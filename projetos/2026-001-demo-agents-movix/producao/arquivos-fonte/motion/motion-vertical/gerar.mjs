#!/usr/bin/env node
// Motion vertical v02 (1080×1920, 72,6 s) — motion-director, 2026-12-09.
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
const DUR = 72.6;          // duração total (roteiro v02)
const T_ASS = 69.1;        // início da assinatura
const DUR_HIST = 69.5;     // a história termina depois das saídas da tela 11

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
const ind = (atual) => C.indicador({ x0: 150, x1: 930, y: 1340, atual });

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

// ---------- Cartões de grupo (5b–5e) — medidas do montar.mjs (K) ----------
const CARTOES = [
  { g: "Estratégia", ramoX: 434, linhas: [["pesquisador", "Pesquisador", "levanta os fatos"], ["estrategista", "Estrategista", "define mensagem, público e canal"]] },
  { g: "Criação", ramoX: 379, linhas: [["redator", "Redator", "escreve títulos, legendas e roteiros"], ["diretor-arte", "Diretor de arte", "define como a peça vai parecer"]] },
  { g: "Produção", ramoX: 424, linhas: [["designer", "Designer", "monta posts e carrosséis"], ["motion", "Diretor de vídeo", "faz vídeos e animações", "inativo"], ["artista-3d", "Artista 3D", "cria cenas em 3D, quando a peça pede", "inativo", true]] },
  { g: "Qualidade", ramoX: 437, linhas: [["revisor", "Revisor", "confere tudo e dá nota"]] },
];
const K = { x0: 176, titulo: 944, tamT: 56, gapT: 24, lado: 112, gapL: 12, gapTx: 24, tamN: 44, tamF: 32 };
const RAMO_Y = 975; // centro do título (992–1054 na grade nova − 48)
function cartao(c, n) {
  const yL0 = K.titulo + Math.round(K.tamT * 1.1) + K.gapT;
  let h = `<div id="t-${n}" class="abs cartao-titulo" style="left:${K.x0}px;top:${K.titulo}px;font:500 ${K.tamT}px/1.1 var(--fonte-display);letter-spacing:-0.015em;color:var(--cor-inativo);white-space:nowrap">${c.g}</div>`;
  c.linhas.forEach(([gl, nome, fun, estado = "ativo", trac = false], i) => {
    const y = yL0 + i * (K.lado + K.gapL), ina = estado !== "ativo";
    const hTx = Math.round(K.tamN * 1.1) + 4 + Math.round(K.tamF * 1.25);
    h += `<div id="r-${n}-${i}" class="cam o0">` + C.bloco({ cx: K.x0 + K.lado / 2, cy: y + K.lado / 2, lado: K.lado, g: gl, estado, tracejado: trac })
      + `<div class="abs cartao-linha" style="left:${K.x0 + K.lado + K.gapTx}px;top:${y + Math.round((K.lado - hTx) / 2)}px;white-space:nowrap"><div class="cartao-nome" style="font:600 ${K.tamN}px/1.1 var(--fonte-texto);color:${ina ? "var(--cor-inativo)" : "var(--cor-texto)"}">${nome}</div><div class="cartao-funcao" style="margin-top:4px;font:400 ${K.tamF}px/1.25 var(--fonte-texto);color:${ina ? "var(--cor-inativo)" : "var(--cor-texto-2)"}">${fun}</div></div></div>`;
  });
  return h;
}
const ramosCartao = `<svg class="linhas" width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">${CARTOES.map((c, n) => `<path id="ramo-${n}" class="l-ativa" pathLength="1" style="opacity:0;stroke-dasharray:1 1;stroke-dashoffset:1" d="M540 904V${RAMO_Y}H${c.ramoX}"/>`).join("")}</svg>`;

// ---------- Peças ----------
const PECA_Y = 816;
const pecaA = C.peca({ cx: X, y: PECA_Y, w: 320, ajustar: true })
  .replace('<div class="titulo"', '<div class="titulo" id="pa-tit"')
  .replace('<svg class="marca-ajustar" style="', '<svg id="marca-aj" class="marca-ajustar" style="opacity:0;');
const pecaB = C.peca({ cx: X, y: PECA_Y, w: 320, refeito: true });
const lista = (fim) => C.checklist({ x: 724, y: 896, g: 36, itens: [{ t: "Marca", estado: "ok" }, { t: "Formato", estado: "ok" }, fim ? { t: "Texto", estado: "ok" } : { t: "Texto", estado: "ajustar", sub: "ajustar" }] });
let nItem = 0;
const ck = lista(false).replace(/<div class="item">/g, () => `<div class="item" id="ck-${++nItem}" style="opacity:0">`);
nItem = 0;
const ckFim = lista(true).replace(/<div class="item">/g, () => (++nItem < 3 ? `<div class="item" style="opacity:0">` : `<div class="item" id="ck-3b" style="opacity:0">`));
const seloExemplo = (y) => `<span class="abs selo-exemplo" style="left:${X}px;top:${y}px;transform:translateX(-50%);color:var(--cor-texto-3)">Exemplo ilustrativo</span>`;

// ---------- Camadas (ordem = empilhamento) ----------
const L = [];
// Linhas de fundo (atrás de tudo)
L.push(cam("ln-capa", C.linhas([[`M${X} 909V969`, "l-inativa l-tracejada"]])));
L.push(`<div id="tronco" class="barra o0"></div>`);
L.push(`<div id="fio" class="barra voce o0"></div>`);
L.push(cam("ramos", ramosCartao));
// Indicador (4 estados)
for (let i = 0; i < 4; i++) L.push(cam(`ind-${i}`, ind(i), "o0"));
// Tela 1–4: diretor (instâncias nativas por tamanho; troca por morph)
L.push(cam("peca3", C.peca({ cx: X, y: 852, w: 160, conteudo: "pedido" }), "o0"));
L.push(cam("mini-r", C.mini({ cx: X, y: 949, texto: "Quem tem carro.", de: "voce" }), "o0"));
L.push(cam("mini-p", C.mini({ cx: X, y: 800, texto: "Para qual público?", de: "diretor", selo: true }), "o0"));
L.push(cam("fatia", C.fatia({ cx: X, cy: 870, w: 40 }), "o0"));
L.push(cam("dir240i", C.bloco({ cx: X, cy: 1097, lado: 240, g: "diretor", diretor: true, estado: "inativo" })));
L.push(cam("dir240a", C.bloco({ cx: X, cy: 1097, lado: 240, g: "diretor", diretor: true }), "o0"));
L.push(cam("dir160", C.bloco({ cx: X, cy: 1137, lado: 160, g: "diretor", diretor: true }), "o0"));
L.push(cam("dir112", C.bloco({ cx: X, cy: 872, lado: 112, g: "diretor", diretor: true }), "o0"));
L.push(cam("rot-dir", C.rotuloH({ cx: X, y: 1237, r: "Diretor", cat: " · agente de IA" }), "o0"));
// Tela 5: organograma inativo (5a) e aceso (5f); cartões
L.push(cam("org-i", organograma("oi", false), "o0"));
L.push(cam("org-a", organograma("oa", true), "o0"));
CARTOES.forEach((c, n) => L.push(cam(`card-${n}`, cartao(c, n), "o0")));
// Tela 6: blocos da Criação → cartões Texto / Visual
L.push(cam("blk-red", C.bloco({ cx: 360, cy: 1016, lado: 112, g: "redator" }), "o0"));
L.push(cam("blk-arte", C.bloco({ cx: 720, cy: 1016, lado: 112, g: "diretor-arte" }), "o0"));
L.push(cam("card-v", C.peca({ cx: 720, y: PECA_Y, w: 320, conteudo: "visual" }), "o0"));
L.push(cam("card-t", C.peca({ cx: 360, y: PECA_Y, w: 320, conteudo: "texto" }), "o0"));
L.push(cam("rot-t", C.rotuloH({ cx: 360, y: 1236, r: "Texto" }), "o0"));
L.push(cam("rot-v", C.rotuloH({ cx: 720, y: 1236, r: "Visual" }), "o0"));
// Tela 7: revisão
L.push(cam("red7i", C.bloco({ cx: 380, cy: 1120, lado: 112, g: "redator", estado: "inativo" }), "o0"));
L.push(cam("red7a", C.bloco({ cx: 380, cy: 1120, lado: 112, g: "redator" }), "o0"));
L.push(cam("arte7", C.bloco({ cx: 700, cy: 1120, lado: 112, g: "diretor-arte", estado: "inativo" }), "o0"));
L.push(cam("selo-ex", seloExemplo(1240), "o0"));
L.push(`<div id="peca7" class="cam">${cam("peca-a", pecaA, "o0")}${cam("peca-b", pecaB, "o0")}</div>`);
L.push(`<div id="leitura" class="o0"></div>`);
L.push(cam("revisor", C.bloco({ cx: 276, cy: 872, lado: 160, g: "revisor" }), "o0"));
L.push(cam("rot-rev", C.rotuloH({ cx: 276, y: 972, r: "Revisor" }), "o0"));
L.push(cam("ck", ck));
L.push(cam("ck-fim", ckFim));
L.push(cam("selo-rev", C.seloRevisado({ x: 700 - 36, y: PECA_Y + 400 - 28 - 56 }), "o0"));
// Telas 9–10: decisão e publicar
L.push(cam("check", C.checkAprovado({ cx: X, cy: 900 }), "o0"));
L.push(cam("anel", `<div class="anel-toque" style="left:${X - 252}px;top:${1040 - 12}px;width:504px;height:136px"></div>`, "o0"));
L.push(cam("bt-apr", C.botao({ cx: X, y: 1040, w: 480, h: 112, texto: "Aprovar", tipo: "aprovar" }), "o0"));
L.push(cam("bt-apr-t", C.botao({ cx: X, y: 1040, w: 480, h: 112, texto: "Aprovar", tipo: "aprovar tocado" }), "o0"));
L.push(cam("bt-aj", C.botao({ cx: X, y: 1176, w: 480, h: 112, texto: "Pedir ajuste" }), "o0"));
L.push(cam("pub", C.botao({ cx: X, y: 1040, w: 480, h: 112, texto: "Publicar", tipo: "bloqueado", glifoNome: "cadeado" }), "o0"));
L.push(cam("aguarda", C.rotuloH({ cx: X, y: 1172, r: '<span class="cat">aguardando você</span>', tam: 36 }), "o0"));
// Você (sempre presente) e o pedido
L.push(cam("voce", C.voce({ cx: X, y: 664, lado: 160 })));
L.push(cam("voce-rot", C.rotuloH({ cx: X, y: 844, r: "Você", tam: 52, voce: true })));
L.push(cam("balao", C.balao({ cx: X, y: 941, w: 680, texto: "Quero um carrossel<br>do Movix Track<br>no Instagram.<br>Até sexta." }), "o0"));
L.push(`<div id="papel" class="o0"></div>`);
// Cartelas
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

// ---------- Timeline (tempos absolutos do roteiro v02) ----------
const TL = String.raw`
(function () {
  const tl = gsap.timeline({ paused: true });
  const IN = "expo.out", OUT = "power3.in", MV = "power2.inOut", TXT = "power2.out", LN = "sine.inOut";
  // entrada / saída genéricas (opacidade sempre explícita para o seek ser determinístico)
  const entra = (s, t, o = {}) => tl.fromTo(s, { opacity: 0, x: o.x || 0, y: o.y ?? 12 }, { opacity: 1, x: 0, y: 0, duration: o.d || 0.5, ease: o.ease || IN, stagger: o.st || 0, immediateRender: false }, t);
  const sai = (s, t, d = 0.3) => tl.to(s, { opacity: 0, duration: d, ease: OUT }, t);
  const liga = (s, t, d = 0.3) => tl.to(s, { opacity: 1, duration: d, ease: "power1.inOut" }, t);
  // cartela: entra por linha (stagger 0,1 s, 0,35 s, power2.out, desfoque 4 px só na entrada); sai em 0,25 s
  const linhas = (id) => "#" + id + " .lin";
  const cartIn = (id, t) => tl.fromTo(linhas(id), { opacity: 0, y: 24, filter: "blur(4px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.35, ease: TXT, stagger: 0.1, immediateRender: false }, t);
  const cartOut = (id, t) => tl.to(linhas(id), { opacity: 0, duration: 0.25, ease: OUT, stagger: 0.04 }, t);
  // troca de tamanho de um bloco: a instância A escala até o tamanho de B enquanto B (nativa) vem da escala de A;
  // as duas se cruzam (só o traço muda: 3 px de borda e 4 px de glifo continuam nativos no fim)
  const morph = (a, ca, la, b, cb, lb, t, d) => {
    tl.fromTo(a, { scale: 1, y: 0 }, { scale: lb / la, y: cb - ca, duration: d, ease: MV, immediateRender: false, transformOrigin: "540px " + ca + "px" }, t);
    tl.to(a, { opacity: 0, duration: d * 0.6, ease: "none" }, t + d * 0.4);
    tl.fromTo(b, { scale: la / lb, y: ca - cb }, { scale: 1, y: 0, duration: d, ease: MV, immediateRender: false, transformOrigin: "540px " + cb + "px" }, t);
    tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: d * 0.6, ease: "none", immediateRender: false }, t + d * 0.2);
  };
  // você: 160 (herói) ↔ 112 ↔ 96, escala a partir do topo (540, 664)
  const voce = (esc, t, d = 0.5) => tl.to("#voce", { scale: esc, duration: d, ease: MV, transformOrigin: "540px 664px" }, t);
  // tronco (conector azul): topo e comprimento
  const tronco = (topo, comp, t, d = 0.4) => tl.to("#tronco", { y: topo - 784, scaleY: comp / 100, duration: d, ease: MV, transformOrigin: "50% 0%" }, t);
  const desenha = (s, t, d = 0.3) => { tl.set(s, { opacity: 1 }, t); tl.fromTo(s, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: LN, immediateRender: false }, t); };

  // estado inicial (quadro 0 = capa)
  tl.set("#tronco", { scaleY: 0, transformOrigin: "50% 0%" }, 0);
  tl.set("#card-t .titulo, #card-t .ln, #card-v .titulo", { scaleX: 0, transformOrigin: "0% 50%" }, 0);
  tl.set("#card-v .img", { clipPath: "inset(100% 0% 0% 0%)" }, 0);
  tl.set("#papel", { clipPath: "inset(0px 0px 0px 0px round 28px)" }, 0);

  // ===== 1 · Capa (0,0–3,4): tudo pronto no quadro 0 =====
  cartOut("cc", 3.2);
  sai("#dir240i", 3.2); sai("#ln-capa", 3.2);

  // ===== 2 · O pedido (3,4–8,1): o balão nasce da cauda =====
  tl.fromTo("#balao", { opacity: 0, scale: 0.35 }, { opacity: 1, scale: 1, duration: 0.6, ease: IN, transformOrigin: "540px 919px", immediateRender: false }, 3.4);

  // ===== 3 · O diretor recebe (8,1–14,2) =====
  entra("#ind-0", 8.1, { y: 8 });
  voce(0.7, 8.1); sai("#voce-rot", 8.1, 0.25);
  liga("#dir240i", 8.45, 0.3);
  // o balão vira a peça: o texto sai, o papel (mesma forma) se recolhe até 160×200 junto de você
  sai("#balao .txt, #balao .selo-exemplo, #balao .cauda", 8.1, 0.15);
  tl.set("#papel", { opacity: 1 }, 8.25); tl.set("#balao", { opacity: 0 }, 8.25);
  tl.fromTo("#papel", { clipPath: "inset(0px 0px 0px 0px round 28px)", y: 0 }, { clipPath: "inset(0px 260px 148px 260px round 13px)", y: -151, duration: 0.35, ease: MV, immediateRender: false }, 8.25);
  tl.set("#peca3", { y: -62 }, 0);
  liga("#peca3", 8.55, 0.15); tl.set("#papel", { opacity: 0 }, 8.7);
  // desce pela linha até o diretor, que acende no contato
  tl.set("#tronco", { opacity: 1 }, 8.45); tronco(784, 185, 8.45, 0.45);
  tl.to("#peca3", { y: 0, duration: 0.45, ease: MV }, 8.6);
  liga("#dir240a", 8.85, 0.3);
  entra("#rot-dir", 9.1, { y: 8, d: 0.4 }); cartIn("cd", 9.1);
  cartOut("cd", 13.9);

  // ===== 4 · Perguntas (14,2–19,3) =====
  tl.to("#peca3", { y: 150, opacity: 0, duration: 0.3, ease: OUT }, 14.2);
  tl.set("#dir240i", { opacity: 0 }, 14.2);
  morph("#dir240a", 1097, 240, "#dir160", 1137, 160, 14.2, 0.4);
  tronco(784, 265, 14.2, 0.4);
  cartIn("cp", 14.25);
  // pergunta sai do diretor e sobe; resposta sai de você (por trás da pergunta) e desce
  tl.fromTo("#mini-p", { y: 150, opacity: 0 }, { y: 0, duration: 0.5, ease: MV, immediateRender: false }, 14.9);
  tl.to("#mini-p", { opacity: 1, duration: 0.25, ease: "none" }, 14.9);
  tl.fromTo("#mini-r", { y: -109, opacity: 0 }, { y: 0, duration: 0.5, ease: MV, immediateRender: false }, 16.0);
  tl.to("#mini-r", { opacity: 1, duration: 0.2, ease: "none" }, 16.05);
  cartOut("cp", 19.0); sai("#mini-p, #mini-r, #rot-dir", 19.0);

  // ===== 5a · Equipe: estrutura (19,3–23,0) =====
  sai("#ind-0", 19.3); liga("#ind-1", 19.3);
  morph("#dir160", 1137, 160, "#dir112", 872, 112, 19.3, 0.45);
  tronco(784, 24, 19.3, 0.45);
  entra("#org-i", 19.75, { y: 12, d: 0.45 });
  cartIn("ce", 20.2);

  // passagem para os cartões: organograma e indicador saem; você 96; diretor sobe
  sai("#org-i, #ind-1", 22.85, 0.25);
  voce(0.6, 22.9, 0.3);
  tl.to("#dir112", { y: -32, duration: 0.3, ease: MV }, 22.9);
  tronco(768, 8, 22.9, 0.3);

  // um grupo por vez: ramo → fatia (sai do diretor, desce, corre o ramo) → título acende → linhas
  const grupo = (n, t0, nLinhas) => {
    entra("#t-" + n, t0, { y: 12, d: 0.3 });
    desenha("#ramo-" + n, t0, 0.25);
    const xf = [448, 393, 438, 451][n];
    tl.set("#fatia", { opacity: 0, x: 0, y: 0, scale: 1 }, t0 + 0.09);
    tl.to("#fatia", { opacity: 1, duration: 0.08, ease: "none" }, t0 + 0.1);
    tl.fromTo("#fatia", { y: 0 }, { y: 105, duration: 0.14, ease: "power1.in", immediateRender: false }, t0 + 0.1);
    tl.fromTo("#fatia", { x: 0 }, { x: xf - 540, duration: 0.26, ease: "power2.out", immediateRender: false }, t0 + 0.24);
    tl.to("#fatia", { opacity: 0, scale: 0.6, duration: 0.15, ease: OUT }, t0 + 0.5);
    tl.to("#t-" + n, { color: "#4A7FF3", duration: 0.25, ease: "power1.inOut" }, t0 + 0.45);
    for (let i = 0; i < nLinhas; i++) entra("#r-" + n + "-" + i, t0 + 0.45 + i * 0.12, { y: 16, d: 0.5 });
    tl.set("#card-" + n, { opacity: 1 }, t0);
  };
  const saiCartao = (n, t) => {
    tl.to("#card-" + n, { y: 24, opacity: 0, duration: 0.25, ease: OUT }, t);
    sai("#ramo-" + n, t, 0.2);
  };
  // o cartão anterior sai por inteiro (0,25 s) antes de o próximo entrar no mesmo lugar
  grupo(0, 23.15, 2);                        // 5b · Estratégia (23,0–28,4)
  saiCartao(0, 28.35); grupo(1, 28.6, 2);    // 5c · Criação (28,4–33,5)
  saiCartao(1, 33.45); grupo(2, 33.7, 3);    // 5d · Produção (33,5–36,4): fatia só ao Designer; os outros dois inativos
  saiCartao(2, 36.35); grupo(3, 36.6, 1);    // 5e · Qualidade (36,4–39,4)

  // ===== 5f · Equipe completa (39,4–41,9), sem cartela =====
  cartOut("ce", 39.4); saiCartao(3, 39.4);
  voce(0.7, 39.45, 0.4);
  tl.to("#dir112", { y: 0, duration: 0.4, ease: MV }, 39.45);
  tronco(784, 24, 39.45, 0.4);
  entra("#org-a", 39.75, { y: 12, d: 0.45 }); liga("#ind-1", 39.75);

  // ===== 6 · Texto e visual (41,9–46,0) =====
  sai("#oa-lin, #oa-col-0, #oa-col-2, #oa-col-3, #oa-col-1 .grupo, #dir112", 41.9);
  sai("#oa-redator, #oa-diretor-de-arte", 41.95, 0.2);
  sai("#ind-1", 41.9); liga("#ind-2", 41.9);
  tl.fromTo("#blk-red, #blk-arte", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.2, ease: IN, immediateRender: false, transformOrigin: (i) => (i ? "720px" : "360px") + " 1016px" }, 42.0);
  // os blocos crescem até os cartões 320×400, ao mesmo tempo
  tl.to("#blk-red, #blk-arte", { scale: 320 / 112, duration: 0.45, ease: IN }, 42.2);
  tl.to("#blk-red, #blk-arte", { opacity: 0, duration: 0.2, ease: "none" }, 42.25);
  tl.fromTo("#card-t", { opacity: 0, scale: 0.35 }, { opacity: 1, scale: 1, duration: 0.45, ease: IN, immediateRender: false, transformOrigin: "360px 1016px" }, 42.2);
  tl.fromTo("#card-v", { opacity: 0, scale: 0.35 }, { opacity: 1, scale: 1, duration: 0.45, ease: IN, immediateRender: false, transformOrigin: "720px 1016px" }, 42.2);
  // montagem em paralelo: linhas do texto e imagem do visual
  tl.to("#card-t .titulo, #card-t .ln", { scaleX: 1, duration: 0.35, ease: TXT, stagger: 0.07 }, 42.45);
  tl.to("#card-v .img", { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: TXT }, 42.45);
  tl.to("#card-v .titulo", { scaleX: 1, duration: 0.35, ease: TXT }, 42.85);
  entra("#rot-t, #rot-v", 42.55, { y: 8, d: 0.35 });
  cartIn("ct", 42.75);
  cartOut("ct", 46.0); sai("#rot-t, #rot-v", 46.0, 0.25);

  // ===== 7 · Revisão e correção (46,0–54,3) =====
  sai("#ind-2", 46.0); liga("#ind-3", 46.0);
  tl.to("#card-t", { x: 180, duration: 0.6, ease: MV }, 46.0);
  tl.to("#card-v", { x: -180, duration: 0.6, ease: MV }, 46.0);
  liga("#peca-a", 46.3, 0.3);
  tl.set("#card-t, #card-v", { opacity: 0 }, 46.6);
  entra("#revisor", 46.6, { x: -48, y: 0, d: 0.5 });
  entra("#rot-rev", 46.85, { y: 8, d: 0.35 });
  cartIn("cr", 47.05);
  // linha de leitura desce sobre a peça; itens entram um por vez
  tl.fromTo("#leitura", { y: 0, opacity: 0 }, { y: 360, duration: 0.6, ease: LN, immediateRender: false }, 47.7);
  tl.to("#leitura", { opacity: 1, duration: 0.08 }, 47.7); tl.to("#leitura", { opacity: 0, duration: 0.12 }, 48.18);
  entra("#ck-1", 47.8, { x: -16, y: 0, d: 0.35 });
  entra("#ck-2", 48.1, { x: -16, y: 0, d: 0.35 });
  entra("#ck-3", 48.4, { x: -16, y: 0, d: 0.35 });
  liga("#marca-aj", 48.4); liga("#selo-ex", 48.4);
  // a peça desce até a Criação (mesma regra de direção, em escala menor)
  entra("#red7i, #arte7", 49.55, { y: 12, d: 0.3 });
  tl.to("#peca7", { scale: 0.5, y: 104, duration: 0.6, ease: MV, transformOrigin: "540px 1016px" }, 49.2);
  tronco(784, 228, 49.2, 0.6);
  // só o Redator acende; a linha que vazava recolhe para dentro da margem e vira duas linhas curtas
  liga("#red7a", 49.9); tl.set("#red7i", { opacity: 0 }, 50.2);
  sai("#marca-aj", 50.05, 0.15);
  tl.to("#pa-tit", { scaleX: 0.9, duration: 0.3, ease: MV, transformOrigin: "0% 50%" }, 50.05);
  liga("#peca-b", 50.2, 0.4); tl.set("#peca-a", { opacity: 0 }, 50.6);
  // a peça sobe de volta
  tl.to("#peca7", { scale: 1, y: 0, duration: 0.6, ease: MV }, 50.6);
  tronco(784, 24, 50.6, 0.6);
  sai("#red7a, #arte7", 50.7);
  sai("#ck-3", 51.3, 0.2); entra("#ck-3b", 51.35, { x: 0, y: 0, d: 0.3 });
  tl.fromTo("#selo-rev", { opacity: 0, scale: 1.2, x: 0, y: -12 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: IN, immediateRender: false, transformOrigin: "787px 1160px" }, 51.7);

  // ===== 8 · Volta para você (54,3–58,0) =====
  cartOut("cr", 54.3);
  sai("#revisor, #rot-rev, #ck, #ck-fim, #selo-ex", 54.3);
  tl.to("#peca7", { scale: 0.5, y: -116, duration: 0.6, ease: MV, transformOrigin: "540px 1016px" }, 54.4);
  tl.to("#selo-rev", { x: -80, y: -216, duration: 0.6, ease: MV }, 54.4);
  sai("#tronco", 54.4, 0.2);
  tl.fromTo("#fio", { opacity: 1, scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: LN, transformOrigin: "50% 100%", immediateRender: false }, 54.4);
  cartIn("cu", 55.0);

  // ===== 9 · Você decide (58,0–62,2) =====
  cartOut("cu", 58.0); sai("#fio", 58.0);
  entra("#bt-apr, #bt-aj", 58.2, { y: 16, d: 0.5, st: 0.06 });
  cartIn("cx", 58.55);
  // toque em Aprovar: anel de toque e preenchimento teal; o check pousa na peça
  tl.fromTo("#anel", { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.15, ease: TXT, immediateRender: false, transformOrigin: "540px 1096px" }, 60.9);
  tl.to("#anel", { opacity: 0, scale: 1.05, duration: 0.35, ease: TXT }, 61.15);
  liga("#bt-apr-t", 60.9, 0.2);
  tl.fromTo("#check", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.2)", immediateRender: false, transformOrigin: "540px 900px" }, 61.2);

  // ===== 10 · Publicar (62,2–66,2) =====
  cartOut("cx", 62.2); sai("#bt-apr, #bt-apr-t, #bt-aj", 62.2, 0.25);
  entra("#pub", 62.5, { y: 16, d: 0.5 });
  entra("#aguarda", 62.8, { y: 8, d: 0.35 });
  cartIn("cb", 62.95);

  // ===== 11 · Final (66,2–69,1): você igual à capa =====
  cartOut("cb", 66.2);
  sai("#peca7, #selo-rev, #check, #pub, #aguarda, #ind-3", 66.2);
  voce(1, 66.4, 0.5);
  entra("#voce-rot", 66.8, { y: 0, d: 0.25, ease: "power1.inOut" });
  cartIn("cf", 66.75);
  // saída para a assinatura
  cartOut("cf", 69.1); sai("#voce, #voce-rot", 69.1);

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
#papel { position: absolute; left: 200px; top: 941px; width: 680px; height: 348px; border-radius: 28px; background: var(--cor-papel); }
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
    <title>Do pedido à aprovação · motion vertical 9:16 v02 · 2026-001-demo-agents-movix</title>
    <!-- GERADO por gerar.mjs (v02). GSAP 3.15.0 local (licença Standard "no charge"); a CDN não é usada -->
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
      <div id="cta" class="clip" data-start="69.8" data-duration="2.8" data-track-index="2"><span id="cta-texto" data-var-text="cta">Passo a passo completo no carrossel.</span></div>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      (function () {
        const tl = gsap.timeline({ paused: true });
        tl.fromTo("#cta-texto", { opacity: 0, y: 12, filter: "blur(4px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, ease: "power2.out", immediateRender: false }, 69.9);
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
