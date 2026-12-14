# Licenças dos assets — 2026-002-teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste B2. Nada é publicado.

| Asset | Tipo | Origem / autor | Licença | Link | Onde é usado |
|---|---|---|---|---|---|
| Inter Display — `fontes/InterDisplay-Medium.otf`, `InterDisplay-SemiBold.otf`, `InterDisplay-Bold.otf` | Fonte (títulos; substituta da Lufga, licença PENDENTE) | The Inter Project Authors (Rasmus Andersson). Cópia byte a byte (conferida com `cmp`, 2026-12-14) de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/`, que veio do pacote Debian `fonts-inter` 4.0+ds-1 | SIL Open Font License 1.1 — texto integral em `fontes/LICENCA-OFL-1.1-Inter.txt`; copyright do pacote em `fontes/LICENCA-Inter-copyright-debian.txt` | https://github.com/rsms/inter | Títulos, virada, CTA (`"MX Display"` em `criacao/tokens.css`) |
| Inter — `fontes/Inter-Regular.otf`, `Inter-Medium.otf`, `Inter-SemiBold.otf` | Fonte (texto) | Idem (mesma origem e data) | SIL OFL 1.1 — mesmos textos acima | https://github.com/rsms/inter | Apoio, chips, tagline (`"MX Texto"`) |
| JetBrains Mono — `fontes/JetBrainsMono-Regular.ttf`, `JetBrainsMono-Medium.ttf` | Fonte (numerais, rótulos, paginação) | JetBrains s.r.o. Cópia byte a byte da mesma biblioteca do 2026-001 (pacote Debian `fonts-jetbrains-mono` 2.304+ds-4) | Apache License 2.0 conforme o copyright do pacote — texto integral em `fontes/LICENCA-Apache-2.0.txt`; copyright em `fontes/LICENCA-JetBrainsMono-copyright-debian.txt` (upstream recente: SIL OFL 1.1; ambas permitem uso comercial) | https://github.com/JetBrains/JetBrainsMono | Numerais 01–05, rótulos (`"MX Mono"`) |
| Logo e ícone Movix Track — cópias de trabalho `logotipos/logo-preto.png`, `logotipos/icon-preto.png` | Logotipo | Movix (fornecido pelo usuário, 2026-12-08). Cópias byte a byte de `marca/logotipos/movix-track/` (conferidas com `cmp`, 2026-12-14); sem redesenho, recorte ou recoloração | Propriedade da marca — uso nas peças próprias | — | Logo horizontal 360 px na L6; ícone 48 px no rodapé L1–L5 |
| Peças geométricas, trilho e glifos "vaga", "percurso", "distância", "fora do quadro" | Elementos gráficos / ícones vetoriais | Produção própria do estúdio — desenho do art-director em `criacao/art-direction.md` §5–§6 (CSS + SVG inline, sem base em biblioteca de terceiros) | Propriedade do projeto (criação original) | — | Todas as lâminas |
| Lufga | Fonte | — | **PENDENTE — não usada** (sem arquivo nem licença no repositório) | — | Nenhum |
| Iconsax | Ícones | — | **PENDENTE — não usado** (ver registro no projeto 2026-001: fontes contraditórias) | https://docs.iconsax.io/license-and-terms/license | Nenhum |

Notas:

- `@font-face` em `criacao/tokens.css` aponta só para `../producao/recursos/fontes/<arquivo>`, **sem `local()`**, com famílias de nome próprio ("MX …"). Carregamento conferido no Chromium (`document.fonts`, status `loaded`) em 2026-12-14.
- `InterDisplay-Medium.otf` e `JetBrainsMono-Regular.ttf` vieram junto com a biblioteca, mas não são declarados no `tokens.css` (sem uso nesta peça).
- Uso conferido pelo graphic-designer (2026-12-14) no carrossel `producao/arquivos-fonte/design/carrossel-5-sinais/`: só os assets desta tabela; fontes via `criacao/tokens.css` (sem `local()`), status `loaded` em `document.fonts` nas 6 lâminas, 0 requisições externas no export. Logo/ícone referenciados direto de `producao/recursos/logotipos/` (sem cópia, sem recolorir). Glifos desenhados conforme `art-direction.md` §5.
