# Licenças dos assets — 2026-002-teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — teste de medição de tokens (briefing B2). Registro inicial: art-director, 2026-12-14.

| Asset | Tipo | Origem / autor | Licença | Link | Onde é usado |
|---|---|---|---|---|---|
| Logo Movix Track — cópia de trabalho `logotipos/logo-preto.png` (10285×1776, PNG transparente) | Logotipo | Movix (fornecido pelo usuário, 2026-12-08). Cópia byte a byte de `marca/logotipos/movix-track/logo-preto.png` (conferida com `cmp` em 2026-12-14). Versão para fundo escuro; as demais versões não são usadas | Propriedade da marca — uso nas peças próprias; sem redesenhar, recortar, recolorir ou distorcer | — | L6 do carrossel, 400 px de largura |
| Inter Display — `fontes/InterDisplay-Medium.otf`, `InterDisplay-SemiBold.otf` | Fonte (títulos; **substituta da Lufga**, cuja licença/arquivos estão PENDENTES) | The Inter Project Authors (Rasmus Andersson). Pacote Debian `fonts-inter` 4.0+ds-1; copiados de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/` e conferidos com `cmp` contra `/usr/share/fonts/opentype/inter/` (2026-12-14) | SIL Open Font License 1.1 — texto integral em `fontes/LICENCA-OFL-1.1-Inter.txt`; copyright do pacote em `fontes/LICENCA-Inter-copyright-debian.txt` | https://github.com/rsms/inter | Títulos, virada (`"MX Display"` em `criacao/tokens.css`) |
| Inter — `fontes/Inter-Regular.otf`, `Inter-Medium.otf`, `Inter-SemiBold.otf` | Fonte (apoio e CTA) | Idem (mesmo pacote, mesma conferência) | SIL OFL 1.1 — mesmos textos acima | https://github.com/rsms/inter | Apoio e CTA (`"MX Texto"`) |
| JetBrains Mono — `fontes/JetBrainsMono-Medium.ttf` | Fonte (numerais 01–05) | JetBrains s.r.o. Pacote Debian `fonts-jetbrains-mono` 2.304+ds-4; copiado do projeto 2026-001 e conferido com `cmp` contra `/usr/share/fonts/truetype/jetbrains-mono/` (2026-12-14) | Apache License 2.0 conforme o copyright do pacote — texto integral em `fontes/LICENCA-Apache-2.0.txt`; copyright em `fontes/LICENCA-JetBrainsMono-copyright-debian.txt` (o projeto original também distribui sob SIL OFL 1.1; ambas permitem uso comercial) | https://github.com/JetBrains/JetBrainsMono | Numerais (`"MX Mono"`) |
| Pontos, pílula, seta de swipe, divisor | Elementos gráficos (CSS/SVG) | Produção própria do estúdio (desenho em `criacao/art-direction.md §5`) | Propriedade do projeto (criação original) | — | L1–L6 |
| Lufga | Fonte (títulos da marca) | Escolha do usuário (2026-12-08) | **PENDENTE — não usada.** Sem arquivo nem licença no repositório; substituída por Inter Display (`HIPÓTESE` de produção) | — | Nenhum |
| Iconsax | Ícones | Escolha do usuário (2026-12-08); verificação no projeto 2026-001 encontrou fontes contraditórias (MIT no npm sem arquivo de licença; licença própria / CC BY 4.0 na documentação) | **PENDENTE — não usado e não instalado** | https://docs.iconsax.io/license-and-terms/license | Nenhum (a peça não tem ícones; seta e pontos são próprios) |

Notas:

- Fontes declaradas em `criacao/tokens.css` com `@font-face` apontando só para `../producao/recursos/fontes/`, **sem `local()`**, com nomes de família próprios ("MX …").
- Nenhuma imagem, foto, áudio ou modelo 3D de terceiros.
