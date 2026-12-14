# Plano de produção — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto `2026-002-teste-tokens-b1-post` · 2026-12-14 · Creative Director

## Peças

| # | Peça | Formato (ID) | Dimensão | Agente | Skill | Ferramenta | Fonte editável | Saída |
|---|---|---|---|---|---|---|---|---|
| 1 | Post "Na palma da mão" | `instagram-feed-retrato` | 1080×1350 PNG | graphic-designer | `design-grafico` | HTML/CSS + SVG inline → PNG (Playwright, `ferramentas/exportar-design.mjs`) | `producao/arquivos-fonte/design/post-palma-da-mao/` | `producao/renderizacoes/post-palma-da-mao-v01.png` |
| 2 | Legenda + hashtags + alt text | Instagram | texto | copywriter (já em `criacao/copy.md`) | `redacao-publicitaria` | — | `criacao/copy.md` | `entrega/legendas/post-palma-da-mao.md` (na entrega) |

## Insumos

- Copy literal: `criacao/copy.md` → "Copy final recomendada" (headline `Seu veículo na palma da mão.`, subtítulo `O Movix Track reúne num só app:`, rótulos `Localização` · `Histórico` · `Rotas`, CTA `Saiba mais no link da bio`).
- Direção: `criacao/art-direction.md`, `criacao/creative-concept.md`, `criacao/tokens.css`.
- Assets: fontes em `producao/recursos/fontes/` (OFL), logo `producao/recursos/logotipos/logo-preto.png` (oficial) — ver `producao/recursos/LICENCAS.md`.

## Decisões do Creative Director

- Tagline **não entra na arte** (peça já tem headline + subtítulo + 3 rótulos + CTA; evitar excesso). RECOMENDAÇÃO.
- Interface 100% ilustrativa, sem texto/número de tela, com nota "INTERFACE ILUSTRATIVA".

## Etapas e dependências

1. graphic-designer monta HTML + `peca.json` → exporta PNG v01.
2. `node ferramentas/validar-midia.mjs <png> --formato instagram-feed-retrato`.
3. creative-qa (≤ 2 ciclos).
4. Entrega em `entrega/finais/post-palma-da-mao/` e `entrega/legendas/`.
