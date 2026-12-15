#!/usr/bin/env node
// Autoaprendizado dos especialistas, sem custo de tokens no pipeline.
// Lê os relatórios de QA de todos os projetos (sem modelo de IA), junta as lições, conta repetições
// e mantém a memória curta de cada agente dentro do orçamento. Ver documentacao/autoaprendizado.md.
//
// Uso:
//   node ferramentas/aprender.mjs                         # atualiza historico.csv e _candidatas.md; lista o que pode virar regra
//   node ferramentas/aprender.mjs --promover <agente> "<regra>" --origem "<projeto, data>"
//   node ferramentas/aprender.mjs --aposentar <agente> <n> --motivo "<virou checagem em …|absorvida pela skill …|não melhorou a nota>"
//   node ferramentas/aprender.mjs --json
//
// Arquivos (pasta aprendizado/ na raiz):
//   <agente>.md        memória curta que o agente lê (máx. 12 regras e 2 KB; o validador cobra)
//   historico.csv      nota por critério de cada ciclo de QA (gerado; nenhum agente lê)
//   _candidatas.md     lições agrupadas com contagem (gerado; nenhum agente lê)
//   _aposentadas.md    regras retiradas, com o motivo (nenhum agente lê)
// --promover e --aposentar só com aprovação do usuário (o Creative Director pergunta na entrega).
// Saída: 0 = ok · 1 = recusado (memória cheia, regra inexistente) · 2 = uso incorreto.

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, appendFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirAp = join(raiz, "aprendizado");
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };

const AGENTES = ["brand-researcher", "marketing-strategist", "copywriter", "art-director", "graphic-designer", "motion-director", "3d-artist", "creative-qa"];
const MAX_REGRAS = 12;
const MAX_BYTES = 2048;
const CABECALHO = (a) => `# Aprendizado — ${a}\n\n> Lições aprovadas pelo usuário a partir do QA. Leia antes de começar e aplique. Máx. ${MAX_REGRAS} regras / 2 KB.\n\n## Regras\n`;

const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const memoria = (a) => join(dirAp, `${a}.md`);
const regras = (a) => existsSync(memoria(a)) ? readFileSync(memoria(a), "utf8").split("\n").filter((l) => l.startsWith("- ")) : [];
const hoje = new Date().toISOString().slice(0, 10);

mkdirSync(dirAp, { recursive: true });

// ---------- Promover / aposentar ----------
if (args.includes("--promover")) {
  const i = args.indexOf("--promover");
  const [agente, regra] = [args[i + 1], args[i + 2]];
  const origem = opt("--origem");
  if (!AGENTES.includes(agente) || !regra || !origem) { console.error('Uso: --promover <agente> "<regra>" --origem "<projeto, data>"'); process.exit(2); }
  const atuais = regras(agente);
  if (atuais.some((l) => normal(l).includes(normal(regra)))) { console.log(`Já está na memória de ${agente}.`); process.exit(0); }
  const linha = `- ${regra.trim().replace(/\.?$/, ".")} _(${origem})_`;
  const texto = (existsSync(memoria(agente)) ? readFileSync(memoria(agente), "utf8") : CABECALHO(agente)).replace(/\n*$/, "\n") + linha + "\n";
  if (atuais.length >= MAX_REGRAS || Buffer.byteLength(texto) > MAX_BYTES) {
    console.error(`RECUSADO: a memória de ${agente} está no limite (${atuais.length}/${MAX_REGRAS} regras, ${Buffer.byteLength(texto)}/${MAX_BYTES} bytes com a nova).`);
    console.error("Antes, aposente uma regra (--aposentar), de preferência uma que já virou checagem automática ou foi absorvida pela skill.");
    process.exit(1);
  }
  writeFileSync(memoria(agente), texto);
  console.log(`Promovida para ${agente} (${atuais.length + 1}/${MAX_REGRAS}): ${linha}`);
  process.exit(0);
}
if (args.includes("--aposentar")) {
  const i = args.indexOf("--aposentar");
  const [agente, n] = [args[i + 1], Number(args[i + 2])];
  const motivo = opt("--motivo");
  const atuais = regras(agente);
  if (!AGENTES.includes(agente) || !motivo || !(n >= 1 && n <= atuais.length)) { console.error(`Uso: --aposentar <agente> <1..${atuais.length || "n"}> --motivo "<motivo>"`); process.exit(atuais.length ? 2 : 1); }
  const alvo = atuais[n - 1];
  writeFileSync(memoria(agente), readFileSync(memoria(agente), "utf8").replace(alvo + "\n", ""));
  if (!existsSync(join(dirAp, "_aposentadas.md"))) writeFileSync(join(dirAp, "_aposentadas.md"), "# Regras aposentadas\n\n> Histórico; nenhum agente lê este arquivo.\n\n| Data | Agente | Regra | Motivo |\n|---|---|---|---|\n");
  appendFileSync(join(dirAp, "_aposentadas.md"), `| ${hoje} | ${agente} | ${alvo.slice(2).replace(/\|/g, "/")} | ${motivo.replace(/\|/g, "/")} |\n`);
  console.log(`Aposentada de ${agente}: ${alvo}`);
  process.exit(0);
}

// ---------- Leitura dos relatórios de QA ----------
const relatorios = [];
const dirProj = join(raiz, "projetos");
for (const p of existsSync(dirProj) ? readdirSync(dirProj) : []) {
  const q = join(dirProj, p, "qualidade");
  if (!existsSync(q)) continue;
  const arqs = [join(q, "qa-report.md")];
  if (existsSync(join(q, "_ciclos"))) for (const c of readdirSync(join(q, "_ciclos"))) if (c.endsWith(".md")) arqs.push(join(q, "_ciclos", c));
  for (const a of arqs) if (existsSync(a)) relatorios.push({ projeto: p, arquivo: a });
}

const celulas = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const CRITERIOS = [["briefing", /ader[eê]ncia ao briefing/i], ["marca", /identidade da marca/i], ["visual", /qualidade visual/i], ["comunicacao", /qualidade da comunica/i], ["tecnica", /qualidade t[eé]cnica/i], ["plataforma", /adequa[cç][aã]o [aà] plataforma/i]];
const historico = [];
const licoes = [];
const semLicao = { linhas: 0 };

for (const { projeto, arquivo } of relatorios) {
  const linhas = readFileSync(arquivo, "utf8").split("\n");
  let ciclo = null, data = null, cab = null, notas = null;
  const fechar = () => { if (notas && Object.keys(notas).length) historico.push({ projeto, arquivo: relative(raiz, arquivo), ciclo, data, ...notas }); notas = null; };
  for (const l of linhas) {
    const m = l.match(/^##\s+Ciclo\s+(\d+)\s*[—-]\s*(\S+)/i);
    if (m) { fechar(); ciclo = Number(m[1]); data = m[2]; notas = {}; cab = null; continue; }
    if (!l.trim().startsWith("|")) { cab = null; continue; }
    const c = celulas(l);
    if (c.every((x) => /^:?-+:?$/.test(x) || x === "")) continue;
    if (!cab) { cab = c.map(normal); continue; }
    // Rubrica: | Critério | Peso | Nota | Justificativa |
    if (cab[0] === "criterio" && notas) {
      const crit = CRITERIOS.find(([, re]) => re.test(c[0]));
      if (crit && /^\d+([.,]\d+)?$/.test(c[2])) notas[crit[0]] = Number(c[2].replace(",", "."));
      if (/total/i.test(c[0])) { const t = c[2].replace(/\*/g, ""); if (/^\d/.test(t)) notas.total = Number(t.replace(",", ".")); }
      continue;
    }
    // Problemas: | # | Peça | Evidência | Severidade | Agente responsável | Correção pedida | Lição |
    const iSev = cab.indexOf("severidade"), iAg = cab.findIndex((h) => h.startsWith("agente")), iLi = cab.findIndex((h) => h.startsWith("licao"));
    if (iSev < 0 || iAg < 0) continue;
    if (iLi < 0) { semLicao.linhas++; continue; }
    const licao = (c[iLi] || "").replace(/\*/g, "").trim();
    if (!licao || /^[—–-]$/.test(licao)) continue;
    const agentes = AGENTES.filter((a) => (c[iAg] || "").includes(a));
    for (const agente of agentes.length ? agentes : ["(sem agente)"])
      licoes.push({ projeto, ciclo, data, agente, severidade: normal(c[iSev] || ""), licao, chave: normal(licao) });
  }
  fechar();
}

// ---------- Histórico de notas ----------
const colunas = ["projeto", "arquivo", "ciclo", "data", "briefing", "marca", "visual", "comunicacao", "tecnica", "plataforma", "total"];
historico.sort((a, b) => (a.data || "").localeCompare(b.data || "") || a.projeto.localeCompare(b.projeto) || a.ciclo - b.ciclo);
writeFileSync(join(dirAp, "historico.csv"), [colunas.join(","), ...historico.map((h) => colunas.map((k) => h[k] ?? "").join(","))].join("\n") + "\n");

// ---------- Candidatas ----------
const peso = { baixa: 1, media: 2, alta: 3, critica: 4 };
const grupos = new Map();
for (const l of licoes) {
  const k = `${l.agente}|${l.chave}`;
  const g = grupos.get(k) ?? { agente: l.agente, licao: l.licao, projetos: new Set(), vezes: 0, sev: "baixa" };
  g.projetos.add(l.projeto); g.vezes++;
  if ((peso[l.severidade] ?? 0) > (peso[g.sev] ?? 0)) g.sev = l.severidade;
  grupos.set(k, g);
}
const lista = [...grupos.values()].map((g) => {
  const naMemoria = regras(g.agente).some((r) => normal(r).includes(g.licao && normal(g.licao)));
  const elegivel = g.projetos.size >= 2 || (peso[g.sev] ?? 0) >= 2;
  const checagem = /^\[checagem\]/i.test(g.licao);
  return { ...g, projetos: [...g.projetos], status: naMemoria ? "na memória" : !elegivel ? "observar" : checagem ? "AUTOMATIZAR" : "PROPOR" };
}).sort((a, b) => (["AUTOMATIZAR", "PROPOR"].includes(b.status) ? 1 : 0) - (["AUTOMATIZAR", "PROPOR"].includes(a.status) ? 1 : 0) || b.projetos.length - a.projetos.length || (peso[b.sev] ?? 0) - (peso[a.sev] ?? 0));

const md = [
  "# Lições candidatas", "",
  `> Gerado por \`ferramentas/aprender.mjs\` em ${hoje}. Nenhum agente lê este arquivo.`,
  "> PROPOR (memória) e AUTOMATIZAR (checagem em `ferramentas/`) = repetiu em 2+ projetos ou tem severidade MÉDIA ou maior. Prefira sempre automatizar: custo zero de tokens.", "",
  "| Status | Agente | Lição | Projetos | Vezes | Severidade máx. |", "|---|---|---|---:|---:|---|",
  ...lista.map((g) => `| ${g.status} | ${g.agente} | ${g.licao.replace(/\|/g, "/")} | ${g.projetos.length} | ${g.vezes} | ${g.sev.toUpperCase()} |`),
  "", "## Memória atual", "",
  "| Agente | Regras | Bytes |", "|---|---:|---:|",
  ...AGENTES.map((a) => `| ${a} | ${regras(a).length}/${MAX_REGRAS} | ${existsSync(memoria(a)) ? Buffer.byteLength(readFileSync(memoria(a))) : 0}/${MAX_BYTES} |`),
].join("\n") + "\n";
writeFileSync(join(dirAp, "_candidatas.md"), md);

const propor = lista.filter((g) => g.status === "PROPOR" || g.status === "AUTOMATIZAR");
if (args.includes("--json")) {
  console.log(JSON.stringify({ relatorios: relatorios.length, ciclos: historico.length, licoes: licoes.length, propor, relatoriosSemColunaLicao: semLicao.linhas }, null, 2));
} else {
  console.log(`# Aprendizado\n\n${relatorios.length} relatório(s) de QA · ${historico.length} ciclo(s) com nota · ${licoes.length} lição(ões).`);
  if (semLicao.linhas) console.log(`(${semLicao.linhas} problema(s) em relatórios antigos, sem a coluna Lição: ignorados.)`);
  console.log(propor.length ? "\nPropor ao usuário (aprovar → --promover; ou transformar em checagem automática):" : "\nNada novo para propor.");
  for (const g of propor) console.log(`- ${g.status === "AUTOMATIZAR" ? "AUTOMATIZAR (virar checagem em ferramentas/)" : "MEMÓRIA"} · [${g.agente}] ${g.licao}  (${g.projetos.length} projeto(s), ${g.vezes}x, ${g.sev.toUpperCase()})`);
  console.log(`\nGerados: aprendizado/historico.csv, aprendizado/_candidatas.md`);
}
