#!/usr/bin/env node
// Cria a pasta de um novo projeto/campanha com estrutura padrão, estado e modelos.
// Uso: node ferramentas/novo-projeto.mjs "<slug ou título>" [--titulo "Título legível"] [--ano 2026]
// Resultado: projetos/AAAA-NNN-slug/

import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opc = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const entrada = args.find((a, i) => !a.startsWith("--") && !["--titulo", "--ano"].includes(args[i - 1]));
if (!entrada) {
  console.error('Uso: node ferramentas/novo-projeto.mjs "<slug ou título>" [--titulo "Título"] [--ano AAAA]');
  process.exit(2);
}

const slug = entrada
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60);
if (!slug) {
  console.error("Slug inválido.");
  process.exit(2);
}

const ano = opc("--ano") || String(new Date().getFullYear());
const pastaProjetos = join(raiz, "projetos");
mkdirSync(pastaProjetos, { recursive: true });
const existentes = readdirSync(pastaProjetos).filter((d) => d.startsWith(`${ano}-`));
const proximo = existentes.map((d) => parseInt(d.split("-")[1], 10)).filter((n) => !isNaN(n)).reduce((a, b) => Math.max(a, b), 0) + 1;
const id = `${ano}-${String(proximo).padStart(3, "0")}-${slug}`;
const base = join(pastaProjetos, id);
if (existsSync(base)) {
  console.error(`Já existe: ${base}`);
  process.exit(1);
}

const titulo = opc("--titulo") || entrada;
const data = new Date().toISOString().slice(0, 10);

const pastas = [
  "briefing",
  "estrategia",
  "criacao",
  "producao/recursos",
  "producao/recursos/audio",
  "producao/arquivos-fonte/design",
  "producao/arquivos-fonte/motion",
  "producao/arquivos-fonte/3d",
  "producao/renderizacoes",
  "qualidade",
  "entrega/finais",
  "entrega/legendas",
];
for (const p of pastas) mkdirSync(join(base, p), { recursive: true });
writeFileSync(join(base, "producao/renderizacoes/.gitkeep"), "");
writeFileSync(
  join(base, "producao/renderizacoes/LEIAME.md"),
  "# Renderizações de trabalho\n\nArquivos desta pasta não são versionados (ver `.gitignore`). Versões aprovadas pelo QA são copiadas para `entrega/finais/`.\n"
);
writeFileSync(join(base, "entrega/finais/.gitkeep"), "");
writeFileSync(join(base, "entrega/legendas/.gitkeep"), "");

const modelos = join(raiz, "modelos");
const copias = [
  ["estado-do-projeto/estado.md", "estado.md"],
  ["briefing/briefing.md", "briefing/briefing.md"],
  ["briefing/research.md", "estrategia/research.md"],
  ["briefing/strategy.md", "estrategia/strategy.md"],
  ["briefing-criativo/copy.md", "criacao/copy.md"],
  ["briefing-criativo/creative-concept.md", "criacao/creative-concept.md"],
  ["briefing-criativo/art-direction.md", "criacao/art-direction.md"],
  ["briefing-criativo/brief-producao.md", "criacao/brief-producao.md"],
  ["briefing-criativo/production-plan.md", "production-plan.md"],
  ["checklist-qualidade/qa-report.md", "qualidade/qa-report.md"],
  ["checklist-qualidade/checklist.md", "qualidade/checklist.md"],
  ["entrega/relatorio-de-entrega.md", "entrega/relatorio-de-entrega.md"],
];
for (const [de, para] of copias) {
  const txt = readFileSync(join(modelos, de), "utf8").replaceAll("{{ID}}", id).replaceAll("{{TITULO}}", titulo).replaceAll("{{DATA}}", data);
  writeFileSync(join(base, para), txt);
}
writeFileSync(
  join(base, "producao/recursos/LICENCAS.md"),
  `# Licenças dos assets — ${id}\n\n| Asset | Tipo | Origem / autor | Licença | Link | Onde é usado |\n|---|---|---|---|---|---|\n`
);

console.log(id);
console.log(`Projeto criado em projetos/${id}/`);
