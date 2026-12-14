# Plano de produção — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Responsável: Creative Director · Data: 2026-12-14 · Fluxo: `fluxos/carrossel/`

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Carrossel "5 sinais" — PDF multipágina (6 páginas) | `linkedin-documento-retrato` | 1080×1350 | `producao/renderizacoes/carrossel-5-sinais/*.pdf` → `entrega/finais/` | graphic-designer | HTML/CSS → `exportar-design.mjs --pdf` |
| 2 | PNGs das 6 lâminas | `linkedin-documento-retrato` | 1080×1350 | `producao/renderizacoes/carrossel-5-sinais/*.png` | graphic-designer | idem |
| 3 | Legenda LinkedIn | — | — | `entrega/legendas/legenda-linkedin.txt` | copywriter (texto em `copy.md`); cópia pelo Creative Director | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| 2 | `sistema-de-marca` (consulta), `estrategia-de-conteudo` | Pesquisa enxuta e estratégia da peça |
| 3 | `redacao-publicitaria` (carousel-writer, hook-writer, linkedin-post-writer), `direcao-de-arte` | Copy e direção |
| 5 | `design-grafico` | HTML/CSS editável → PNG/PDF |
| 6 | `controle-de-qualidade` | Rubrica 100 pts + `validar-midia.mjs` |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Node + Playwright/Chromium | pré-instalado | OK |
| `ferramentas/exportar-design.mjs` | repo | OK |
| `ferramentas/validar-midia.mjs` | repo | OK |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Inter, Inter Display, JetBrains Mono | cópia do projeto 2026-001 | OFL (ver `LICENCAS.md`) | `producao/recursos/fontes/` |
| Logo / ícone Movix Track (PNG) | `marca/logotipos/movix-track/` | Propriedade da marca (usuário) | `producao/recursos/logotipos/` |
| Glifos dos sinais | desenho próprio (CSS/SVG) | próprio | arquivos-fonte |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | `slide-01..06.html` + estilos compartilhados + `peca.json` | graphic-designer | copy.md, art-direction.md, tokens.css | — |
| 2 | Export PNG + PDF | graphic-designer | 1 | — |
| 3 | `validar-midia.mjs` em cada PNG e no PDF | graphic-designer | 2 | — |
| 4 | QA | creative-qa | 3 | — |

## Briefing audiovisual (se houver vídeo)

- Não se aplica.

## Riscos de produção

- L6 densa (sinal 5 + virada + 6 funções + CTA + logo): seguir orçamento vertical e ordem de corte da §L6 do `art-direction.md`.
- Legibilidade em miniatura da capa.
- Fonte de fallback indevida no Chromium (garantir `@font-face` local).
