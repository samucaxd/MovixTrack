# Plano de produção — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto: `2026-002-teste-tokens-b2-carrossel` · Responsável: Creative Director · Data: 2026-12-14 · **Modo expresso**

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Carrossel "5 sinais" (6 lâminas) | `linkedin-documento-retrato` | 1080×1350, 6 páginas | `producao/renderizacoes/carrossel-5-sinais-v01.pdf` | graphic-designer | HTML/CSS → Playwright (`exportar-design.mjs --pdf`) |
| 1a | PNG por lâmina | `linkedin-imagem-retrato` | 1080×1350 | `producao/renderizacoes/carrossel-5-sinais/slide-01…06.png` | graphic-designer | idem |
| 2 | Legenda LinkedIn | texto | — | `entrega/legendas/legenda-linkedin.md` | copywriter (texto em `copy.md`) | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| Criação | `redacao-publicitaria` (carousel-writer, linkedin-post-writer) | Copy lâmina a lâmina + legenda |
| Direção | `direcao-de-arte` | Templates capa/conteúdo/final, tokens |
| Produção | `design-grafico` | HTML/CSS editável → PNG/PDF |
| QA | `controle-de-qualidade` | Rubrica 100 pts + `validar-midia.mjs` |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Node + Playwright/Chromium | pré-instalado | disponível |
| `ferramentas/exportar-design.mjs`, `ferramentas/validar-midia.mjs` | repositório | disponível |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Logo Movix Track (PNG) | Usuário | Marca própria (CONFIRMADO) | `marca/logotipos/movix-track/` |
| Fontes | definidas pelo art-director | registrar em `producao/recursos/LICENCAS.md` | — |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Copy | copywriter | briefing | — |
| 2 | Direção de arte + brief de produção | art-director | copy | — |
| 3 | Produção e export | graphic-designer | brief-producao, tokens | — |
| 4 | QA (≤2 ciclos) | creative-qa | renders | — |

## Riscos de produção

- L6 densa (sinal 5 + fechamento + CTA): risco de legibilidade.
- Fonte de título Lufga sem arquivo/licença: substituição obrigatória.
