# Plano de produção — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto: `2026-002-teste-tokens-b2-carrossel` · Responsável: Creative Director · Data: 2026-12-15 · **Modo expresso**

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Carrossel "5 sinais" — 6 lâminas | `linkedin-documento-retrato` | 1080×1350, PDF multipágina | `entrega/finais/carrossel-5-sinais-v01.pdf` | graphic-designer | HTML/CSS → Playwright → `exportar-design.mjs --pdf` |
| 1a | PNG por lâmina (prévia/QA) | `linkedin-imagem-retrato` | 1080×1350 | `producao/renderizacoes/…/slide-01..06.png` | graphic-designer | idem |
| 2 | Legenda do post | — | texto | `entrega/legendas/legenda-linkedin-v01.md` | copywriter (texto) / CD (cópia) | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| 3 Criação | `redacao-publicitaria` (carousel-writer, hook-writer, linkedin-post-writer) | Copy lâmina a lâmina + legenda |
| 3 Criação | `direcao-de-arte` | Conceito, tokens e brief de produção |
| 5 Produção | `design-grafico` | Carrossel HTML/CSS → PNG/PDF, piso de densidade e riqueza |
| 6 QA | `controle-de-qualidade` | Rubrica 100 pts + `validar-midia.mjs` |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Node.js + Playwright (Chromium) | pré-instalado | OK (verificado) |
| `ferramentas/exportar-design.mjs`, `ferramentas/validar-midia.mjs` | repositório | OK |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Logo Movix Track (PNG branco/preto, ícone X) | Usuário (2026-12-08) | Marca própria | `marca/logotipos/movix-track/` |
| Inter / JetBrains Mono (woff2) | rsms/inter, JetBrains | SIL OFL 1.1 | `.claude/skills/hyperframes/assets/frame-presets/code-editorial/fonts/` |
| Lufga | — | PENDENTE — não usar | — |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | copy.md (lâminas + legenda) | copywriter | briefing | — |
| 2 | creative-concept, art-direction, tokens.css, brief-producao.md | art-director | copy.md | — |
| 3 | slide-01..06.html, export PNG/PDF, validação | graphic-designer | 2 | — |
| 4 | QA (≤2 ciclos) | creative-qa | 3 | — |

## Riscos de produção

- Lufga sem licença → usar Inter/Inter Display (registrar).
- Sem logo "Movix" isolado → usar Movix Track.
- Tentação de ícone de pin/mapa genérico ("rastreadora") → proibido pela marca.
