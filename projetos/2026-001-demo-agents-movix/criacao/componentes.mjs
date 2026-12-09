// componentes.mjs — 2026-001-demo-agents-movix · v04 (2026-12-09) · dono: art-director
// Gera o HTML de cada componente do sistema compartilhado (art-direction.md §15).
// Usado pelos comps (criacao/comps-vertical-v02/, criacao/comps-carrossel-v04/).
// Todas as medidas em px do canvas. Posição: centro x (cx) e topo (y), salvo indicação.
// Status: RECOMENDAÇÃO (não aprovada).

// Glifos próprios (grade 48, desenho de art-direction.md §5). Traço RENDERIZADO de 4 px:
// stroke-width no <svg> + vector-effect: non-scaling-stroke (componentes.css).
export const GLIFOS = {
  voce: '<circle cx="24" cy="14" r="7" fill="currentColor" stroke="none"/><path d="M10 41a14 14 0 0 1 28 0z" fill="currentColor" stroke="none"/>',
  diretor: '<circle cx="24" cy="10" r="4.5" fill="currentColor" stroke="none"/><path d="M24 15v8M24 23l-13 10M24 23v10M24 23l13 10"/><circle cx="10" cy="37" r="3.5"/><circle cx="24" cy="37" r="3.5"/><circle cx="38" cy="37" r="3.5"/>',
  pesquisador: '<circle cx="21" cy="21" r="11"/><path d="M29.5 29.5 39 39"/>',
  estrategista: '<path d="M19 14h19M19 24h19M19 34h11"/><circle cx="11" cy="14" r="2.5" fill="currentColor" stroke="none"/><circle cx="11" cy="24" r="2.5" fill="currentColor" stroke="none"/><circle cx="11" cy="34" r="2.5" fill="currentColor" stroke="none"/>',
  redator: '<path d="M13 35 31 17a2.8 2.8 0 0 1 4 4L17 39l-6 2z"/><path d="M27 41h11"/>',
  "diretor-arte": '<circle cx="18" cy="19" r="10"/><rect x="22" y="22" width="17" height="17" rx="2"/>',
  designer: '<rect x="11" y="7" width="26" height="34" rx="3"/><path d="m15 34 7-8 5 5 3-3 4 6"/><circle cx="29" cy="16" r="2.5"/>',
  motion: '<rect x="6" y="12" width="36" height="24" rx="3"/><path d="m21 19 8 5-8 5z"/>',
  "artista-3d": '<path d="M24 7 38 15v18L24 41 10 33V15z"/><path d="m10 15 14 8 14-8M24 23v18"/>',
  revisor: '<path d="M8 16v-6a2 2 0 0 1 2-2h6M32 8h6a2 2 0 0 1 2 2v6M40 32v6a2 2 0 0 1-2 2h-6M16 40h-6a2 2 0 0 1-2-2v-6"/><path d="m16 24 6 6 11-12"/>',
  volta: '<path d="M36 30a13 13 0 1 1-1.5-13"/><path d="M36 9v8h-8"/>',
  check: '<path d="m11 25 8 8 18-19"/>',
  // NOVO (v04): cadeado da pílula "Publicar". O graphic-designer cria producao/recursos/glifos/cadeado.svg.
  cadeado: '<rect x="10" y="21" width="28" height="21" rx="4"/><path d="M16 21v-5a8 8 0 0 1 16 0v5"/>',
};

export const glifo = (nome, tam, cor = "currentColor") =>
  `<svg class="glifo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${tam}" height="${tam}" fill="none" stroke="${cor}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="color:${cor}" aria-hidden="true">${GLIFOS[nome]}</svg>`;

const r1 = (n) => Math.round(n);

// Bloco de agente. estado: "ativo" | "inativo". diretor: preenchimento azul principal. tracejado: Artista 3D.
export function bloco({ cx, cy, lado, g, estado = "ativo", diretor = false, tracejado = false }) {
  const raio = r1(lado * 0.27), gl = r1(lado * 0.55), b = 3;
  const borda = estado === "ativo" ? "var(--cor-ativo-borda)" : "var(--cor-inativo)";
  const fundo = estado !== "ativo" ? "var(--cor-inativo-preench)" : diretor ? "var(--cor-diretor-preench)" : "var(--cor-ativo-preench)";
  const corG = estado === "ativo" ? "var(--cor-ativo-glifo)" : "var(--cor-inativo)";
  const dash = tracejado ? ' stroke-dasharray="4 12" stroke-linecap="round"' : "";
  const o = (lado - gl) / 2;
  return `<svg class="bloco" style="left:${cx - lado / 2}px;top:${cy - lado / 2}px" width="${lado}" height="${lado}" viewBox="0 0 ${lado} ${lado}" aria-hidden="true">
<rect x="${b / 2}" y="${b / 2}" width="${lado - b}" height="${lado - b}" rx="${raio}" fill="${fundo}" stroke="${borda}" stroke-width="${b}"${dash}/>
<g transform="translate(${o} ${o}) scale(${gl / 48})" fill="none" stroke="${corG}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="color:${corG}" class="glifo">${GLIFOS[g]}</g></svg>`;
}

// Você: glifo preenchido teal. Topo em y; rótulo só no tamanho herói.
export function voce({ cx, y, lado, rotulo = false, tamRotulo = 52, gap = 20 }) {
  let h = `<div class="abs" style="left:${cx - lado / 2}px;top:${y}px;color:var(--cor-voce)">${glifo("voce", lado, "var(--cor-voce)")}</div>`;
  if (rotulo) h += rotuloH({ cx, y: y + lado + gap, r: "Você", tam: tamRotulo, voce: true });
  return h;
}

// Rótulo: sempre abaixo, centrado. r = nome; cat = " · agente de IA" (Inter 400 texto-2); s = subtítulo.
export function rotuloH({ cx, y, r, cat = "", s = "", tam = 44, tamS = 36, voce = false, inativo = false }) {
  const cls = ["rotulo", voce ? "voce" : "", inativo ? "inativo" : ""].join(" ");
  return `<div class="${cls}" style="left:${cx}px;top:${y}px;--r-tam:${tam}px;--s-tam:${tamS}px"><span class="r">${r}${cat ? `<span class="cat">${cat}</span>` : ""}</span>${s ? `<span class="s">${s}</span>` : ""}</div>`;
}

// Peça (papel 4:5). conteudo: "completa" | "texto" | "visual" | "pedido". ajustar: contorno tracejado azul no título.
export function peca({ cx, y, w, conteudo = "completa", ajustar = false, refeito = false, sombra = false }) {
  const h = w * 1.25, k = w / 320;
  const pad = r1(24 * k), raio = r1(w * 0.08), gap = r1(16 * k);
  const tb = r1(28 * k), ln = Math.max(6, r1(14 * k));
  const tituloW = refeito ? 58 : 72;
  let inner = "";
  const tw = r1(((w - 2 * pad) * tituloW) / 100);
  const titulo = `<div class="titulo" style="height:${tb}px;width:${tw}px;border-radius:${tb / 2}px">${ajustar ? marcaAjustar(tw, tb, k) : ""}</div>`;
  const linhas = (ws) => ws.map((p) => `<div class="ln" style="height:${ln}px;width:${p}%;border-radius:${ln / 2}px"></div>`).join("");
  if (conteudo === "completa") inner = `${titulo}<div class="img" style="border-radius:${r1(12 * k)}px"></div><div style="display:flex;flex-direction:column;gap:${r1(10 * k)}px">${linhas([92, 64])}</div>`;
  if (conteudo === "texto") inner = `${titulo}<div style="display:flex;flex-direction:column;gap:${r1(14 * k)}px;margin-top:${r1(8 * k)}px">${linhas([94, 88, 92, 70, 90, 56])}</div>`;
  if (conteudo === "visual") inner = `<div class="img" style="border-radius:${r1(12 * k)}px"></div>${titulo}`;
  if (conteudo === "pedido") inner = `${titulo}<div style="display:flex;flex-direction:column;gap:${r1(10 * k)}px">${linhas([90, 70])}</div>`;
  return `<div class="peca" style="left:${cx - w / 2}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${raio}px;padding:${pad}px;gap:${gap}px">${inner}</div>`;
}
function marcaAjustar(tw, tb, k) {
  const o = Math.max(6, r1(10 * k)), W = tw + 2 * o, H = tb + 2 * o;
  return `<svg class="marca-ajustar" style="left:${-o}px;top:${-o}px" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="${H / 2 - 2}" fill="none" stroke="var(--cor-ajustar)" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/></svg>`;
}

// Fatia de tarefa (papel mínimo 4:5 que viaja do diretor ao grupo).
export function fatia({ cx, cy, w }) {
  const h = w * 1.25;
  return `<div class="peca" style="left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;border-radius:${r1(w * 0.16)}px;padding:${r1(w * 0.18)}px"><div class="titulo" style="height:${r1(w * 0.14)}px;width:80%;border-radius:4px"></div></div>`;
}

// Balão do pedido (papel) com cauda no eixo apontando para cima (para a pessoa).
export function balao({ cx, y, w, texto, tam = 48, pad = [36, 44, 30, 44], raio = 28, selo = true }) {
  return `<div class="balao" style="left:${cx - w / 2}px;top:${y}px;width:${w}px;border-radius:${raio}px;padding:${pad.join("px ")}px;gap:16px;--b-tam:${tam}px">
<svg class="cauda" style="left:${w / 2 - 22}px;top:-22px" width="44" height="24" viewBox="0 0 44 24" aria-hidden="true"><path d="M0 24 L22 0 L44 24 Z" fill="var(--cor-papel)"/></svg>
<p class="txt">${texto}</p>${selo ? '<span class="selo-exemplo">Exemplo ilustrativo</span>' : ""}</div>`;
}

// Mini-balão: pergunta do diretor (azul, cauda para baixo) ou resposta sua (papel, cauda para cima).
export function mini({ cx, y, texto, de = "diretor", tam = 40, minL = 360 }) {
  const cls = de === "diretor" ? "do-diretor" : "sua";
  const caudaCor = de === "diretor" ? "var(--cor-superficie-sutil)" : "var(--cor-papel)";
  const cauda = de === "diretor"
    ? `<svg class="cauda" style="left:calc(50% - 18px);top:100%" width="36" height="22" viewBox="0 0 36 22" aria-hidden="true"><path d="M1.5 0 L18 19 L34.5 0 Z" fill="${caudaCor}"/><path d="M1.5 1.5 L18 19 L34.5 1.5" fill="none" stroke="var(--cor-linha)" stroke-width="3" stroke-linejoin="round"/><rect x="3" y="-3" width="30" height="4.5" fill="${caudaCor}"/></svg>`
    : `<svg class="cauda" style="left:calc(50% - 18px);top:-18px" width="36" height="20" viewBox="0 0 36 20" aria-hidden="true"><path d="M0 20 L18 2 L36 20 Z" fill="${caudaCor}"/></svg>`;
  return `<div class="mini ${cls}" style="left:${cx}px;top:${y}px;transform:translateX(-50%);min-width:${minL}px;border-radius:28px;padding:18px 32px 16px;gap:6px;--b-tam:${tam}px">${cauda}<span class="txt">${texto}</span><span class="selo-exemplo">Exemplo ilustrativo</span></div>`;
}

export function botao({ cx, y, w, h, texto, tipo = "", tam = 52, glifoNome = "" }) {
  const g = glifoNome ? glifo(glifoNome, r1(tam * 0.92), "currentColor") : "";
  return `<div class="botao ${tipo}" style="left:${cx - w / 2}px;top:${y}px;width:${w}px;height:${h}px;--bt-tam:${tam}px">${g}<span>${texto}</span></div>`;
}

export function seloRevisado({ x, y, h = 56, tam = 36 }) {
  return `<div class="selo-revisado" style="left:${x}px;top:${y}px;height:${h}px;padding:0 ${r1(h * 0.45)}px 0 ${r1(h * 0.32)}px;--sr-tam:${tam}px">${glifo("check", r1(h * 0.6), "var(--cor-selo-revisado-texto)")}<span>Revisado</span></div>`;
}

// Check de aprovação: disco teal + anel cor-fundo de 6 px (separa do papel claro: teal sobre papel = 1,73:1).
export function checkAprovado({ cx, cy, tam = 64 }) {
  const a = 6, t = tam + 2 * a;
  return `<svg class="check-aprovado" style="left:${cx - t / 2}px;top:${cy - t / 2}px" width="${t}" height="${t}" viewBox="0 0 ${t} ${t}" aria-hidden="true">
<circle cx="${t / 2}" cy="${t / 2}" r="${t / 2}" fill="var(--cor-fundo)"/><circle cx="${t / 2}" cy="${t / 2}" r="${tam / 2}" fill="var(--cor-voce)"/>
<g transform="translate(${a + tam * 0.18} ${a + tam * 0.18}) scale(${(tam * 0.64) / 48})" class="glifo" fill="none" stroke="var(--cor-sobre-voce)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${GLIFOS.check}</g></svg>`;
}

// Checklist: itens [{t, estado: "ok"|"ajustar", sub}]
export function checklist({ x, y, itens, tam = 40, tamSub = 36, g = 40 }) {
  const li = itens.map((i) => {
    const cor = i.estado === "ok" ? "var(--cor-linha)" : "var(--cor-ajustar)";
    const gl = glifo(i.estado === "ok" ? "check" : "volta", g, cor);
    return `<div class="item">${gl}<span class="t">${i.t}${i.sub ? `<small>${i.sub}</small>` : ""}</span></div>`;
  }).join("");
  return `<div class="checklist" style="left:${x}px;top:${y}px;--ck-tam:${tam}px;--ck-sub:${tamSub}px">${li}</div>`;
}

// Indicador de 4 etapas. atual: índice 0–3 (ou 4 = todas feitas).
export function indicador({ x0, x1, y, atual, tam = 36, no = 20 }) {
  const nomes = ["Entender", "Planejar", "Criar", "Revisar"];
  const passo = (x1 - x0) / 4, cs = nomes.map((_, i) => x0 + passo * (i + 0.5));
  let svg = `<svg class="linhas" width="1080" height="1920" aria-hidden="true">`;
  for (let i = 0; i < 3; i++) {
    const cls = i < atual ? "l-ativa" : "l-inativa";
    svg += `<line class="${cls}" x1="${cs[i] + no / 2 + 10}" y1="${y}" x2="${cs[i + 1] - no / 2 - 10}" y2="${y}"/>`;
  }
  cs.forEach((c, i) => {
    const feita = i < atual, at = i === atual;
    if (feita || at) svg += `<circle cx="${c}" cy="${y}" r="${(at ? no + 8 : no) / 2}" fill="var(--cor-linha)"/>`;
    else svg += `<circle cx="${c}" cy="${y}" r="${no / 2 - 2}" fill="var(--cor-fundo)" stroke="var(--cor-inativo)" stroke-width="4"/>`;
  });
  svg += "</svg>";
  const rot = nomes.map((n, i) => `<span class="et ${i < atual ? "feita" : i === atual ? "atual" : "futura"}" style="left:${cs[i]}px;top:${y + no / 2 + 16}px;font-size:${tam}px">${n}</span>`).join("");
  return `<div class="indicador" style="left:0;top:0">${svg}${rot}</div>`;
}

export const linhas = (paths, w = 1080, h = 1920) =>
  `<svg class="linhas" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${paths.map(([d, cls]) => `<path d="${d}" class="${cls}"/>`).join("")}</svg>`;

// Cartela ancorada pela BASE (y1), centrada no eixo, largura da área viva.
export const cartela = ({ texto, x0 = 150, w = 780, base = 580, destaque = false, H = 1920 }) =>
  `<h1 class="cartela${destaque ? " destaque" : ""}" style="left:${x0}px;width:${w}px;bottom:${H - base}px">${texto}</h1>`;
