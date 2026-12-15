#!/usr/bin/env node
// Mede o consumo de tokens do estúdio a partir das transcrições locais do Claude Code.
// Soma o uso de cada resposta do modelo por agente (diretor e subagentes) e por modelo,
// e estima o custo em US$ pelo preço de tabela da API (estimativa: num plano de assinatura
// o custo real é outro, mas a proporção entre agentes e modelos é a mesma).
//
// Uso:
//   node ferramentas/medir-tokens.mjs [--desde AAAA-MM-DD] [--ate AAAA-MM-DD]
//        [--sessao <id>] [--dir <pasta de transcrições>] [--json]
//
// Por padrão lê ~/.claude/projects/<caminho-do-repo-com-hífens>/ (todas as sessões deste repositório).
// Para medir uma publicação: rode a campanha numa sessão nova e passe --sessao <id> (o nome do
// arquivo .jsonl), ou use --desde/--ate com o horário da rodada.
// Saída: 0 = ok · 1 = nenhuma transcrição encontrada.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const json = args.includes("--json");
const desde = opt("--desde") ? new Date(opt("--desde")) : null;
const ate = opt("--ate") ? new Date(`${opt("--ate")}T23:59:59.999`) : null;
const sessao = opt("--sessao");
const dir = opt("--dir") ?? join(homedir(), ".claude", "projects", raiz.replace(/[^A-Za-z0-9]/g, "-"));

// Preço de tabela por milhão de tokens (US$): entrada, saída, leitura de cache, escrita de cache (5 min).
// Atualize aqui quando os preços mudarem.
const PRECOS = [
  [/opus-5-5/, { in: 4, out: 20, cr: 0.2, cw: 5 }],
  [/opus/, { in: 5, out: 25, cr: 0.5, cw: 6.25 }],
  [/sonnet-5-5/, { in: 2, out: 10, cr: 0.1, cw: 2.5 }],
  [/sonnet/, { in: 3, out: 15, cr: 0.3, cw: 3.75 }],
  [/haiku-5-5/, { in: 0.1, out: 0.5, cr: 0.01, cw: 0.125 }],
  [/haiku/, { in: 1, out: 5, cr: 0.1, cw: 1.25 }],
];
const preco = (modelo) => PRECOS.find(([re]) => re.test(modelo ?? ""))?.[1];

if (!existsSync(dir)) {
  console.error(`Nenhuma transcrição em ${dir}. Use --dir para indicar a pasta.`);
  process.exit(1);
}

const arquivos = [];
(function varrer(d) {
  for (const n of readdirSync(d)) {
    const c = join(d, n);
    if (statSync(c).isDirectory()) varrer(c);
    else if (n.endsWith(".jsonl")) arquivos.push(c);
  }
})(dir);

const linhas = (f) => readFileSync(f, "utf8").split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

// 1. Mapa agentId -> tipo de agente, a partir das chamadas da ferramenta Agent/Task na conversa principal.
const tipoPorToolUse = new Map();
const tipoPorAgente = new Map();
for (const f of arquivos) {
  for (const e of linhas(f)) {
    for (const b of Array.isArray(e.message?.content) ? e.message.content : []) {
      if (b.type === "tool_use" && b.input?.subagent_type) tipoPorToolUse.set(b.id, b.input.subagent_type);
      if (b.type === "tool_result" && e.toolUseResult?.agentId && tipoPorToolUse.has(b.tool_use_id))
        tipoPorAgente.set(e.toolUseResult.agentId, tipoPorToolUse.get(b.tool_use_id));
    }
  }
}
const tipoDoArquivo = (f) => {
  const m = basename(f).match(/^agent-(.+)\.jsonl$/);
  if (!m) return null;
  const meta = join(dirname(f), `agent-${m[1]}.meta.json`);
  if (existsSync(meta)) { try { const t = JSON.parse(readFileSync(meta, "utf8")).agentType; if (t) return t; } catch {} }
  return tipoPorAgente.get(m[1]) ?? "subagente (tipo desconhecido)";
};

// 2. Uso por resposta (deduplicado por id da mensagem: a transcrição repete a mesma resposta em vários blocos).
const respostas = new Map();
for (const f of arquivos) {
  const tipoArq = tipoDoArquivo(f);
  for (const e of linhas(f)) {
    const u = e.message?.usage;
    if (e.type !== "assistant" || !u) continue;
    if (sessao && e.sessionId !== sessao && !f.includes(sessao)) continue;
    const t = e.timestamp ? new Date(e.timestamp) : null;
    if ((desde && t && t < desde) || (ate && t && t > ate)) continue;
    const agente = tipoArq ?? (e.isSidechain ? tipoPorAgente.get(e.agentId) ?? "subagente (tipo desconhecido)" : "diretor (conversa principal)");
    respostas.set(e.message.id ?? e.uuid, { agente, modelo: e.message.model ?? "?", u });
  }
}

const somar = (chave) => {
  const m = new Map();
  for (const r of respostas.values()) {
    const k = chave(r);
    const a = m.get(k) ?? { respostas: 0, entrada: 0, cacheEscrita: 0, cacheLeitura: 0, saida: 0, custo: 0, semPreco: false };
    const u = r.u;
    const i = u.input_tokens ?? 0, cw = u.cache_creation_input_tokens ?? 0, cr = u.cache_read_input_tokens ?? 0, o = u.output_tokens ?? 0;
    a.respostas++; a.entrada += i; a.cacheEscrita += cw; a.cacheLeitura += cr; a.saida += o;
    const p = preco(r.modelo);
    if (p) a.custo += (i * p.in + o * p.out + cr * p.cr + cw * p.cw) / 1e6; else a.semPreco = true;
    m.set(k, a);
  }
  return [...m.entries()].sort((x, y) => y[1].custo - x[1].custo);
};

const porAgente = somar((r) => r.agente);
const porModelo = somar((r) => r.modelo);
const total = somar(() => "total")[0]?.[1];

if (!total) { console.error("Nenhuma resposta encontrada com esses filtros."); process.exit(1); }

if (json) {
  console.log(JSON.stringify({ dir, filtros: { desde: opt("--desde"), ate: opt("--ate"), sessao }, total, porAgente: Object.fromEntries(porAgente), porModelo: Object.fromEntries(porModelo) }, null, 2));
  process.exit(0);
}

const n = (x) => x.toLocaleString("pt-BR");
const usd = (x, sem) => `US$ ${x.toFixed(2)}${sem ? "*" : ""}`;
const tabela = (titulo, linhasT) => {
  console.log(`\n${titulo}\n`);
  console.log("| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |");
  console.log("|---|---:|---:|---:|---:|---:|---:|---:|");
  for (const [k, a] of linhasT)
    console.log(`| ${k} | ${n(a.respostas)} | ${n(a.entrada)} | ${n(a.cacheEscrita)} | ${n(a.cacheLeitura)} | ${n(a.saida)} | ${usd(a.custo, a.semPreco)} | ${total.custo ? ((100 * a.custo) / total.custo).toFixed(1) : "0"}% |`);
};

console.log(`# Consumo de tokens\n\nTranscrições: ${dir}${sessao ? ` · sessão ${sessao}` : ""}${desde ? ` · desde ${opt("--desde")}` : ""}${ate ? ` · até ${opt("--ate")}` : ""}`);
tabela("## Por agente", porAgente);
tabela("## Por modelo", porModelo);
console.log(`\nTotal: ${n(total.entrada + total.cacheEscrita + total.cacheLeitura + total.saida)} tokens · ${usd(total.custo, total.semPreco)} (preço de tabela da API; * = modelo sem preço cadastrado)`);
