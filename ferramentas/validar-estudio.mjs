#!/usr/bin/env node
// Validação técnica do AI Creative Studio.
// Verifica estrutura, arquivos obrigatórios, frontmatter de agentes e skills, referências,
// lock de skills, configuração, formatos, segredos e dependências locais.
// Uso: node ferramentas/validar-estudio.mjs [--json] [--sem-dependencias]
// Saída: 0 = sem erros (avisos permitidos) · 1 = erros

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const resultados = [];
const ok = (grupo, msg) => resultados.push({ grupo, nivel: "ok", msg });
const erro = (grupo, msg) => resultados.push({ grupo, nivel: "erro", msg });
const aviso = (grupo, msg) => resultados.push({ grupo, nivel: "aviso", msg });
const p = (...x) => join(raiz, ...x);
const ler = (f) => readFileSync(p(f), "utf8");

// ---------- Mini parser de frontmatter YAML (subconjunto usado pelos arquivos do estúdio) ----------
function frontmatter(texto) {
  if (!texto.startsWith("---\n")) return null;
  const fim = texto.indexOf("\n---", 4);
  if (fim < 0) return null;
  const linhas = texto.slice(4, fim).split("\n");
  const dados = {};
  let chave = null;
  let modo = null;
  for (const linha of linhas) {
    if (/^\s*#/.test(linha) || linha.trim() === "") {
      if (modo === "bloco") dados[chave] += "\n";
      continue;
    }
    const m = linha.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (m && !linha.startsWith(" ")) {
      chave = m[1];
      const v = m[2];
      if (v === "" ) { dados[chave] = []; modo = "lista"; }
      else if (/^[>|]-?$/.test(v)) { dados[chave] = ""; modo = "bloco"; }
      else {
        modo = null;
        if (/^".*"$/.test(v) || /^'.*'$/.test(v)) dados[chave] = v.slice(1, -1);
        else if (/^["']/.test(v)) throw new Error(`valor entre aspas malformado em "${chave}"`);
        else dados[chave] = v;
      }
      continue;
    }
    if (modo === "lista" && /^\s+-\s+/.test(linha)) { dados[chave].push(linha.replace(/^\s+-\s+/, "").trim()); continue; }
    if (modo === "lista" && /^\s+\w/.test(linha)) { if (Array.isArray(dados[chave]) && dados[chave].length === 0) dados[chave] = {}; continue; } // mapas aninhados (ex.: experimental)
    if (modo === "bloco" && /^\s+/.test(linha)) { dados[chave] += (dados[chave] ? " " : "") + linha.trim(); continue; }
    throw new Error(`linha não reconhecida: "${linha}"`);
  }
  return dados;
}

const listarMd = (dir) => {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const n of readdirSync(dir)) {
    const c = join(dir, n);
    if (statSync(c).isDirectory()) out.push(...listarMd(c));
    else if (n.endsWith(".md")) out.push(c);
  }
  return out;
};

// ---------- 1. Estrutura ----------
const G1 = "estrutura";
const obrigatorios = [
  "CLAUDE.md", "README.md", ".gitignore", ".claude/settings.json", "skills-lock.json",
  "marca/perfil-da-marca.md", "marca/tom-de-voz.md", "marca/brandbook/00-indice-e-status.md",
  "documentacao/diagnostico.md", "documentacao/arquitetura.md", "documentacao/agentes.md", "documentacao/economia-de-tokens.md",
  "documentacao/catalogo-de-skills.md", "documentacao/diretrizes-de-producao.md", "documentacao/guia-de-instalacao.md",
  "documentacao/formatos-redes-sociais.md", "documentacao/autoaprendizado.md",
  "ferramentas/formatos.json", "ferramentas/novo-projeto.mjs", "ferramentas/exportar-design.mjs", "ferramentas/validar-midia.mjs",
  "ferramentas/verificar-design.mjs", "ferramentas/verificar-motion.mjs", "ferramentas/aprender.mjs",
  "projetos/.gitkeep",
];
const diretorios = [
  ".claude/agents/estrategia", ".claude/agents/criacao", ".claude/agents/producao", ".claude/agents/qualidade", ".claude/agents/orquestracao",
  "marca/brandbook", "marca/identidade-visual", "marca/logotipos", "marca/tipografia", "marca/cores", "marca/referencias",
  "fluxos/post-social", "fluxos/carrossel", "fluxos/campanha", "fluxos/motion-graphics", "fluxos/publicidade-3d", "fluxos/video-institucional",
  "modelos/briefing", "modelos/briefing-criativo", "modelos/storyboard", "modelos/checklist-qualidade", "modelos/entrega", "modelos/estado-do-projeto",
  "producao/recursos", "producao/imagens", "producao/audio", "producao/videos", "producao/modelos-3d", "producao/renderizacoes",
  "projetos", "documentacao", "ferramentas", "aprendizado",
];
for (const f of obrigatorios) existsSync(p(f)) ? ok(G1, `arquivo ${f}`) : erro(G1, `arquivo obrigatório ausente: ${f}`);
for (const d of diretorios) existsSync(p(d)) && statSync(p(d)).isDirectory() ? ok(G1, `diretório ${d}`) : erro(G1, `diretório ausente: ${d}`);
for (const f of ["post-social", "carrossel", "campanha", "motion-graphics", "publicidade-3d", "video-institucional"]) {
  existsSync(p("fluxos", f, "README.md")) ? ok(G1, `fluxo ${f}`) : erro(G1, `fluxo sem README: ${f}`);
}
const modelosObrig = ["briefing/briefing.md", "briefing/research.md", "briefing/strategy.md", "briefing-criativo/copy.md", "briefing-criativo/creative-concept.md", "briefing-criativo/art-direction.md", "briefing-criativo/brief-producao.md", "briefing-criativo/production-plan.md", "storyboard/storyboard.md", "checklist-qualidade/qa-report.md", "checklist-qualidade/checklist.md", "entrega/relatorio-de-entrega.md", "estado-do-projeto/estado.md"];
for (const m of modelosObrig) existsSync(p("modelos", m)) ? ok(G1, `modelo ${m}`) : erro(G1, `modelo ausente: modelos/${m}`);

// Nomes de diretórios criados pelo estúdio: pt-BR, kebab-case, sem acento
const G1b = "nomenclatura";
const dirsEstudio = ["marca", "fluxos", "modelos", "producao", "projetos", "documentacao", "ferramentas", ".claude/agents"];
const excecoes = new Set(["node_modules", ".git", ".hyperframes", ".cache"]); // caches de ferramentas, ignorados pelo git
function checarNomes(dir) {
  if (!existsSync(dir)) return;
  for (const n of readdirSync(dir)) {
    const c = join(dir, n);
    if (!statSync(c).isDirectory() || excecoes.has(n)) continue;
    if (relative(raiz, c).startsWith("projetos/") && relative(raiz, c).split("/").length > 2) continue; // conteúdo de projeto (ex.: projetos HyperFrames)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)) erro(G1b, `diretório fora do padrão kebab-case sem acento: ${relative(raiz, c)}`);
    checarNomes(c);
  }
}
dirsEstudio.forEach((d) => checarNomes(p(d)));
if (!resultados.some((r) => r.grupo === G1b)) ok(G1b, "todos os diretórios do estúdio em kebab-case sem acento");

// ---------- 2. Skills ----------
const G2 = "skills";
const dirSkills = p(".claude/skills");
const skillsLocais = new Set(readdirSync(dirSkills).filter((d) => statSync(join(dirSkills, d)).isDirectory()));
const proprias = ["orquestracao-criativa", "sistema-de-marca", "estrategia-de-conteudo", "redacao-publicitaria", "direcao-de-arte", "design-grafico", "motion-design", "producao-3d", "producao-de-video", "controle-de-qualidade"];
const secoesProprias = [/##\s+Quando usar/i, /fluxo|pipeline|etapas|processo/i, /crit[eé]rios de qualidade/i, /skills externas relacionadas|refer[eê]ncias/i];

for (const s of skillsLocais) {
  const arq = join(dirSkills, s, "SKILL.md");
  if (!existsSync(arq)) { erro(G2, `${s}: sem SKILL.md`); continue; }
  const txt = readFileSync(arq, "utf8");
  let fm;
  try { fm = frontmatter(txt); } catch (e) { erro(G2, `${s}: frontmatter inválido (${e.message})`); continue; }
  if (!fm) { erro(G2, `${s}: SKILL.md sem frontmatter`); continue; }
  if (fm.name && fm.name !== s) aviso(G2, `${s}: name "${fm.name}" difere do diretório`);
  if (!fm.description) erro(G2, `${s}: sem description`);
  const tam = (fm.description || "").length + (fm.when_to_use || "").length;
  if (tam > 1536) aviso(G2, `${s}: description + when_to_use = ${tam} caracteres (> 1.536, será truncado)`);
  if (proprias.includes(s)) {
    const faltam = secoesProprias.filter((r) => !r.test(txt));
    faltam.length ? erro(G2, `${s}: faltam seções obrigatórias (${faltam.map(String).join(", ")})`) : ok(G2, `${s}: frontmatter e seções OK`);
  } else ok(G2, `${s}: frontmatter OK`);
}
for (const s of proprias) if (!skillsLocais.has(s)) erro(G2, `skill própria ausente: ${s}`);

// Lock
const G3 = "skills-lock";
let lock = { skills: {} };
try { lock = JSON.parse(ler("skills-lock.json")); ok(G3, `skills-lock.json válido (versão ${lock.version}, ${Object.keys(lock.skills).length} skills)`); } catch (e) { erro(G3, `skills-lock.json inválido: ${e.message}`); }
for (const [nome, info] of Object.entries(lock.skills || {})) {
  skillsLocais.has(nome) ? ok(G3, `${nome} (${info.source}) presente`) : erro(G3, `${nome} está no lock mas não em .claude/skills`);
}
const esperadasSocial = ["brand-profile", "voice-builder", "writing-style-and-tone", "audience-research", "social-strategy", "content-pillars", "goals-and-kpis", "idea-generation-and-ideation", "content-research-and-sourcing", "competitor-analysis", "content-calendar", "campaign-and-launch-planning", "hook-writer", "caption-writer", "linkedin-post-writer", "carousel-writer", "short-form-video-script", "reels-script", "tiktok-script", "cross-platform-repurposing", "image-prompt", "ai-video", "platform-specs-and-validation"];
const esperadasHF = ["hyperframes", "hyperframes-cli", "hyperframes-registry", "media-use", "reverse-any-video", "style-sampling"];
for (const s of [...esperadasSocial, ...esperadasHF]) if (!skillsLocais.has(s)) erro(G3, `skill selecionada não instalada: ${s}`);
if (!skillsLocais.has("impeccable")) erro(G3, "Impeccable ausente");

// Plugin Blender
const G4 = "plugin-blender";
let settings = {};
try { settings = JSON.parse(ler(".claude/settings.json")); ok(G4, "settings.json válido"); } catch (e) { erro(G4, `settings.json inválido: ${e.message}`); }
const pluginId = "blender-agent-skills@blender-agent-skills";
settings.enabledPlugins?.[pluginId] ? ok(G4, `${pluginId} habilitado no projeto`) : erro(G4, `${pluginId} não declarado em enabledPlugins`);
settings.extraKnownMarketplaces?.["blender-agent-skills"] ? ok(G4, "marketplace blender-agent-skills declarado") : erro(G4, "marketplace blender-agent-skills não declarado");
let skillsBlender = new Set();
const cachePlugin = join(homedir(), ".claude/plugins/cache/blender-agent-skills/blender-agent-skills");
if (existsSync(cachePlugin)) {
  const versoes = readdirSync(cachePlugin).sort();
  const v = versoes[versoes.length - 1];
  skillsBlender = new Set(readdirSync(join(cachePlugin, v, "skills")));
  ok(G4, `plugin instalado nesta máquina (v${v}, ${skillsBlender.size} skills)`);
} else {
  aviso(G4, "plugin Blender não instalado nesta máquina (rode os comandos do guia de instalação)");
  const cat = ler("documentacao/catalogo-de-skills.md");
  for (const m of cat.matchAll(/`(blender-[a-z-]+)`/g)) skillsBlender.add(m[1]);
}
const conhecidas = new Set([...skillsLocais, ...skillsBlender]);

// ---------- 3. Agentes ----------
const G5 = "agentes";
const esperados = { "creative-director": "orquestracao", "brand-researcher": "estrategia", "marketing-strategist": "estrategia", copywriter: "criacao", "art-director": "criacao", "graphic-designer": "producao", "motion-director": "producao", "3d-artist": "producao", "creative-qa": "qualidade" };
const nomes = new Map();
const politicaModelo = { copywriter: "opus", "art-director": "opus", "creative-qa": "opus", "brand-researcher": "sonnet", "marketing-strategist": "sonnet", "graphic-designer": "sonnet", "motion-director": "opus", "3d-artist": "sonnet" };
const esforcosValidos = new Set(["low", "medium", "high", "xhigh", "max"]);
const ferramentasValidas = new Set(["Read", "Write", "Edit", "Glob", "Grep", "Bash", "WebSearch", "WebFetch", "Skill", "Agent", "NotebookEdit", "TodoWrite"]);
for (const arq of listarMd(p(".claude/agents"))) {
  const rel = relative(raiz, arq);
  let fm;
  try { fm = frontmatter(readFileSync(arq, "utf8")); } catch (e) { erro(G5, `${rel}: frontmatter inválido (${e.message})`); continue; }
  if (!fm) { erro(G5, `${rel}: sem frontmatter`); continue; }
  if (!fm.name || !fm.description) { erro(G5, `${rel}: name e description são obrigatórios`); continue; }
  if (fm.name.includes(":") || fm.name.startsWith("-")) erro(G5, `${rel}: name inválido`);
  if (nomes.has(fm.name)) erro(G5, `name duplicado "${fm.name}": ${rel} e ${nomes.get(fm.name)}`);
  nomes.set(fm.name, rel);
  if (esperados[fm.name]) {
    const pasta = rel.split("/")[2];
    if (pasta !== esperados[fm.name]) erro(G5, `${fm.name} deveria estar em .claude/agents/${esperados[fm.name]}/`);
    const corpo = readFileSync(arq, "utf8");
    const secoes = fm.name === "creative-director" ? [/Responsabilidades/, /Limites/] : [/Responsabilidades/, /Entradas/, /Saídas/, /Skills relacionadas/, /Processo/, /Critérios de qualidade/, /Limites de atuação/];
    const faltam = secoes.filter((r) => !r.test(corpo));
    if (faltam.length) erro(G5, `${fm.name}: faltam seções ${faltam.map(String).join(", ")}`);
    const tools = typeof fm.tools === "string" ? fm.tools.split(",").map((t) => t.trim()) : fm.tools || [];
    if (fm.name !== "creative-director") {
      if (tools.includes("Agent")) erro(G5, `${fm.name}: especialistas não devem ter a ferramenta Agent (sem cadeia de coordenação)`);
      for (const t of tools) if (!ferramentasValidas.has(t)) aviso(G5, `${fm.name}: ferramenta desconhecida "${t}"`);
    }
    if (fm.name === "creative-qa" && tools.includes("Edit")) erro(G5, "creative-qa não deve ter Edit (QA não corrige)");
    for (const s of fm.skills || []) conhecidas.has(s) ? null : erro(G5, `${fm.name}: skill pré-carregada inexistente "${s}"`);
    // Modelo e esforço por agente (economia de tokens; ver documentacao/economia-de-tokens.md)
    if (fm.name !== "creative-director") {
      if (!fm.model || fm.model === "inherit") aviso(G5, `${fm.name}: sem model próprio (herda o modelo da conversa principal; ver economia-de-tokens.md)`);
      else if (politicaModelo[fm.name] && fm.model !== politicaModelo[fm.name]) aviso(G5, `${fm.name}: model "${fm.model}" difere da política (${politicaModelo[fm.name]}); registre a medição que justifica`);
      if (fm.effort && !esforcosValidos.has(fm.effort)) erro(G5, `${fm.name}: effort inválido "${fm.effort}"`);
      if (!fm.effort) aviso(G5, `${fm.name}: sem effort definido`);
    }
    if (!faltam.length) ok(G5, `${fm.name} OK (${rel})`);
  }
}
for (const n of Object.keys(esperados)) if (!nomes.has(n)) erro(G5, `agente ausente: ${n}`);

// ---------- 4. Referências ----------
const G6 = "referencias";
const arquivosProprios = [
  "CLAUDE.md", "README.md",
  ...listarMd(p("documentacao")).map((f) => relative(raiz, f)),
  ...listarMd(p("fluxos")).map((f) => relative(raiz, f)),
  ...listarMd(p(".claude/agents")).filter((f) => !/impeccable-/.test(f)).map((f) => relative(raiz, f)),
  ...proprias.map((s) => `.claude/skills/${s}/SKILL.md`),
].filter((f) => existsSync(p(f)));
let refsOk = 0;
for (const f of arquivosProprios) {
  const txt = ler(f);
  // caminhos do repositório citados entre crases
  for (const m of txt.matchAll(/`((?:ferramentas|modelos|fluxos|marca|documentacao|producao|\.claude)\/[^`\s]*)`/g)) {
    let alvo = m[1].replace(/[.,;:]$/, "");
    if (/[<>{}*]|AAAA|NNN/.test(alvo)) continue; // placeholders
    alvo = alvo.replace(/#.*$/, "").replace(/\/$/, ""); // âncoras de seção não fazem parte do caminho
    if (/^producao\/(arquivos-fonte|renderizacoes\/3d|recursos\/(audio|LICENCAS\.md))/.test(alvo)) continue; // caminhos relativos ao projeto
    if (alvo.startsWith(".claude/skills/") && !proprias.some((s) => alvo.startsWith(`.claude/skills/${s}`))) { if (!existsSync(p(alvo))) aviso(G6, `${f}: caminho de skill externa não encontrado ${alvo}`); continue; }
    existsSync(p(alvo)) ? refsOk++ : erro(G6, `${f}: referência quebrada \`${alvo}\``);
  }
  // links markdown relativos
  for (const m of txt.matchAll(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g)) {
    const alvo = join(dirname(p(f)), m[1].split("#")[0]);
    existsSync(alvo) ? refsOk++ : erro(G6, `${f}: link quebrado (${m[1]})`);
  }
}
ok(G6, `${refsOk} referências a arquivos verificadas`);

// Skills citadas nas seções "Skills externas relacionadas" das skills próprias e "Skills relacionadas" dos agentes
const G7 = "referencias-skills";
const fontesSkills = [...proprias.map((s) => `.claude/skills/${s}/SKILL.md`), ...listarMd(p(".claude/agents")).filter((f) => !/impeccable-/.test(f)).map((f) => relative(raiz, f))];
let citadas = 0;
for (const f of fontesSkills) {
  const txt = ler(f);
  const secao = txt.match(/##\s+(Skills externas relacionadas|Skills relacionadas)[\s\S]*?(?=\n## |$)/);
  if (!secao) continue;
  for (const m of secao[0].matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)*)`/g)) {
    const nome = m[1];
    if (["blender-agent-skills", "check", "critique", "audit", "animate", "colorize", "typeset", "layout", "bolder", "quieter", "polish", "foundations"].includes(nome)) continue;
    citadas++;
    if (!conhecidas.has(nome)) erro(G7, `${f}: skill citada não existe: ${nome}`);
  }
}
ok(G7, `${citadas} citações de skills verificadas`);

// ---------- 5. Configuração, formatos, gitignore, segredos ----------
const G8 = "configuracao";
try {
  const fmts = JSON.parse(ler("ferramentas/formatos.json"));
  const n = Object.keys(fmts.formatos).length;
  for (const [id, f] of Object.entries(fmts.formatos)) for (const c of ["tipo", "largura", "altura", "proporcao", "extensoes", "fonte"]) if (f[c] == null) erro(G8, `formato ${id} sem campo ${c}`);
  const dias = Math.floor((Date.now() - Date.parse(fmts.verificado_em)) / 86400000);
  ok(G8, `formatos.json válido (${n} formatos, verificado há ${dias} dia(s))`);
  if (dias > 90) aviso(G8, "especificações de formato verificadas há mais de 90 dias");
} catch (e) { erro(G8, `formatos.json inválido: ${e.message}`); }
const gi = ler(".gitignore");
for (const padrao of [".env", "node_modules/", "*.blend1", ".cache/"]) gi.includes(padrao) ? ok(G8, `.gitignore cobre ${padrao}`) : erro(G8, `.gitignore não cobre ${padrao}`);
existsSync(p(".claude/settings.local.json")) ? ok(G8, "hooks do Impeccable preservados (.claude/settings.local.json)") : aviso(G8, "settings.local.json ausente");

const G9 = "segredos";
let rastreados = [];
try { rastreados = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { cwd: raiz, encoding: "utf8" }).split("\n").filter(Boolean); } catch { aviso(G9, "git indisponível; varredura de segredos ignorada"); }
const padroes = [/sk-ant-[A-Za-z0-9_-]{20,}/, /sk-[A-Za-z0-9]{32,}/, /AKIA[0-9A-Z]{16}/, /gh[pousr]_[A-Za-z0-9]{36}/, /-----BEGIN (RSA |EC )?PRIVATE KEY-----/, /xox[baprs]-[A-Za-z0-9-]{10,}/];
let achados = 0;
for (const f of rastreados) {
  if (/\.(png|jpe?g|mp4|mp3|wav|pdf|blend|woff2?|ttf|otf|ico|gif|webp|bin|exe)$/i.test(f) || !existsSync(p(f)) || statSync(p(f)).size > 2e6) continue;
  const txt = readFileSync(p(f), "utf8");
  for (const r of padroes) if (r.test(txt)) { erro(G9, `possível credencial em ${f} (${r})`); achados++; }
  if (/(^|\/)\.env(\.|$)/.test(f) && !f.endsWith(".env.exemplo")) { erro(G9, `arquivo de ambiente rastreável: ${f}`); achados++; }
}
if (!achados) ok(G9, `${rastreados.length} arquivos varridos, nenhuma credencial encontrada`);

// ---------- 5b. Aprendizado (memória curta dos agentes) ----------
// Orçamento fixo para o aprendizado não inflar tokens: ver documentacao/autoaprendizado.md.
const G11 = "aprendizado";
const MAX_REGRAS = 12, MAX_BYTES = 2048;
for (const a of ["brand-researcher", "marketing-strategist", "copywriter", "art-director", "graphic-designer", "motion-director", "3d-artist", "creative-qa"]) {
  const f = `aprendizado/${a}.md`;
  if (!existsSync(p(f))) { erro(G11, `memória ausente: ${f}`); continue; }
  const txt = ler(f);
  const n = txt.split("\n").filter((l) => l.startsWith("- ")).length;
  const bytes = Buffer.byteLength(txt);
  if (n > MAX_REGRAS || bytes > MAX_BYTES) erro(G11, `${f}: ${n} regras, ${bytes} bytes (limite ${MAX_REGRAS} regras / ${MAX_BYTES} bytes). Aposente ou automatize regras.`);
  else ok(G11, `${f}: ${n}/${MAX_REGRAS} regras, ${bytes}/${MAX_BYTES} bytes`);
  const agente = listarMd(p(".claude/agents")).find((x) => x.endsWith(`/${a}.md`));
  if (agente && !readFileSync(agente, "utf8").includes(f)) erro(G11, `${a}: o agente não lê ${f} (seção Entradas)`);
}

// ---------- 6. Dependências ----------
const G10 = "dependencias";
if (!args.includes("--sem-dependencias")) {
  const versao = (cmd, a = ["--version"]) => { try { return execFileSync(cmd, a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).split("\n")[0].trim(); } catch { return null; } };
  const nodeV = process.versions.node.split(".").map(Number);
  nodeV[0] > 22 || (nodeV[0] === 22 && nodeV[1] >= 20) ? ok(G10, `Node.js ${process.versions.node} (≥ 22.20)`) : erro(G10, `Node.js ${process.versions.node} < 22.20 (CLI skills e HyperFrames)`);
  const ff = versao("ffmpeg", ["-version"]); ff ? ok(G10, ff.slice(0, 40)) : erro(G10, "FFmpeg ausente (necessário para HyperFrames e validação)");
  const fp = versao("ffprobe", ["-version"]); fp ? ok(G10, "ffprobe disponível") : erro(G10, "ffprobe ausente");
  const cl = versao("claude"); cl ? ok(G10, `Claude Code ${cl}`) : aviso(G10, "CLI claude não encontrado no PATH");
  try { execFileSync(process.execPath, ["-e", "require('playwright')"], { stdio: "ignore" }); ok(G10, "Playwright disponível (export de design)"); } catch { aviso(G10, "Playwright não encontrado (exportar-design.mjs não funcionará)"); }
  const chrome = ["google-chrome", "chromium", "chromium-browser"].map((c) => versao(c)).find(Boolean);
  chrome ? ok(G10, chrome) : aviso(G10, "Chrome/Chromium não encontrado no PATH (HyperFrames pode baixar o próprio)");
  const bl = versao(process.env.BLENDER_EXE || "blender");
  if (bl) {
    const m = bl.match(/Blender (\d+)\.(\d+)/);
    m && (+m[1] > 5 || (+m[1] === 5 && +m[2] >= 2)) ? ok(G10, bl) : erro(G10, `${bl} — Blender Agent Skills exige 5.2+`);
  } else aviso(G10, "Blender não instalado — produção 3D indisponível nesta máquina (ver guia de instalação)");
}

// ---------- Relatório ----------
const erros = resultados.filter((r) => r.nivel === "erro");
const avisos = resultados.filter((r) => r.nivel === "aviso");
if (args.includes("--json")) {
  console.log(JSON.stringify({ erros: erros.length, avisos: avisos.length, resultados }, null, 2));
} else {
  const grupos = [...new Set(resultados.map((r) => r.grupo))];
  for (const g of grupos) {
    const rs = resultados.filter((r) => r.grupo === g);
    const e = rs.filter((r) => r.nivel === "erro").length;
    const a = rs.filter((r) => r.nivel === "aviso").length;
    console.log(`${e ? "✗" : a ? "!" : "✓"} ${g}: ${rs.filter((r) => r.nivel === "ok").length} ok, ${e} erro(s), ${a} aviso(s)`);
    for (const r of rs) if (r.nivel !== "ok") console.log(`    ${r.nivel.toUpperCase()}: ${r.msg}`);
  }
  console.log(`\nResultado: ${erros.length} erro(s), ${avisos.length} aviso(s).`);
}
process.exit(erros.length ? 1 : 0);
