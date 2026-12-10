#!/usr/bin/env node
// Gera slide-01.html … slide-08.html do carrossel LinkedIn (1080×1350) — v05 (2026-12-09).
// v05 = ciclo de correção 1 do CD sobre a v04 (revisão impeccable-finish-reviewer): L5 com as duas saídas
// do revisor (passou / impasse) e selo "Revisado"; L7 com C6 literal e bloco único; L4 com os 4 rótulos
// de fase ancorados ao lado do nó. Demais lâminas iguais à v04.
// Rodada v04: crítica Impeccable de 2026-12-09 (C1–C7 + detector), art-direction.md §15 e §16, copy.md v04.
// Versão final. Versões anteriores removidas do repositório a pedido do usuário (2026-12-10); recuperáveis pelo histórico do git.
// Uso: node montar.mjs   (a partir de qualquer pasta)
// - Texto: literal de criacao/copy.md v04 (Peça 1). Não reescrever aqui.
// - Componentes: criacao/componentes.mjs (geradores) + criacao/componentes.css (classes), importados
//   sem cópia: bloco de agente, Você, rótulo, peça, balão, check de aprovação, linhas, glifos (traço 4 px renderizado).
// - L3 e L5 seguem os comps aprovados (criacao/comps-carrossel-v04/).
// - Fundo liso em todas as lâminas (sem brilho radial).
// - Os HTML gerados são autocontidos (estilos.css → componentes.css → tokens.css → fontes do projeto; logo local).

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../../../../criacao/componentes.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const GLIFOS = join(AQUI, "../../../recursos/glifos");
const LOGO = "../../../recursos/logotipos/logo-preto.png";
const ICONE = "../../../recursos/logotipos/icon-preto.png";
const W = 1080, H = 1350, X = 540;

// ---------------------------------------------------------------- utilidades
const f = (n) => Math.round(n * 10) / 10;
const rad = (d) => (d * Math.PI) / 180;
const grau = (r) => (r * 180) / Math.PI;
/** Ponto no círculo: ângulo em graus, 0° no topo, sentido horário. */
const pt = (cx, cy, r, a) => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))];

/** Glifo lido de producao/recursos/glifos/ (os que não estão em componentes.mjs), no mesmo
 *  formato de C.glifo: traço de 4 px renderizado (vector-effect via .glifo em componentes.css). */
function glifoArquivo(nome, tam, cor = "currentColor") {
  const s = readFileSync(join(GLIFOS, `${nome}.svg`), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const miolo = s.slice(s.indexOf(">") + 1, s.lastIndexOf("</svg>")).replace(/\s*\n\s*/g, "").trim();
  return `<svg class="glifo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${tam}" height="${tam}" fill="none" stroke="${cor}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="color:${cor}" aria-hidden="true">${miolo}</svg>`;
}

const svg = (conteudo) => `<svg class="linhas" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${conteudo}</svg>`;
const p = (d, cls) => `<path d="${d}" class="${cls}"/>`;
/** Ponta de seta (a mesma dos comps): chevron aberto de 16 px, ponta exatamente em (x, y). */
const seta = (x, y, ang, cls) => `<path d="M-9 -8 0 0 -9 8" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})" class="${cls}"/>`;
/** Chevron de direção no meio de um arco do anel (12 px de altura). */
const chevron = (x, y, ang, cls) => `<path d="M-3 -6 3 0 -3 6" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})" class="${cls}"/>`;

function arcoD(cx, cy, r, a0, a1) {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}
/** Anel de 5 posições (0° = você; 72°…288° = fases 1–4). folgas[i] = px livres em volta da posição i.
 *  cls[i] = classe do trecho da posição i até a i+1. Traço 4 px (componentes.css). */
function anel({ cx, cy, r, folgas, cls }) {
  let out = "";
  for (let i = 0; i < 5; i++) {
    const a0 = 72 * i + grau(folgas[i] / r);
    const a1 = 72 * (i + 1) - grau(folgas[(i + 1) % 5] / r);
    const meio = (a0 + a1) / 2;
    out += p(arcoD(cx, cy, r, a0, a1), cls[i]);
    const [x, y] = pt(cx, cy, r, meio);
    out += chevron(x, y, meio, cls[i]);
  }
  return out;
}
const no = (x, y, txt, cls = "") => `<div class="no ${cls}" style="left:${f(x)}px;top:${f(y)}px">${txt}</div>`;
const nosFase = (cx, cy, r, cls = "") => [72, 144, 216, 288].map((a, i) => no(...pt(cx, cy, r, a), String(i + 1), cls)).join("");

/** Pílula bloqueada "Publicar" (componente .botao.bloqueado, §15.3, 4:5 = 300×80, cadeado 36, texto 34). */
const pilula = (cx, y) =>
  `<div class="botao bloqueado" style="left:${cx - 150}px;top:${y}px;width:300px;height:80px">${C.glifo("cadeado", 36, "currentColor")}<span>Publicar</span></div>`;

const logo = () => `<img class="logo" src="${LOGO}" alt="Movix Track" style="left:96px;top:${f(1254 - 320 / 5.791)}px;width:320px">`;
const icone = () => `<img class="logo" src="${ICONE}" alt="Movix Track" style="left:96px;top:1210px;width:44px">`;

const cabeca = (titulo, apoio = "", { capa = false, cls = "" } = {}) =>
  `<header class="cabeca"><h1 class="${capa ? "t-capa" : "t-titulo"}${cls ? " " + cls : ""}">${titulo}</h1>${apoio ? `<p class="t-corpo">${apoio}</p>` : ""}</header>`;
/** Texto centrado num x (sem quebra). */
const centrado = (cx, y, html, cls) => `<div class="abs ${cls}" style="left:${cx}px;top:${y}px;transform:translateX(-50%)">${html}</div>`;

function pagina(n, nome, corpo) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<!-- GERADO por montar.mjs (v05) — não edite à mão: edite montar.mjs e rode "node montar.mjs". -->
<title>Carrossel LinkedIn v05 · lâmina ${n} · ${nome}</title>
<link rel="stylesheet" href="estilos.css">
</head>
<body>
<main class="lamina">
${corpo}
</main>
</body>
</html>
`;
}

const lam = {};
const VOCE = 96;      // --c4-voce-p: a pessoa no mesmo tamanho em todas as lâminas
const DIRETOR = 136;  // --c4-bloco-g: diretor como centro (L1, L2, L4); na L3 (lista) é M 112, como no comp
const BLOCO = 80;     // --c4-bloco-p: especialistas (L2, L3, L5)

// ================================================================ 1 · Capa (C7)
{
  // Anel r 230 com o diretor no centro; nós numerados 1–4 discretos (mono 28, #BFCBE2, sem preenchimento).
  // Balão afastado ≥ 40 px do traço do anel (medido ao traço, inclusive a cauda).
  // Título em 96 px (classe .capa-96): a 104 px "Quem decide é você." mede ≈ 923 px e não cabe na medida de 888,
  // o título vai a 4 linhas (mesmo desvio aceito na v01–v03).
  const cx = X, cy = 930, r = 230;
  const fol = [72, 38, 38, 38, 38];
  const [px, py] = pt(cx, cy, r, 0);
  const b = { x: 680, y: 572, w: 200, h: 112 };
  const cauda = [[b.x + 6, 630], [b.x + 44, b.y + b.h - 2], [620, 668]];   // canto inferior esquerdo → ponta perto da cabeça
  lam[1] = [
    svg(anel({ cx, cy, r, folgas: fol, cls: ["l-voce", "l-inativa", "l-inativa", "l-inativa", "l-voce"] })),
    nosFase(cx, cy, r, "inativo"),
    C.bloco({ cx, cy, lado: DIRETOR, g: "diretor", diretor: true }),
    C.voce({ cx: px, y: py - VOCE / 2, lado: VOCE }),
    `<svg class="cauda" style="left:0;top:0" width="${W}" height="${H}" aria-hidden="true"><path d="M${cauda[0].join(" ")}L${cauda[2].join(" ")}L${cauda[1].join(" ")}Z" fill="var(--cor-papel)"/></svg>`,
    `<div class="balao mini-capa" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-radius:20px"><div class="ln" style="width:100%"></div><div class="ln" style="width:62%"></div></div>`,
    cabeca(`Uma equipe de agentes de IA.<br>Quem decide é <span class="cor-voce">você</span>.`,
      "Como funciona o estúdio criativo da Movix,<br>sem jargão, e onde você entra.", { capa: true, cls: "capa-96" }),
    logo(),
    `<div class="deslize" style="right:96px;top:1206px;height:40px">Deslize${glifoArquivo("chevron", 32)}</div>`,
  ].join("\n");
}

// ================================================================ 2 · A ideia (C3, C4)
{
  // Eixo x 540: Você → (teal) → Diretor (L 136, centro 540, 772). Quatro grupos nomeados, simétricos em
  // torno do eixo e do centro do diretor: Estratégia (acima, esq.), Criação (acima, dir.), Produção (abaixo,
  // esq.), Qualidade (abaixo, dir.). Ligação em "H": do diretor sai uma linha para cada lado até a coluna do
  // grupo (x 250 / 830) e sobe/desce até a fila de blocos. Nome do grupo para fora (acima nos grupos de cima,
  // abaixo nos de baixo), para nenhuma linha passar por texto. Sem nomes individuais (ficam na L3).
  const cyD = 772, xL = 250, xR = 1080 - 250;
  const filaCima = 560, filaBaixo = 984;            // centros das filas de blocos (simétricos a 212 px do diretor)
  const fila = (xc, yc, glifos, tracejado = []) => {
    const n = glifos.length, passo = BLOCO + 16, x0 = xc - ((n - 1) * passo) / 2;
    return glifos.map((g, i) => C.bloco({ cx: x0 + i * passo, cy: yc, lado: BLOCO, g, tracejado: tracejado.includes(g) })).join("");
  };
  const gCima = (xc, nome) => `<h2 class="abs t-grupo" style="left:${xc}px;top:${filaCima - BLOCO / 2 - 16 - 55}px;transform:translateX(-50%)">${nome}</h2>`;
  const gBaixo = (xc, nome) => `<h2 class="abs t-grupo" style="left:${xc}px;top:${filaBaixo + BLOCO / 2 + 16}px;transform:translateX(-50%)">${nome}</h2>`;
  const topoD = cyD - DIRETOR / 2;
  // Chave (como na L3): barra de 4 px a 12 px da fila, do centro do 1º ao centro do último bloco;
  // a linha do diretor chega no meio dela. Grupo de um bloco só (Qualidade) não precisa.
  const chave = (xc, y, n) => { const m = ((n - 1) * (BLOCO + 16)) / 2; return p(`M${xc - m} ${y}H${xc + m}`, "l-ativa"); };
  lam[2] = [
    svg(
      p(`M${X} 628V${topoD - 8}`, "l-voce") + seta(X, topoD - 8, 90, "l-voce") +
      p(`M${X - DIRETOR / 2 - 8} ${cyD}H${xL}`, "l-ativa") + p(`M${X + DIRETOR / 2 + 8} ${cyD}H${xR}`, "l-ativa") +
      p(`M${xL} ${filaCima + BLOCO / 2 + 12}V${filaBaixo - BLOCO / 2 - 12}`, "l-ativa") +
      p(`M${xR} ${filaCima + BLOCO / 2 + 12}V${filaBaixo - BLOCO / 2 - 12}`, "l-ativa") +
      chave(xL, filaCima + BLOCO / 2 + 12, 2) + chave(xR, filaCima + BLOCO / 2 + 12, 2) +
      chave(xL, filaBaixo - BLOCO / 2 - 12, 3)
    ),
    C.voce({ cx: X, y: 436, lado: VOCE, rotulo: true, tamRotulo: 40, gap: 16 }),
    C.bloco({ cx: X, cy: cyD, lado: DIRETOR, g: "diretor", diretor: true }),
    C.rotuloH({ cx: X, y: cyD + DIRETOR / 2 + 16, r: "Diretor", cat: " · agente de IA", tam: 38, tamS: 30 }),
    fila(xL, filaCima, ["pesquisador", "estrategista"]), gCima(xL, "Estratégia"),
    fila(xR, filaCima, ["redator", "diretor-arte"]), gCima(xR, "Criação"),
    fila(xL, filaBaixo, ["designer", "motion", "artista-3d"], ["artista-3d"]), gBaixo(xL, "Produção"),
    fila(xR, filaBaixo, ["revisor"]), gBaixo(xR, "Qualidade"),
    C.rotuloH({ cx: X, y: filaBaixo + BLOCO / 2 + 16 + 55 + 38, r: "Especialistas", cat: " · agentes de IA", tam: 38, tamS: 30 }),
    cabeca("Funciona como uma agência.", "Cada especialista é um agente de IA. Você fala só com o diretor. A única pessoa é você."),
    icone(),
  ].join("\n");
}

// ================================================================ 3 · A equipe (C1, C4, detector: hierarquia) — comp L3
{
  // Degraus 72 / 48 / 38 / 30 (título / grupo / nome / função). Geometria do comp aprovado.
  const item = (g, nome, funcao, opt = {}) => `<div style="display:flex;gap:16px;align-items:flex-start">
<div style="position:relative;width:${BLOCO}px;height:${BLOCO}px;flex:none">${C.bloco({ cx: BLOCO / 2, cy: BLOCO / 2, lado: BLOCO, g, tracejado: !!opt.tracejado })}</div>
<div style="display:flex;flex-direction:column;gap:2px;padding-top:4px;min-width:0"><span class="t-nome">${nome}</span><span class="t-funcao">${funcao}</span></div></div>`;
  const grupo = (nome, itens) => `<section style="display:flex;flex-direction:column;gap:14px"><h2 class="t-grupo" style="margin-bottom:-4px">${nome}</h2>${itens.join("")}</section>`;
  const coluna = (x, grupos) => `<div class="abs" style="left:${x}px;top:525px;width:428px;display:flex;flex-direction:column;gap:32px">${grupos.join("")}</div>`;
  lam[3] = [
    cabeca("Quem faz o quê.", "O diretor escolhe quem participa de cada pedido. Nem todo pedido usa a equipe toda."),
    `<div class="abs" style="left:96px;top:345px;display:flex;gap:24px;align-items:center;width:888px">
<div style="position:relative;width:112px;height:112px;flex:none">${C.bloco({ cx: 56, cy: 56, lado: 112, g: "diretor", diretor: true })}</div>
<div style="display:flex;flex-direction:column;gap:2px"><span class="t-nome">Diretor<span class="cat"> · agente de IA</span></span><span class="t-funcao">seu único contato; distribui o trabalho</span></div></div>`,
    svg(p("M152 473V497", "l-ativa") + p("M96 497H984", "l-ativa")),
    coluna(96, [
      grupo("Estratégia", [item("pesquisador", "Pesquisador", "levanta os fatos"), item("estrategista", "Estrategista", "define mensagem, público e canal")]),
      grupo("Criação", [item("redator", "Redator", "escreve títulos, legendas e roteiros"), item("diretor-arte", "Diretor de arte", "define como a peça vai parecer")]),
    ]),
    coluna(556, [
      grupo("Produção", [item("designer", "Designer", "monta posts e carrosséis"), item("motion", "Diretor de vídeo", "faz vídeos e animações"),
        item("artista-3d", "Artista 3D", "cria cenas em 3D, quando a peça pede", { tracejado: true })]),
      grupo("Qualidade", [item("revisor", "Revisor", "confere tudo e dá nota")]),
    ]),
    icone(),
  ].join("\n");
}

// ================================================================ 4 · O caminho (C1, C4)
{
  // Anel r 230. Você no topo (rótulo abaixo, dentro do anel); diretor L 136 logo abaixo, rótulo abaixo.
  // O rótulo do diretor usa a forma nome + sub do componente ("Diretor" / "agente de IA"): em uma linha
  // (≈ 445 px) ele não cabe dentro do anel (diâmetro interno 456 px) com o respiro mínimo de 32 px.
  // Sem os raios tracejados da v03 (cruzariam o rótulo do diretor e eram linhas de 2 px fora do sistema).
  // Sem "pede"/"aprova" (não estão na copy v04; colidiam com os rótulos das fases 1 e 4, e os arcos teal
  // e as funções "o pedido, com você" / "e entregar para você aprovar" já dizem isso).
  const cx = X, cy = 750, r = 230;   // conjunto centrado no espaço entre o apoio (y 307) e o fim da zona (1184)
  const fol = [72, 38, 38, 38, 38];
  const P = [72, 144, 216, 288].map((a) => pt(cx, cy, r, a));
  const [px, py] = pt(cx, cy, r, 0);
  const fase = ([x, y], nome, funcao, lado) => lado === "esq"
    ? `<div class="fase" style="left:${f(x + 44)}px;top:${f(y - 23)}px;width:${f(984 - x - 44)}px"><span class="t-nome">${nome}</span><span class="t-funcao">${funcao}</span></div>`
    : `<div class="fase dir" style="right:${f(W - (x - 44))}px;top:${f(y - 23)}px;width:${f(x - 44 - 96)}px"><span class="t-nome">${nome}</span><span class="t-funcao">${funcao}</span></div>`;
  const DIR4 = 112, cyD = cy - r + 48 + 16 + 48 + 32 + DIR4 / 2;   // M 112: aqui o assunto são as fases; topo 32 px abaixo do rótulo "Você"
  lam[4] = [
    svg(anel({ cx, cy, r, folgas: fol, cls: ["l-voce", "l-ativa", "l-ativa", "l-ativa", "l-voce"] })),
    nosFase(cx, cy, r),
    C.voce({ cx: px, y: py - VOCE / 2, lado: VOCE, rotulo: true, tamRotulo: 40, gap: 16 }),
    C.bloco({ cx, cy: cyD, lado: DIR4, g: "diretor", diretor: true }),
    C.rotuloH({ cx, y: cyD + DIR4 / 2 + 16, r: "Diretor", s: "agente de IA", tam: 38, tamS: 30 }),
    // v05: os 4 rótulos ancorados do mesmo jeito — ao lado do nó, para fora, a 20 px dele, com o nome
    // centrado na altura do número (topo do rótulo = centro do nó − 23).
    fase(P[0], "Entender", "o pedido, com você", "esq"),
    fase(P[1], "Planejar", "fatos, mensagem e público", "esq"),
    fase(P[2], "Criar", "texto, visual e produção", "dir"),
    fase(P[3], "Revisar", "e entregar para você aprovar", "dir"),
    cabeca("O caminho, em quatro fases.", "Você participa no começo, no fim e num impasse. Texto e visual nascem ao mesmo tempo."),
    icone(),
  ].join("\n");
}

// ================================================================ 5 · A revisão (C2 + ciclo 1 do CD)
{
  // v05. Eixo 540: peça → Revisor (laço tracejado com os blocos da Criação = "quem fez") → duas saídas
  // que nascem do MESMO ponto S, logo abaixo do rótulo do Revisor:
  //   esquerda (teal sólida): "Passou: 85 ou mais, sem erro grave" → a peça com o selo azul "Revisado" → Você;
  //   direita (teal tracejada 4 12): "Não passou em 2 rodadas? Você decide." → Você.
  // Seguindo "Você decide" para trás chega-se ao Revisor, nunca à Criação. O rótulo "Não passou: quem fez
  // corrige (até 2 rodadas)" subiu para cima do laço (x 600–984). Os dois rótulos das saídas ficam
  // espelhados em torno do eixo, em 3 linhas. Texto do ramo direito = nota da copy reorganizada (registrado).
  const yPeca = 476, cyR = 712, R = 112;              // conjunto 24 px acima da v04 para caber o par de saídas
  const S = cyR + R / 2 + 16 + 82 + 32;               // 32 px abaixo do rótulo do Revisor (2 linhas = 82)
  const xE = 220, xD = 860;                           // colunas das duas saídas (simétricas a 320 px do eixo)
  const yPecaOk = 1008, yVoce = 1040, yChega = 1068;  // peça revisada; Você; altura de chegada (cabeça)
  lam[5] = [
    cabeca("Nenhuma peça chega a você sem revisão.", "O revisor confere e dá nota. Abaixo de 85 em 100, volta para quem fez. Não passou em duas rodadas? A&nbsp;decisão volta para você."),
    C.peca({ cx: X, y: yPeca, w: 96 }),
    svg(
      p(`M${X} ${yPeca + 120 + 12}V${cyR - R / 2 - 12}`, "l-ativa") + seta(X, cyR - R / 2 - 8, 90, "l-ativa") +
      p(`M612 ${cyR - 16}H728`, "l-ativa l-tracejada") + seta(732, cyR - 16, 0, "l-ativa") +
      p(`M728 ${cyR + 16}H616`, "l-ativa l-tracejada") + seta(612, cyR + 16, 180, "l-ativa") +
      // saída aprovada: S → esquerda → desce até a peça revisada → da peça até Você
      p(`M${X} ${S}H${xE}V${yPecaOk - 12}`, "l-voce") + seta(xE, yPecaOk - 8, 90, "l-voce") +
      p(`M${xE + 48 + 12} ${yChega}H${X - 48 - 8 - 4}`, "l-voce") + seta(X - 48 + 4 - 8, yChega, 0, "l-voce") +
      // impasse: mesmo ponto S → direita → desce → Você (tracejada)
      p(`M${X} ${S}H${xD}V${yChega}H${X + 48 + 12}`, "l-voce l-tracejada") + seta(X + 48 - 4 + 8, yChega, 180, "l-voce")
    ),
    C.bloco({ cx: X, cy: cyR, lado: R, g: "revisor" }),
    C.rotuloH({ cx: X, y: cyR + R / 2 + 16, r: "Revisor", s: "confere e dá nota", tam: 38, tamS: 30 }),
    C.bloco({ cx: 792, cy: cyR, lado: BLOCO, g: "redator" }),
    C.bloco({ cx: 888, cy: cyR, lado: BLOCO, g: "diretor-arte" }),
    // rótulo do laço, acima dos blocos da Criação (base 16 px acima deles)
    `<div class="rotulo" style="left:840px;top:${cyR - BLOCO / 2 - 16 - 118}px"><span class="r">Não passou:</span><span class="s">quem fez corrige</span><span class="s" style="margin-top:0">(até 2 rodadas)</span></div>`,
    `<div class="abs" style="right:${W - 516}px;top:${S + 16}px;text-align:right"><div class="t-nota forte">Passou:</div><div class="t-nota forte">85 ou mais,</div><div class="t-nota">sem erro grave</div></div>`,
    `<div class="abs" style="left:564px;top:${S + 16}px"><div class="t-nota forte">Não passou em</div><div class="t-nota forte">2 rodadas?</div><div class="t-nota voce">Você decide.</div></div>`,
    C.peca({ cx: xE, y: yPecaOk, w: 96 }),
    C.seloRevisado({ x: xE + 48 - 36, y: yPecaOk + 120 - 24, h: 48, tam: 30 }),
    C.voce({ cx: X, y: yVoce, lado: VOCE, rotulo: true, tamRotulo: 40, gap: 16 }),
    icone(),
  ].join("\n");
}

// ================================================================ 6 · Sua parte (C1)
{
  // Linha do tempo teal no x 150 (nós 48 com número), passos em Display 44 no x 216. Balão do componente
  // (768 de largura, texto 34, selo mono 28 dentro) sob o passo 1, cauda para o passo. Passo 5 separado:
  // nó aberto tracejado (4 12) e a pílula bloqueada "Publicar" (o mesmo componente da L8) logo abaixo.
  const x = 150, tx = 216, LH = 52;            // 44 × 1.18
  const TOPO = [270, 684, 828, 920, 1012];     // topo de cada passo (passo 2 tem 2 linhas)
  const Y = TOPO.map((t) => t + LH / 2);       // centro dos nós = centro da 1ª linha
  const passo = (i, html) => `<p class="abs t-passo" style="left:${tx}px;top:${TOPO[i]}px;width:${984 - tx}px">${html}</p>`;
  const no5 = `<circle cx="${x}" cy="${Y[4]}" r="22" fill="var(--cor-fundo)" stroke="var(--cor-voce)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>`;
  lam[6] = [
    svg(p(`M${x} ${Y[0]}V${Y[3]}`, "l-voce") + p(`M${x} ${Y[3] + 24 + 12}V${Y[4] - 24 - 12}`, "l-voce l-tracejada") + no5),
    no(x, Y[0], "1", "voce"), no(x, Y[1], "2", "voce"), no(x, Y[2], "3", "voce"), no(x, Y[3], "4", "voce"),
    `<div class="no" style="left:${x}px;top:${Y[4]}px;background:none;border-color:transparent;color:var(--cor-voce)">5</div>`,
    passo(0, "Peça com suas palavras."),
    C.balao({ cx: tx + 384, y: TOPO[0] + LH + 24 + 22, w: 768, tam: 34, raio: 20, pad: [28, 36, 24, 36],
      texto: "Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta." }),
    passo(1, "Responda às perguntas:<br>no máximo 3 por vez."),
    passo(2, "Receba as peças já revisadas."),
    passo(3, "Aprove ou peça ajustes."),
    passo(4, "Publicar é um pedido à parte."),
    pilula(tx + 150, TOPO[4] + LH + 24),
    cabeca("Sua parte, passo a passo."),
    icone(),
  ].join("\n");
}

// ================================================================ 7 · Regras da casa (C6 + ciclo 1 do CD)
{
  // v05. C6 literal: caixa de ilustração 180×180 em x 96 (na grade), topo da caixa = topo do texto da regra
  // nas duas regras; objeto = 0,55 da caixa (~99 px de altura) centrado nela: Você 99; peça 80×100.
  // Texto das regras em 52/1.2 no x 96 + 180 + 40. As duas regras formam um bloco só: 64 px entre elas,
  // com o divisor de 4 px #4C67A3 no meio; o bloco fica no centro óptico da zona y 230–1200.
  const CX = 180, cx = 96 + CX / 2, tx = 96 + CX + 40, OBJ = 99;
  // Altura de cada regra = a maior entre a caixa (180) e o texto: a regra 1 vai a 3 linhas a 52 px na medida
  // de 668 px (3 × 62,4 ≈ 188, medido no navegador); a regra 2 fica em 2 linhas (125) e a caixa manda.
  const H1 = 188, H2 = CX, BLOCO_H = H1 + 64 + H2;    // 432
  const R1 = Math.round((230 + 1200) / 2 - 24 - BLOCO_H / 2), R2 = R1 + H1 + 64;   // centro óptico: 24 px acima do geométrico
  const yDiv = R1 + H1 + 30;                           // divisor no meio dos 64 px (30 + 4 + 30)
  // Área de imagem da peça de 80 px (fórmulas de C.peca: k 0,25 → padding 6, título 7, gaps 4, linhas 6+3+6).
  const k = 80 / 320, pad = Math.round(24 * k), gap = Math.round(16 * k), tb = Math.round(28 * k);
  const IW = 80 - 2 * pad, IH = 100 - 2 * pad - tb - 2 * gap - (6 + Math.round(10 * k) + 6);
  const pecaPendente = C.peca({ cx, y: R2 + (CX - 100) / 2, w: 80 }).replace(/<div class="img" style="border-radius:(\d+)px"><\/div>/,
    (_, r) => `<svg style="flex:none;display:block;overflow:visible" width="${IW}" height="${IH}" viewBox="0 0 ${IW} ${IH}" aria-hidden="true"><rect x="2" y="2" width="${IW - 4}" height="${IH - 4}" rx="${r}" fill="none" stroke="var(--cor-inativo)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/></svg>`);
  lam[7] = [
    svg(p(`M96 ${yDiv + 2}H984`, "l-inativa")),
    C.voce({ cx, y: R1 + (CX - OBJ) / 2, lado: OBJ }),
    `<p class="abs t-regra" style="left:${tx}px;top:${R1}px;width:${984 - tx}px">Nada é publicado ou agendado sem a sua autorização.</p>`,
    pecaPendente,
    `<p class="abs t-regra" style="left:${tx}px;top:${R2}px;width:${984 - tx}px">Não inventar. O que falta fica marcado como pendente.</p>`,
    cabeca("Regras da casa."),
    icone(),
  ].join("\n");
}

// ================================================================ 8 · Fechamento (C5)
{
  // O circuito fechado: anel r 240 com Você no topo; a peça M 128×160 logo abaixo da pessoa com UM check
  // teal no centro (anel de 6 px na cor do fundo); nenhum selo na pessoa; pílula bloqueada 300×80
  // centrada 24 px abaixo da peça e a linha "aguardando você" logo abaixo. O diretor sai do centro do
  // anel, que agora é ocupado pela peça que voltou para você.
  const cx = X, cy = 510, r = 240;
  const fol = [72, 38, 38, 38, 38];
  const [px, py] = pt(cx, cy, r, 0);
  const yPeca = py + VOCE / 2 + 16, hPeca = 160;
  const yPil = yPeca + hPeca + 24;
  lam[8] = [
    svg(anel({ cx, cy, r, folgas: fol, cls: ["l-voce", "l-ativa", "l-ativa", "l-ativa", "l-voce"] })),
    nosFase(cx, cy, r),
    C.voce({ cx: px, y: py - VOCE / 2, lado: VOCE }),
    C.peca({ cx, y: yPeca, w: 128 }),
    C.checkAprovado({ cx, cy: yPeca + hPeca / 2, tam: 48 }),
    pilula(cx, yPil),
    `<div class="aguardando" style="left:${cx}px;top:${yPil + 80 + 12}px">aguardando você</div>`,
    `<div class="abs" style="left:96px;top:800px;width:888px">` +
      `<h1 class="t-capa">A palavra final é <span class="cor-voce">sua</span>.</h1>` +
      `<p class="t-corpo" style="margin-top:32px">Você fala com um diretor. Uma equipe de especialistas faz o trabalho.</p>` +
    `</div>`,
    logo(),
  ].join("\n");
}

const nomes = { 1: "Capa", 2: "A ideia", 3: "A equipe", 4: "O caminho", 5: "A revisão", 6: "Sua parte", 7: "Regras da casa", 8: "Fechamento" };
for (let n = 1; n <= 8; n++) writeFileSync(join(AQUI, `slide-${String(n).padStart(2, "0")}.html`), pagina(n, nomes[n], lam[n]));
console.log("8 lâminas v05 geradas em", AQUI);
