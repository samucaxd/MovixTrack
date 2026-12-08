# Diagnóstico — AI Creative Studio

> Fase 1 · Data: 2026-12-08 · Branch: `claude/wonderful-johnson-7h523t`

## 1. Estado atual do repositório

| Item | Situação |
|---|---|
| Histórico | 3 commits: `Initial commit`, instalação do Impeccable, merge do PR #1 |
| `README.md` | Apenas `# Movix` (sem conteúdo útil; será expandido, preservando o título do projeto) |
| `.claude/skills/impeccable/` | Skill **Impeccable v4.13.2** (launcher `scripts/VERSION` = 0.1.36), instalada como cópia local versionada |
| `.claude/agents/impeccable-*.md` | 5 subagentes auxiliares do Impeccable (asset-producer, documenter, finish-reviewer, manual-edit-applier, motion-reviewer) |
| `.claude/settings.local.json` | Hooks do Impeccable (SessionStart, PostToolUse em Edit/Write, Stop). **Arquivo versionado** — será preservado intacto |
| `.claude/settings.json` | Não existe — será criado (configuração compartilhada do estúdio) |
| `CLAUDE.md`, `.gitignore` | Não existem — serão criados |

**Conclusão:** repositório praticamente vazio, exceto a instalação do Impeccable, que funciona e não deve ser alterada. Nenhum arquivo será apagado.

## 2. Como o Impeccable foi instalado

- Cópia direta em `.claude/skills/impeccable/` (escopo de projeto), com 5 agentes em `.claude/agents/` e hooks em `.claude/settings.local.json`.
- Não há `skills-lock.json`, logo não foi instalado via `npx skills`. Não será reinstalado.
- Os agentes `impeccable-*` ficam na raiz de `.claude/agents/` e não serão movidos (o Impeccable referencia seus agentes pelo `name`, mas mover arquivos de terceiros só traria risco).

## 3. Versões do ambiente

| Ferramenta | Versão | Requisito | Status |
|---|---|---|---|
| Claude Code | 2.1.339 | — | OK (suporta subpastas em `.claude/agents/`, `skills:` em agentes, `when_to_use`) |
| Node.js | v22.23.5 | skills CLI ≥ 22.20; HyperFrames ≥ 22.19 | OK |
| npm / npx | 10.9.9 | — | OK |
| `skills` (CLI npm) | 1.10.1 | — | Disponível via `npx` |
| `hyperframes` (CLI npm) | 0.10.23 | — | Disponível via `npx` |
| FFmpeg | 6.1.1 | HyperFrames exige FFmpeg | OK |
| Chrome | `/usr/bin/google-chrome` + Chromium Playwright em `/opt/pw-browsers` | HyperFrames renderiza em Chrome headless | OK |
| Python | 3.13.18 (também 3.11/3.12) | — | OK |
| Blender | **Não instalado** | Blender Agent Skills exige 5.2 LTS+ | Ver riscos |
| `bpy` (PyPI) | 5.3.0 disponível | Alternativa headless para teste | Usar em venv isolado no scratchpad |

## 4. Rede (ambiente de nuvem atual)

| Destino | Acesso |
|---|---|
| github.com / raw.githubusercontent.com | OK |
| registry.npmjs.org, PyPI | OK |
| code.claude.com (documentação oficial) | OK — documentação consultada |
| hyper-frames.com | **Bloqueado** (403 no proxy) — usado o README oficial do repositório no lugar |
| gsap.com | **Bloqueado** — usada a documentação do pacote npm `gsap` |
| download.blender.org | **Bloqueado** — Blender completo não pode ser baixado aqui |

## 5. Documentação consultada

- Claude Code — Subagents (`code.claude.com/docs/en/sub-agents.md`): campos `name`, `description`, `tools`, `model`, `skills`, `color`, `effort`, `maxTurns` etc.; varredura **recursiva** de `.claude/agents/` (subpastas não alteram o identificador, que vem do `name`).
- Claude Code — Skills (`skills.md`): frontmatter `name`, `description`, `when_to_use` (limite combinado de 1.536 caracteres), `allowed-tools`, `user-invocable`, `disable-model-invocation`.
- Claude Code — Settings (`settings.md`) e `claude plugin` CLI (`marketplace add --scope project`).
- `vercel-labs/skills` (CLI `skills`): escopo de projeto é o padrão; `-a claude-code` instala em `.claude/skills/`; `-s` seleciona skills; `--copy` copia em vez de symlink; registra `skills-lock.json`.
- `social-media-skills/skills` README (106 skills; as 23 selecionadas **existem todas** no catálogo).
- `heygen-com/hyperframes` README: Core Skills = `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`.
- `EL4CTEO/blender-skills` README (v1.4.3, 28 skills, plugin `blender-agent-skills@blender-agent-skills`).

## 6. Decisões de arquitetura

1. **Creative Director = conversa principal.** O papel é declarado no `CLAUDE.md` e o protocolo completo fica numa skill própria adicional, `orquestracao-criativa`. Também há um arquivo `.claude/agents/orquestracao/creative-director.md` para quem quiser rodar `claude --agent creative-director`; ele **não** é definido como agente padrão em `settings.json`, porque isso substituiria inteiramente o system prompt padrão do Claude Code.
2. **Subagentes especializados sem cadeia de coordenação:** só o Creative Director aciona subagentes; os especialistas não recebem a ferramenta `Agent`.
3. **Skills externas em escopo de projeto** (`npx skills add ... -a claude-code --copy`), versionadas no repositório + `skills-lock.json`, para que a equipe receba as mesmas versões.
4. **Blender Agent Skills via plugin declarado no projeto** (`claude plugin marketplace add ... --scope project` + `enabledPlugins` em `.claude/settings.json`). Não instala cópia duplicada em `.claude/skills/`. Cada máquina com Blender instala o plugin uma vez.
5. **GSAP** fica como dependência npm **apenas** dentro de cada projeto de produção (por exemplo `projetos/<id>/producao/arquivos-fonte/motion/`), nunca global.
6. **Arquivos de marca:** as Social Media Skills esperam `brand-profile.md` e `voice.md`. O mapeamento oficial do estúdio é `marca/perfil-da-marca.md` e `marca/tom-de-voz.md` (registrado no `CLAUDE.md`).
7. **Nomes de artefatos de projeto:** os documentos intermediários seguem os nomes pedidos (`briefing.md`, `research.md`, `strategy.md`, `copy.md`, `creative-concept.md`, `art-direction.md`, `production-plan.md`, `qa-report.md`), dentro de pastas em português.

## 7. Riscos e incompatibilidades

| # | Risco | Mitigação |
|---|---|---|
| R1 | Blender não instalado e download bloqueado | Teste com `bpy` 5.3.0 (Blender como módulo Python) num venv no scratchpad, sem alterar o sistema. Documentar instalação do Blender 5.2+ na máquina de produção |
| R2 | `platform-specs-and-validation` é acoplada à API WoopSocial (validação **e publicação**) | Usar apenas as referências de especificação; proibido chamar endpoints de publicação. Validação local feita por `ffprobe`/script próprio na skill `controle-de-qualidade` |
| R3 | Social Media Skills citam skills não instaladas (ex.: `scheduling-and-queue`, geradores de imagem/vídeo) | Documentado no catálogo; agentes instruídos a não instalar nada automaticamente |
| R4 | `image-prompt` / `ai-video` / `media-use` usam serviços pagos (HeyGen, geradores de IA) que exigem API key | Nenhuma credencial inventada; recursos locais (FFmpeg, TTS local quando houver) priorizados; necessidades registradas em `guia-de-instalacao.md` |
| R5 | `skills add` puxa do registro skills.sh, que pode atrasar em relação ao `main` do HyperFrames | Registrar o commit no `skills-lock.json`; `npx hyperframes skills update` documentado como alternativa |
| R6 | Orçamento de descrições de skills (≈1% do contexto) com ~40 skills | Descrições objetivas nas skills próprias; possibilidade de `skillOverrides` documentada |
| R7 | Renderizações pesadas no git | `.gitignore` exclui renders intermediários e previews; finais aprovados ficam em `entrega/finais/` (com aviso sobre Git LFS para arquivos grandes) |
| R8 | `settings.local.json` versionado (normalmente é local) | Preservado como está; não será adicionado ao `.gitignore` para não quebrar os hooks do Impeccable |

## 8. Plano de implementação

| Fase | Entregas |
|---|---|
| 2 — Estrutura | Diretórios em pt-BR, `CLAUDE.md`, `README.md`, `.gitignore`, `.claude/settings.json`, documentação inicial |
| 3 — Skills | 23 Social Media Skills, 6 HyperFrames Core, marketplace Blender (escopo de projeto), verificação do Impeccable, GSAP documentado; `catalogo-de-skills.md` |
| 4 — Agentes | 8 especialistas em `.claude/agents/{estrategia,criacao,producao,qualidade}/` + `orquestracao/creative-director.md` |
| 5 — Skills próprias | 9 skills pedidas + `orquestracao-criativa` |
| 6 — Fluxos e modelos | 6 fluxos em `fluxos/`, modelos em `modelos/`, script de criação de projeto |
| 7 — Marca | Processo de Brand Discovery, brandbook com estado "pendente/hipótese/confirmado" |
| 8 — Validação | Script `ferramentas/validar-estudio.mjs` (estrutura, frontmatter, referências); demo HyperFrames renderizado em MP4; demo Blender via `bpy` |
| 9 — E2E | Campanha de demonstração com dados fictícios identificados |
| 10 — Relatório | README completo e `documentacao/relatorio-final.md` |
