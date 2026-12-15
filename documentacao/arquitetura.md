# Arquitetura do AI Creative Studio

## Visão geral

```
                         ┌──────────────────────────────┐
   Usuário  ◄──────────► │  Creative Director           │  conversa principal
                         │  (CLAUDE.md + skill          │  única que aciona subagentes
                         │   orquestracao-criativa)     │
                         └──────────────┬───────────────┘
                                        │ Agent tool (tarefas autocontidas)
        ┌───────────────┬───────────────┼───────────────┬────────────────┐
        ▼               ▼               ▼               ▼                ▼
   ESTRATÉGIA        CRIAÇÃO         PRODUÇÃO        PRODUÇÃO         QUALIDADE
   brand-researcher  copywriter      graphic-designer motion-director  creative-qa
   marketing-        art-director                     3d-artist
   strategist
        │               │               │               │                │
        ▼               ▼               ▼               ▼                ▼
   skills próprias (camada do estúdio) ──► skills externas (especialistas)
   sistema-de-marca, estrategia-de-conteudo, redacao-publicitaria, direcao-de-arte,
   design-grafico, motion-design, producao-3d, producao-de-video, controle-de-qualidade
        │
        ▼
   Social Media Skills (23) · HyperFrames (6) · Blender Agent Skills (28) · Impeccable
        │
        ▼
   Ferramentas: HTML/CSS + Playwright · HyperFrames CLI + GSAP · Blender 5.2+ · FFmpeg
```

## Princípios

1. **Um orquestrador, sem cadeias.** Só o Creative Director aciona subagentes; nenhum especialista tem a ferramenta `Agent`. Isso evita "gerentes de gerentes" e mantém o estado em um lugar.
2. **Responsabilidade única.** Cada tipo de trabalho tem um dono (tabela em `agentes.md`). O QA avalia mas não corrige.
3. **Camadas de skills.** Skills próprias padronizam o *como o estúdio trabalha* e apontam para skills externas, que trazem o *conhecimento técnico*. Não duplicamos conteúdo externo.
4. **Estado em arquivo.** Cada projeto tem `estado.md`; a conversa pode ser perdida sem perder a campanha.
5. **Fonte editável sempre.** Design em HTML/CSS, motion em HyperFrames, 3D em script `bpy` + `.blend`. Renderizações são derivadas.
6. **Verdade antes de criatividade.** Etiquetas `CONFIRMADO` / `HIPÓTESE` / `PENDENTE` / `RECOMENDAÇÃO` / `APROVADO` em tudo que afirma algo sobre a empresa.
7. **Humano no fim.** Produção autônoma; aprovação humana só na entrega final; publicação apenas com pedido explícito.

## Componentes e onde ficam

| Componente | Local | Observação |
|---|---|---|
| Regras globais | `CLAUDE.md` | Carregado em toda sessão |
| Agentes do estúdio | `.claude/agents/{orquestracao,estrategia,criacao,producao,qualidade}/` | Subpastas são organizacionais; a identidade vem do `name` |
| Agentes do Impeccable | `.claude/agents/impeccable-*.md` | Pré-existentes, não alterados |
| Skills próprias | `.claude/skills/<nome-em-portugues>/SKILL.md` | 10 skills |
| Skills externas (cópia) | `.claude/skills/<nome-original>/` | Registradas em `skills-lock.json` |
| Plugin Blender | `.claude/settings.json` (`enabledPlugins`) | Instalado no cache de plugins de cada máquina |
| Configuração compartilhada | `.claude/settings.json` | Permissões, marketplace e plugin |
| Hooks do Impeccable | `.claude/settings.local.json` | Pré-existente |
| Marca | `marca/` | Perfil, tom de voz, brandbook, assets oficiais |
| Fluxos | `fluxos/<tipo>/README.md` | Especializações do pipeline |
| Modelos | `modelos/` | Copiados por `novo-projeto.mjs` |
| Ferramentas | `ferramentas/` | Scripts Node (criação, export, validação) |
| Biblioteca compartilhada | `producao/` | Assets reutilizáveis entre projetos |
| Projetos | `projetos/AAAA-NNN-slug/` | Um diretório por campanha |
| Aprendizado | `aprendizado/` | Memória curta por agente (máx. 12 regras / 2 KB), histórico de notas e lições candidatas; ver `autoaprendizado.md` |

## Pipeline

Ver skill `orquestracao-criativa`. Resumo:

| Etapa | Agentes | Saída |
|---|---|---|
| 1 Briefing | Creative Director | `briefing/briefing.md` |
| 2 Pesquisa e estratégia | brand-researcher → marketing-strategist | `estrategia/research.md`, `estrategia/strategy.md` |
| 3 Criação | copywriter ∥ art-director | `criacao/copy.md`, `creative-concept.md`, `art-direction.md`, `tokens.css` |
| 4 Plano | Creative Director | `production-plan.md` |
| 5 Produção | graphic-designer ∥ motion-director (← 3d-artist) | pasta `producao/` do projeto |
| 6 QA (≤ 2 ciclos) | creative-qa → correções → creative-qa | `qualidade/qa-report.md` |
| 7 Entrega | Creative Director | `entrega/…` + aprovação humana |

## Decisões registradas

| Decisão | Motivo |
|---|---|
| Creative Director como conversa principal (não `agent` em settings) | Usar `agent` substitui todo o system prompt padrão do Claude Code; a conversa principal mantém as capacidades e lê `CLAUDE.md`. Para quem quiser, `claude --agent creative-director` funciona. |
| Skill extra `orquestracao-criativa` | Concentra o protocolo do orquestrador num só lugar, reutilizado pelo `CLAUDE.md` e pelo agente `creative-director` (sem duplicação). |
| Skills externas em escopo de projeto, por cópia | Versionadas e idênticas para toda a equipe; `skills-lock.json` permite restaurar/atualizar. |
| Blender via plugin de projeto | Método oficial do repositório; evita duas cópias das 28 skills. |
| GSAP local por projeto | Render determinístico/offline; sem dependências globais. |
| Design gráfico em HTML/CSS | Fonte em texto, editável por agentes, tokens compartilhados com motion (HyperFrames também é HTML). |
| Nomes de artefatos (`briefing.md`, `research.md`…) em inglês | Pedido explícito da especificação; pastas e documentação em português. |

## Extensibilidade

Para adicionar uma nova especialidade (landing pages, apresentações, e-mail, materiais comerciais):

1. **Agente** (se houver um tipo novo de trabalho): `.claude/agents/<camada>/<nome>.md` seguindo o padrão (Responsabilidades · Entradas · Saídas · Skills · Processo · Critérios · Limites). Sem ferramenta `Agent`.
2. **Skill própria**: `.claude/skills/<nome-em-portugues>/SKILL.md` com *quando usar / não usar*, fluxo, critérios e skills externas relacionadas.
3. **Fluxo**: `fluxos/<nome>/README.md` + linha na tabela de roteamento da `orquestracao-criativa`.
4. **Modelos**, se houver documentos novos: `modelos/<pasta>/`.
5. **Formatos**, se houver: `ferramentas/formatos.json` + `documentacao/formatos-redes-sociais.md`.
6. Registrar em `agentes.md`, `catalogo-de-skills.md` e na lista do validador (`ferramentas/validar-estudio.mjs`); rodar o validador.

Candidatos naturais: `web-designer` + skill `landing-pages` (Impeccable já cobre o craft web), `presentation-designer` (HyperFrames `slideshow` on-demand), `email-marketing`.
