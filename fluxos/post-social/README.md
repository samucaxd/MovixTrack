# Fluxo: post social estático

**Agentes:** creative-director · (brand-researcher, marketing-strategist — versão enxuta) · copywriter · art-director · graphic-designer · creative-qa
**Skills:** `redacao-publicitaria` (hook-writer, caption-writer / linkedin-post-writer), `direcao-de-arte` (impeccable), `design-grafico`, `controle-de-qualidade`
**Ferramentas:** HTML/CSS · `ferramentas/exportar-design.mjs` · `ferramentas/validar-midia.mjs`

## Passos

1. **Briefing** — canal e formato definem o ID de formato (`instagram-feed-retrato`, `linkedin-imagem-quadrada`, `facebook-feed-retrato`, `instagram-stories`…).
2. **Estratégia enxuta** — se a marca já tem pesquisa recente, reutilize `marca/` e escreva só objetivo, público, CTA e KPI em `strategy.md`.
3. **Criação** — copywriter: 3 headlines + legenda; art-director: direção e `tokens.css` (pode herdar de campanha anterior).
4. **Plano** — 1 linha por formato no `production-plan.md`.
5. **Produção** — graphic-designer cria `producao/arquivos-fonte/design/<peca>/` (peca.json + HTML) e exporta PNG.
6. **QA** — `validar-midia.mjs` + inspeção visual + rubrica.
7. **Entrega** — PNG em `entrega/finais/<peca>/`, legenda em `entrega/legendas/<peca>.md`.

## Entregáveis

- PNG na dimensão exata · fonte HTML/CSS · legenda · registro de licenças · QA aprovado.

## Adaptações

Mesmo post para outros canais: duplique a pasta da peça, troque `formato` no `peca.json`, recomponha (não apenas redimensione) e reexporte.
