# Fluxo: carrossel

**Agentes:** creative-director · copywriter · art-director · graphic-designer · creative-qa (+ estratégia enxuta)
**Skills:** `redacao-publicitaria` (carousel-writer, hook-writer, caption-writer, linkedin-post-writer), `direcao-de-arte`, `design-grafico`, `controle-de-qualidade`
**Ferramentas:** HTML/CSS (1 arquivo por slide) · `exportar-design.mjs --pdf` · `validar-midia.mjs`

| Destino | Formato (ID) | Exportação |
|---|---|---|
| Instagram | `instagram-feed-retrato` (4:5) ou `instagram-feed-quadrado` | PNG por slide |
| LinkedIn | `linkedin-documento-retrato` ou `linkedin-documento-quadrado` | PDF multipágina (+ PNGs) |
| TikTok photo mode | `tiktok-carrossel` (9:16) | PNG por slide |

## Passos

1. **Copy primeiro** — copywriter escreve slide a slide (`carousel-writer`): capa que promete o swipe → 1 ideia por slide → slide final com CTA. Tabela em `copy.md`.
2. **Direção** — art-director define template de capa, slide de conteúdo e slide final; numeração/progressão.
3. **Produção** — graphic-designer cria `slide-01.html … slide-NN.html` com estilos compartilhados; `peca.json` lista as páginas.
4. **Export** — `node ferramentas/exportar-design.mjs <peca> --saida <render> --pdf`.
5. **Validação** — cada PNG e o PDF no `validar-midia.mjs`.
6. **QA** — legibilidade em miniatura (capa), consistência entre slides, ortografia slide a slide.

## Observações

- O PDF gerado é rasterizado a partir dos PNGs (aparência idêntica em qualquer leitor). Se o texto precisar ser selecionável, exporte com `page.pdf()` direto do HTML — registrar a escolha.
- Instagram e LinkedIn têm registros diferentes: reescreva para cada um (`cross-platform-repurposing`) em vez de reaproveitar o mesmo arquivo.
