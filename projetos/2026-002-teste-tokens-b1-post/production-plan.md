# Plano de produção — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto: `2026-002-teste-tokens-b1-post` · Responsável: Creative Director · Data: 2026-12-14 · Modo expresso

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Post "na palma da mão" | `instagram-feed-retrato` | 1080×1350 PNG | `producao/renderizacoes/post-v01.png` → `entrega/finais/` | graphic-designer | HTML/CSS → PNG (Playwright) |
| 1b | Legenda | Instagram | texto | `entrega/legendas/legenda-instagram.md` | copywriter (texto) / CD (cópia) | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| 3 | `redacao-publicitaria` | Copy e legenda |
| 3 | `direcao-de-arte` | Conceito, tokens e brief de produção |
| 5 | `design-grafico` | HTML/CSS → PNG |
| 6 | `controle-de-qualidade` | Rubrica e `validar-midia` |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Playwright + Chromium | pré-instalado | disponível |
| `ferramentas/validar-midia.mjs` | repo | disponível |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Fontes | definidas pelo art-director (Lufga sem arquivo → fallback) | registrar em LICENCAS.md | `producao/recursos/` |
| Ilustração do app/celular | construída em HTML/CSS (sem imagens de terceiros) | própria | arquivo-fonte |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Copy + legenda | copywriter | briefing | não |
| 2 | Direção de arte + brief de produção | art-director | copy | não |
| 3 | Produção | graphic-designer | brief de produção | não |
| 4 | QA | creative-qa | produção | não |

## Riscos de produção

- Fonte Lufga sem licença/arquivo: usar fallback licenciado (OFL) e registrar.
- Risco de soar "rastreadora tradicional" (mapa com pin genérico) — evitar.
