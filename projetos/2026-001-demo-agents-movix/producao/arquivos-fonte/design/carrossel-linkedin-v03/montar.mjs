#!/usr/bin/env node
// Gera slide-01.html … slide-08.html do carrossel LinkedIn (1080×1350) — v03 (rodada v03 do usuário:
// L5 diagrama novo, L6 pedido realista com selo no balão, L8 sem CTA; art-direction.md §14; copy.md v03).
// Lâminas 1–4 e 7: iguais à v02. A v01 fica intacta em ../carrossel-linkedin/ e a v02 em ../carrossel-linkedin-v02/.
// Uso: node montar.mjs   (a partir de qualquer pasta)
// - Texto: literal de criacao/copy.md (Peça 1). Não reescrever aqui.
// - Geometria, cores e componentes: criacao/art-direction.md §3, §6 e §7.
// - Glifos: lidos de producao/recursos/glifos/*.svg e embutidos inline (currentColor),
//   porque <use>/fetch entre arquivos não funcionam em file:// no Chromium.
// - Os HTML gerados são autocontidos (só estilos.css → tokens.css → fontes do projeto; logo local).

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const GLIFOS = join(AQUI, "../../../recursos/glifos");
const LOGO = "../../../recursos/logotipos/logo-preto.png";
const ICONE = "../../../recursos/logotipos/icon-preto.png";

// ---------------------------------------------------------------- utilidades
const f = (n) => Math.round(n * 10) / 10;
const rad = (d) => (d * Math.PI) / 180;
const grau = (r) => (r * 180) / Math.PI;
/** Ponto no círculo: ângulo em graus, 0° no topo, sentido horário. */
const pt = (cx, cy, r, a) => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))];

function glifo(nome, tam, estilo = "") {
  let s = readFileSync(join(GLIFOS, `${nome}.svg`), "utf8");
  s = s.replace(/<!--[\s\S]*?-->/g, "").replace(/\s*\n\s*/g, " ").trim();
  s = s.replace(/ role="img" aria-label="[^"]*"/, "");
  s = s.replace('width="48" height="48"', `width="${tam}" height="${tam}" class="glifo" aria-hidden="true"${estilo ? ` style="${estilo}"` : ""}`);
  return s;
}

const traco = (d, cor, { w = 4, dash = "", cap = "round", extra = "" } = {}) =>
  `<path d="${d}" fill="none" style="stroke:var(${cor})" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}${extra}/>`;

function arcoD(cx, cy, r, a0, a1) {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}

/** Chevron de 12 px de altura apontando na direção `rot` (graus; 0 = para a direita). */
const chevron = (x, y, rot, cor) =>
  `<path d="M-3 -6 3 0 -3 6" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" fill="none" style="stroke:var(${cor})" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;

const svg = (conteudo) => `<svg class="linhas" viewBox="0 0 1080 1350" aria-hidden="true">${conteudo}</svg>`;

/**
 * Anel com 5 posições (0° = você; 72°, 144°, 216°, 288° = fases 1–4).
 * folgas[i]: px livres em volta do nó i (o anel é interrompido ali).
 * cores[i]: token do trecho do nó i para o nó i+1. duplo: índices de trechos desenhados como duas linhas paralelas.
 */
function anel({ cx, cy, r, folgas, cores, w = 4, setas = true, duplo = [] }) {
  let out = "";
  for (let i = 0; i < 5; i++) {
    const a0 = 72 * i + grau(folgas[i] / r);
    const a1 = 72 * (i + 1) - grau(folgas[(i + 1) % 5] / r);
    const meio = (a0 + a1) / 2;
    if (duplo.includes(i)) {
      for (const dr of [-7, 7]) {
        const rr = r + dr;
        const b0 = 72 * i + grau(folgas[i] / rr);
        const b1 = 72 * (i + 1) - grau(folgas[(i + 1) % 5] / rr);
        out += traco(arcoD(cx, cy, rr, b0, b1), cores[i], { w: 3 });
      }
      if (setas) { const [x, y] = pt(cx, cy, r + 7, meio); out += chevron(x, y, meio, cores[i]); }
    } else {
      out += traco(arcoD(cx, cy, r, a0, a1), cores[i], { w });
      if (setas) { const [x, y] = pt(cx, cy, r, meio); out += chevron(x, y, meio, cores[i]); }
    }
  }
  return out;
}

/** Raio tracejado do Diretor (bloco 120 + anel externo de 12 px) até 30 px antes de um nó de 44 px. */
function raio(cx, cy, r, a, { inicioExtra = 0 } = {}) {
  const s = Math.abs(Math.sin(rad(a))), c = Math.abs(Math.cos(rad(a)));
  const ini = 72 / Math.max(s, c) + 16 + inicioExtra;
  const fim = r - 22 - 30;
  const [x0, y0] = pt(cx, cy, ini, a);
  const [x1, y1] = pt(cx, cy, fim, a);
  return traco(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, "--cor-linha-inativa", { w: 2, dash: "2 10" });
}

// ---------------------------------------------------------------- componentes
/** corteY: y absoluto a partir do qual o brilho some (respiro do logo: nenhum brilho na área livre). */
const brilho = (x, y, raioPx = 420, corteY = null) => {
  let mask = "";
  if (corteY) {
    const fim = ((corteY - (y - raioPx)) / (raioPx * 2)) * 100;
    const ini = fim - 12;
    mask = `;-webkit-mask-image:linear-gradient(to bottom,#000 ${f(ini)}%,transparent ${f(fim)}%);mask-image:linear-gradient(to bottom,#000 ${f(ini)}%,transparent ${f(fim)}%)`;
  }
  return `<div class="brilho" style="left:${x - raioPx}px;top:${y - raioPx}px;width:${raioPx * 2}px;height:${raioPx * 2}px${mask}"></div>`;
};

const diretor = (x, y) =>
  `<div class="bloco diretor" style="left:${x - 60}px;top:${y - 60}px">${glifo("diretor", 72)}</div>`;

const agente = (x, y, nome, { tam = 96, fraco = false, tracejado = false, vazio = false } = {}) => {
  const g = tam === 96 ? 56 : 36;
  return `<div class="bloco a${tam}${fraco ? " fraco" : ""}${tracejado ? " tracejado" : ""}" style="left:${x - tam / 2}px;top:${y - tam / 2}px">${vazio ? "" : glifo(nome, g)}</div>`;
};

const pessoa = (x, y, tam) =>
  `<div class="abs centro cor-voce" style="left:${x}px;top:${y}px">${glifo("voce", tam)}</div>`;

/** Selo de aprovado encostado no ombro direito da figura (centro x,y; tamanho da figura tam). */
const selo = (x, y, tam, s = 40) => {
  const sx = x + tam * 0.36 + s * 0.22, sy = y + tam * 0.2;
  return `<div class="abs centro cor-voce" style="left:${f(sx)}px;top:${f(sy)}px;padding:4px;border-radius:50%;background:var(--cor-fundo)">${glifo("aprovado", s)}</div>`;
};

const no = (x, y, txt = "", cls = "") => `<div class="no ${cls}" style="left:${f(x)}px;top:${f(y)}px">${txt}</div>`;

/** Rótulo (pilha nome + mono). alinhamento: "esq" | "dir" | "meio". Para "dir", x = borda direita. */
function rotulo(x, y, linhas, alinhamento = "esq", largura = null) {
  const pos = alinhamento === "dir" ? `right:${f(1080 - x)}px` : alinhamento === "meio" ? `left:${f(x)}px;transform:translateX(-50%)` : `left:${f(x)}px`;
  const w = largura ? `;width:${largura}px` : "";
  return `<div class="rot ${alinhamento === "dir" ? "dir" : alinhamento === "meio" ? "meio" : ""}" style="${pos};top:${f(y)}px${w}">${linhas.join("")}</div>`;
}
const R = (t, cls = "") => `<span class="t-rotulo ${cls}">${t}</span>`;
const D = (t, cls = "") => `<span class="t-desc ${cls}">${t}</span>`;
const M = (t, cls = "") => `<span class="t-mono ${cls}">${t}</span>`;

/** Balão de papel com cauda (pontos absolutos da cauda: base1, base2, ponta). */
function balao({ x, y, w, h = null, conteudo, cauda, cls = "" }) {
  const alt = h ? `;height:${h}px` : "";
  const [b1, b2, p] = cauda;
  return `<svg class="cauda" style="left:0;top:0" width="1080" height="1350" aria-hidden="true"><path d="M${b1[0]} ${b1[1]}L${p[0]} ${p[1]}L${b2[0]} ${b2[1]}Z" style="fill:var(--cor-papel)" stroke-linejoin="round"/></svg>` +
    `<div class="papel balao${cls ? " " + cls : ""}" style="left:${x}px;top:${y}px;width:${w}px${alt}">${conteudo}</div>`;
}
const linhasSimuladas = (larguras) => larguras.map((l) => `<div class="linha-sim" style="width:${l}%"></div>`).join("");

/** Cartão-peça 4:5 (Etapa 3 em diante). check: selo da revisão (teal escurecido sobre papel). */
function cartao(x, y, w, { check = false, carimbo = "" } = {}) {
  const h = Math.round(w * 1.25);
  const ck = check
    ? `<svg class="abs" style="right:-12px;top:-12px" width="34" height="34" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" style="fill:var(--cor-voce-sobre-papel);stroke:var(--cor-fundo)" stroke-width="4"/><path d="m15 24 6 6 12-12" fill="none" style="stroke:var(--cor-papel)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : "";
  const cb = carimbo ? `<div class="abs" style="left:50%;bottom:22%;transform:translateX(-50%)"><span class="carimbo" style="background:var(--cor-papel)">${carimbo}</span></div>` : "";
  return `<div class="papel cartao" style="left:${f(x)}px;top:${f(y)}px;width:${w}px;height:${h}px"><div class="barra"></div><div class="img"></div><div class="ls" style="width:90%"></div><div class="ls" style="width:64%"></div>${ck}${cb}</div>`;
}

const pilula = (x, y) => `<div class="pilula" style="left:${x}px;top:${y}px">Publicar</div>`;

const logo = () => `<img class="logo" src="${LOGO}" alt="Movix Track" style="left:96px;top:${f(1254 - 320 / 5.791)}px;width:320px">`;
const icone = () => `<img class="logo" src="${ICONE}" alt="Movix Track" style="left:96px;top:1210px;width:44px">`;

const cabeca = (titulo, apoio = "", { capa = false, tam = null } = {}) =>
  `<header class="cabeca"><h1 class="${capa ? "t-capa" : "t-titulo"}"${tam ? ` style="font-size:${tam}px"` : ""}>${titulo}</h1>${apoio ? `<p class="t-corpo">${apoio}</p>` : ""}</header>`;

function pagina(n, nome, corpo) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<!-- GERADO por montar.mjs — não edite à mão: edite montar.mjs e rode "node montar.mjs". -->
<title>Carrossel LinkedIn · lâmina ${n} · ${nome}</title>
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
const TAM_CAPA = Number(process.env.TAM_CAPA || 96); // 104 não cabe em 3 linhas com a copy aprovada (10 palavras)

// ================================================================ 1 · Capa
{
  const cx = 540, cy = 930, r = 230;
  const fol = [46, 34, 34, 34, 34];
  const nos = [72, 144, 216, 288].map((a) => no(...pt(cx, cy, r, a), "", "inativo")).join("");
  const [px, py] = pt(cx, cy, r, 0);
  lam[1] = [
    brilho(cx, cy, 420, 1254 - 320 / 5.791 - 28 - 6),
    svg(anel({ cx, cy, r, folgas: fol, cores: ["--cor-voce", "--cor-linha-inativa", "--cor-linha-inativa", "--cor-linha-inativa", "--cor-voce"] })),
    nos,
    diretor(cx, cy),
    pessoa(px, py, 68),
    balao({ x: 712, y: 584, w: 200, h: 128, conteudo: linhasSimuladas([100, 62]),
      cauda: [[730, 706], [768, 706], [694, 734]] }),
    cabeca(`Uma equipe de agentes de IA.<br>Quem decide é <span class="cor-voce">você</span>.`,
      "Como funciona o estúdio criativo da Movix, sem jargão, e onde você entra.", { capa: true, tam: TAM_CAPA }),
    logo(),
    `<div class="abs" style="right:96px;top:1206px;height:40px;display:flex;align-items:center;gap:6px;color:var(--cor-texto-3)">${M("Deslize")}${glifo("chevron", 32)}</div>`,
  ].join("\n");
}

// ================================================================ 2 · A ideia
{
  const y = 820, dx = 540;
  const fan = [];
  const n = 8, phi0 = -64, phi1 = 32;
  const nomes = ["pesquisador", "estrategista", "redator", "diretor-arte", "designer", "motion", "artista-3d", "revisor"];
  let raios = "";
  for (let k = 0; k < n; k++) {
    const phi = phi0 + ((phi1 - phi0) * k) / (n - 1);
    const a = 90 + phi; // converte para o ângulo do pt() (0 = topo)
    const [bx, by] = pt(dx, y, 330, a);
    fan.push(agente(bx, by, nomes[k], { tam: 64, fraco: true }));
    const s = Math.abs(Math.sin(rad(a))), c = Math.abs(Math.cos(rad(a)));
    const ini = 72 / Math.max(s, c) + 16;
    const fim = 330 - 32 / Math.max(s, c) - 12;
    const [x0, y0] = pt(dx, y, ini, a), [x1, y1] = pt(dx, y, fim, a);
    raios += traco(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, "--cor-linha-inativa", { w: 2, dash: "2 10" });
  }
  const linhaVoce = traco(`M226 ${y}L452 ${y}`, "--cor-voce") + chevron(339, y, 0, "--cor-voce");
  lam[2] = [
    brilho(dx, y),
    svg(linhaVoce + raios),
    pessoa(180, y, 88),
    rotulo(180, y + 56, [R("Você", "cor-voce"), M("Pessoa")], "meio"),
    balao({ x: 230, y: y - 186, w: 200, h: 130, conteudo: linhasSimuladas([100, 62]),
      cauda: [[246, y - 58], [282, y - 58], [214, y - 34]] }),
    diretor(dx, y),
    rotulo(dx, y + 88, [R("Diretor Criativo"), M("Agente de IA", "cor-agente")], "meio"),
    fan.join(""),
    rotulo(984, y + 236, [R("Equipe de especialistas"), M("Agentes de IA", "cor-agente")], "dir"),
    cabeca("Funciona como uma agência.",
      "Cada especialista é um agente de IA, com uma função. Você fala só com o diretor, também um agente. A única pessoa é você."),
    icone(),
  ].join("\n");
}

// ================================================================ 3 · A equipe
{
  const item = (g, nome, desc, opc = {}) =>
    `<div style="display:flex;gap:20px;align-items:flex-start">` +
    `<div class="bloco a64${opc.tracejado ? " tracejado" : ""}" style="position:relative;flex:none">${glifo(g, 36)}</div>` +
    `<div style="display:flex;flex-direction:column;gap:2px;padding-top:2px">${R(nome)}${D(desc)}</div></div>`;
  const camada = (nome, itens) =>
    `<section style="display:flex;flex-direction:column;gap:12px"><h2 class="t-sub cor-agente">${nome}</h2>${itens.join("")}</section>`;
  const col = (x, camadas) =>
    `<div class="abs" style="left:${x}px;top:562px;width:420px;display:flex;flex-direction:column;gap:30px">${camadas.join("")}</div>`;
  const yd = 420; // centro do bloco do diretor
  lam[3] = [
    brilho(156, yd, 300),
    svg(
      traco(`M156 ${yd + 88}V530`, "--cor-linha", { w: 2 }) +
      traco(`M96 530H984`, "--cor-linha", { w: 2 }) +
      traco(`M540 566V1150`, "--cor-linha-inativa", { w: 2 })
    ),
    diretor(156, yd),
    rotulo(252, yd - 58, [R("Diretor Criativo"), D("seu único contato; distribui o trabalho"), M("Agente de IA", "cor-agente")], "esq"),
    col(96, [
      camada("Estratégia", [item("pesquisador", "Pesquisador", "levanta os fatos"), item("estrategista", "Estrategista", "define mensagem, público e canal")]),
      camada("Criação", [item("redator", "Redator", "escreve títulos, legendas e roteiros"), item("diretor-arte", "Diretor de arte", "define como a peça vai parecer")]),
    ]),
    col(564, [
      camada("Produção", [
        item("designer", "Designer", "monta posts e carrosséis no tamanho de cada rede"),
        item("motion", "Diretor de vídeo", "faz vídeos e animações"),
        item("artista-3d", "Artista 3D", "cria cenas em 3D, quando a peça pede", { tracejado: true }),
      ]),
      camada("Qualidade", [item("revisor", "Revisor", "confere tudo e dá nota")]),
    ]),
    cabeca("Quem faz o quê.", "O diretor escolhe quem participa de cada pedido. Nem todo pedido usa a equipe toda."),
    icone(),
  ].join("\n");
}

// ================================================================ 4 · O caminho
{
  const cx = 540, cy = 850, r = 230;
  const fol = [46, 34, 34, 34, 34];
  const P = [72, 144, 216, 288].map((a) => pt(cx, cy, r, a));
  const [px, py] = pt(cx, cy, r, 0);
  const [pedeX, pedeY] = pt(cx, cy, r + 44, 26);
  const [aprX, aprY] = pt(cx, cy, r + 44, -26);
  lam[4] = [
    brilho(cx, cy),
    svg(
      anel({ cx, cy, r, folgas: fol, cores: ["--cor-voce", "--cor-linha", "--cor-linha", "--cor-linha", "--cor-voce"] }) + // v02: sem linha dupla 3→4 (QA item 7)
      [72, 144, 216, 288].map((a) => raio(cx, cy, r, a)).join("")
    ),
    P.map(([x, y], i) => no(x, y, String(i + 1))).join(""),
    diretor(cx, cy),
    rotulo(cx, cy - 72 - 16 - 74, [R("Diretor Criativo"), M("Agente de IA", "cor-agente")], "meio"),
    pessoa(px, py, 68),
    rotulo(px, py - 34 - 8 - 40, [R("Você", "cor-voce")], "meio"),
    `<div class="abs centro t-rotulo cor-voce" style="left:${f(pedeX)}px;top:${f(pedeY)}px">pede</div>`,
    `<div class="abs centro t-rotulo cor-voce" style="left:${f(aprX)}px;top:${f(aprY)}px">aprova</div>`,
    // fases do alto: rótulo acima do nó, para fora; fases de baixo: ao lado, para fora
    `<div class="rot" style="left:${f(P[0][0])}px;bottom:${f(1350 - (P[0][1] - 44))}px;width:${f(984 - P[0][0])}px">${R("Entender")}${D("o pedido, com você")}</div>`,
    `<div class="rot" style="left:${f(P[1][0] + 58)}px;top:${f(P[1][1] - 19)}px;width:${f(984 - P[1][0] - 58)}px">${R("Planejar")}${D("fatos, mensagem e público")}</div>`,
    `<div class="rot dir" style="right:${f(1080 - (P[2][0] - 58))}px;top:${f(P[2][1] - 19)}px;width:${f(P[2][0] - 58 - 96)}px">${R("Criar")}${D("texto, visual e produção")}</div>`,
    `<div class="rot dir" style="right:${f(1080 - P[3][0])}px;bottom:${f(1350 - (P[3][1] - 44))}px;width:${f(P[3][0] - 96)}px">${R("Revisar")}${D("e entregar para você aprovar")}</div>`,
    cabeca("O caminho, em quatro fases.",
      "Você participa no começo, no fim e num impasse. No meio, a equipe trabalha, e texto e visual nascem ao mesmo tempo."),
    icone(),
  ].join("\n");
}

// ================================================================ 5 · A revisão (v03)
{
  // v03 (art-direction §14.1): fluxograma de cima para baixo. Caminho principal reto no eixo x 488
  // (peça → revisor → você); laço de correção à direita (revisor ⇄ quem fez, "até 2 rodadas");
  // saída de impasse teal tracejada de "quem fez" até você. Nenhuma linha cruza outra; toda seta tem
  // ponta no destino. Ajuste do CD sobre o protótipo: "Confere de novo" fica colado ao arco de baixo
  // do laço e o rótulo do impasse fica colado ao trecho horizontal teal, com um vão claro entre os dois.
  const EX = 488;                       // eixo principal (--c5-eixo-x)
  const ARCO_CIMA = [[562, 746], [592, 654], [800, 654], [830, 746]];
  const ARCO_BAIXO = [[830, 790], [800, 882], [592, 882], [562, 790]];
  const IMPASSE = "M888 832V1086Q888 1110 864 1110H556";

  // comprimento numérico de curvas (para o tracejado terminar num traço, não num vão, junto da ponta)
  const bez = (P, t) => {
    const u = 1 - t;
    if (P.length === 4) return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
    return [0, 1].map((k) => u * u * P[0][k] + 2 * u * t * P[1][k] + t * t * P[2][k]);
  };
  const comp = (P) => { let L = 0, a = P[0]; for (let i = 1; i <= 400; i++) { const b = bez(P, i / 400); L += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } return L; };
  // pathLength = n·20 + 10: o tracejado "10 10" começa e termina num traço inteiro (sem pontinho solto
  // na saída nem vão junto da ponta); o passo real varia menos de 3% em relação a 10/10.
  const passoInteiro = (L) => 20 * Math.max(1, Math.round((L - 10) / 20)) + 10;
  const cD = (P) => `M${P[0].join(" ")}C${P[1].join(" ")} ${P[2].join(" ")} ${P[3].join(" ")}`;
  const tracejado = (d, cor, L) => traco(d, cor, { dash: "10 10", extra: ` pathLength="${passoInteiro(L)}"` });

  /** Ponta de seta: chevron aberto 16 px de altura, traço 3,5, ponta exatamente no fim da linha. */
  const ponta = (x, y, ang, cor) =>
    `<path d="M-9 -8 0 0 -9 8" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})" fill="none" style="stroke:var(${cor})" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const angFim = (P) => grau(Math.atan2(P[3][1] - P[2][1], P[3][0] - P[2][0]));

  const Limpasse = (1086 - 832) + comp([[888, 1086], [888, 1110], [864, 1110]]) + (864 - 556);
  const linhas =
    traco(`M${EX} 658V694`, "--cor-linha") + ponta(EX, 694, 90, "--cor-linha") +
    tracejado(cD(ARCO_CIMA), "--cor-linha", comp(ARCO_CIMA)) + ponta(...ARCO_CIMA[3], angFim(ARCO_CIMA), "--cor-linha") +
    tracejado(cD(ARCO_BAIXO), "--cor-linha", comp(ARCO_BAIXO)) + ponta(...ARCO_BAIXO[3], angFim(ARCO_BAIXO), "--cor-linha") +
    traco(`M${EX} 842V1048`, "--cor-voce") + ponta(EX, 1048, 90, "--cor-voce") +
    tracejado(IMPASSE, "--cor-voce", Limpasse) + ponta(556, 1110, 180, "--cor-voce");

  // ponto mais baixo do arco de baixo (t = 0,5): o rótulo "Confere de novo" se apoia nele
  const [xFundo, yFundo] = bez(ARCO_BAIXO, 0.5);

  const no5 = (html, estilo, cls = "t-no") => `<div class="abs ${cls}" style="${estilo}">${html}</div>`;
  lam[5] = [
    svg(linhas),
    cartao(EX - 36, 556, 72),
    no5("A peça", `right:${1080 - 424}px;top:${f(601 - 21.6)}px;text-align:right`),
    `<div class="bloco a120" style="left:${EX - 60}px;top:708px">${glifo("revisor", 68)}</div>`,
    no5("Revisor confere<br>e dá nota", `right:${1080 - 404}px;top:725px;text-align:right`),
    no5("Não passou", `left:680px;top:611px;transform:translateX(-50%);white-space:nowrap`, "t-ramo"),
    agente(888, 768, "corrige"),
    no5("Quem fez<br>corrige", `left:888px;top:610px;transform:translateX(-50%);text-align:center;white-space:nowrap`),
    `<div class="abs" style="left:${f(xFundo)}px;top:722px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px">` +
      `<span style="color:var(--cor-texto-2)">${glifo("volta", 40)}</span><span class="t-cond forte">até 2 rodadas</span></div>`,
    no5("Confere de novo", `left:${f(xFundo)}px;top:${f(yFundo + 2 + 4)}px;transform:translateX(-50%);white-space:nowrap`, "t-ramo"),
    `<div class="abs" style="right:${1080 - 464}px;top:${f(yFundo + 2 + 4)}px;text-align:right"><div class="t-ramo">Passou</div><div class="t-cond">85 ou mais,<br>sem erro grave</div></div>`,
    pessoa(EX, 1110, 96),
    no5("Você", `right:${1080 - 440}px;top:${f(1110 - 21.6)}px;color:var(--cor-voce)`),
    `<div class="abs" style="right:${1080 - 860}px;bottom:${1350 - (1110 - 2 - 24)}px;text-align:right"><div class="t-ramo">Ainda não passou?</div><div class="t-ramo cor-voce">Você decide.</div></div>`,
    `<header class="cabeca"><h1 class="t-titulo">Nenhuma peça chega a você sem revisão.</h1>` +
      `<p class="t-corpo medida-larga">O revisor confere e dá nota. Abaixo de 85 em 100, volta para quem fez. Não passou em duas rodadas? A decisão volta para você.</p>` +
      `<p class="t-micro">Erro grave reprova, mesmo com nota alta.</p></header>`,
    icone(),
  ].join("\n");
}

// ================================================================ 6 · Sua parte (v03)
{
  // v03 (art-direction §14.2): balão de 768 px com o pedido realista (copy v03, texto principal) e o selo
  // EXEMPLO ILUSTRATIVO dentro do balão, alinhado à direita; ritmo uniforme dos passos; pílula na linha do passo 5.
  const x = 150, tx = 216;
  const yP = 282;
  const Y = [380, 750, 902, 1006, 1110];     // centros dos nós
  const TOPO = [354, 724, 876, 980, 1084];   // topo de cada passo
  const PILULA_X = 800;
  const passo = (i, html, largura = 984 - tx) => `<div class="abs t-sub" style="left:${tx}px;top:${TOPO[i]}px;width:${largura}px">${html}</div>`;
  lam[6] = [
    svg(
      traco(`M${x} ${yP + 48}V${Y[3]}`, "--cor-voce") +
      traco(`M${x} ${Y[3] + 30}V${Y[4] - 30}`, "--cor-voce", { w: 3, dash: "3 10" })
    ),
    pessoa(x, yP, 88),
    no(x, Y[0], "1", "voce"), no(x, Y[1], "2", "voce"), no(x, Y[2], "3", "voce"), no(x, Y[3], "4", "voce"), no(x, Y[4], "5", "voce-aberto"),
    passo(0, "Peça com suas palavras."),
    balao({ x: tx, y: 432, w: 768,
      conteudo: `<p class="pedido">Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta.</p>` +
        `<span class="t-mono exemplo selo-balao">Exemplo ilustrativo</span>`,
      cauda: [[218, 456], [218, 488], [190, 460]], cls: "v03" }),
    passo(1, "Responda às perguntas:<br>no máximo 3 por vez."),
    passo(2, "Receba as peças já revisadas."),
    passo(3, "Aprove ou peça ajustes."),
    passo(4, "Publicar é um pedido à parte.", PILULA_X - 24 - tx),
    pilula(PILULA_X, 1082),
    cabeca("Sua parte, passo a passo."),
    icone(),
  ].join("\n");
}

// ================================================================ 7 · Regras da casa
{
  const tx = 400, b1 = 470, b2 = 930;
  lam[7] = [
    svg(traco(`M96 700H984`, "--cor-linha-inativa", { w: 2 })),
    pessoa(236, b1 - 40, 104),
    pilula(148, b1 + 34),
    `<p class="abs t-sub" style="left:${tx}px;top:${b1 - 56}px;width:584px;margin:0">Nada é publicado ou agendado sem a sua autorização.</p>`,
    cartao(136, b2 - 125, 200, { carimbo: "Pendente" }),
    `<p class="abs t-sub" style="left:${tx}px;top:${b2 - 56}px;width:584px;margin:0">Não inventar. O que falta fica marcado como pendente.</p>`,
    cabeca("Regras da casa."),
    icone(),
  ].join("\n");
}

// ================================================================ 8 · Fechamento (v03)
{
  // v03 (art-direction §14.3): sem CTA. Fechamento espelhado da capa: anel maior em cima (raio 200),
  // frase final no tamanho da capa (104 px), apoio, logo no canto.
  // Folga do nó "você" = 78 px (≈ 22°), para o anel começar fora do selo de aprovado no ombro da figura.
  const cx = 540, cy = 482, r = 200;
  const fol = [78, 34, 34, 34, 34];
  const P = [72, 144, 216, 288].map((a) => pt(cx, cy, r, a));
  const [px, py] = pt(cx, cy, r, 0);
  lam[8] = [
    brilho(cx, cy, 380),
    svg(anel({ cx, cy, r, folgas: fol, cores: ["--cor-voce", "--cor-linha", "--cor-linha", "--cor-linha", "--cor-voce"] })),
    P.map(([x, y], i) => no(x, y, String(i + 1))).join(""),
    diretor(cx, cy),
    pessoa(px, py, 76),
    selo(px, py, 76, 40),
    cartao(404, 162, 80, { check: true }),
    pilula(612, 184),
    `<div class="abs" style="left:96px;top:754px;width:888px">` +
      `<h1 class="t-capa">A palavra final é <span class="cor-voce">sua</span>.</h1>` +
      `<p class="t-corpo" style="margin-top:32px">Você fala com um diretor. Uma equipe de especialistas faz o trabalho.</p>` +
    `</div>`,
    logo(),
  ].join("\n");
}


const nomes = { 1: "Capa", 2: "A ideia", 3: "A equipe", 4: "O caminho", 5: "A revisão", 6: "Sua parte", 7: "Regras da casa", 8: "Fechamento" };
for (let n = 1; n <= 8; n++) {
  const arq = join(AQUI, `slide-${String(n).padStart(2, "0")}.html`);
  writeFileSync(arq, pagina(n, nomes[n], lam[n]));
}
console.log("8 lâminas geradas em", AQUI);
