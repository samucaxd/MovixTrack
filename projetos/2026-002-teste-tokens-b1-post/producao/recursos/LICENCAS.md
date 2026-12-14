# Licenças dos assets — 2026-002-teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste. Nada é publicado.

| Asset | Tipo | Origem / autor | Licença | Link | Onde é usado |
|---|---|---|---|---|---|
| Logo Movix Track — `logotipos/logo-preto.png` (versão para fundo escuro) | Logotipo | Movix (fornecido pelo usuário, 2026-12-08). Cópia byte a byte de `marca/logotipos/movix-track/logo-preto.png` (conferida com `cmp`, 2026-12-14) | Propriedade da marca: uso nas peças próprias; sem redesenhar, recortar ou recolorir | — | Post, zona Z1 (altura 44 px) |
| Inter Display — `fontes/InterDisplay-SemiBold.otf`, `InterDisplay-Medium.otf` | Fonte (headline; **substituta da Lufga — HIPÓTESE**, a Lufga segue sem arquivo nem licença) | The Inter Project Authors (Rasmus Andersson). Cópia de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/` (origem: pacote Debian `fonts-inter` 4.0+ds-1), conferida com `cmp` em 2026-12-14 | SIL Open Font License 1.1 — texto integral em `fontes/LICENCA-OFL-1.1-Inter.txt`; copyright do pacote em `fontes/LICENCA-Inter-copyright-debian.txt` | https://github.com/rsms/inter | Headline (`"MX Display"` em `criacao/tokens.css`) |
| Inter — `fontes/Inter-Regular.otf`, `Inter-SemiBold.otf` | Fonte (subtítulo, rótulos, CTA) | Idem (mesmo pacote e mesma cópia) | SIL OFL 1.1 — mesmos textos acima | https://github.com/rsms/inter | `"MX Texto"` |
| JetBrains Mono — `fontes/JetBrainsMono-Medium.ttf` | Fonte (nota "Interface ilustrativa") | JetBrains s.r.o. Cópia de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/` (origem: pacote Debian `fonts-jetbrains-mono` 2.304+ds-4), conferida com `cmp` em 2026-12-14 | Apache License 2.0 conforme o copyright do pacote — texto integral em `fontes/LICENCA-Apache-2.0.txt`; copyright em `fontes/LICENCA-JetBrainsMono-copyright-debian.txt` (o projeto original também distribui em SIL OFL 1.1; as duas permitem uso comercial) | https://github.com/JetBrains/JetBrainsMono | `"MX Mono"` |
| Glifos `localizacao`, `historico`, `rota`, `seta`; aparelho genérico; mapa abstrato e traços da tela | Ícones / ilustração vetorial (SVG inline e CSS) | Produção própria do estúdio. Desenho do art-director em `criacao/art-direction.md` §4, escrito em SVG inline pelo `graphic-designer` em 2026-12-14 (`producao/arquivos-fonte/design/post-palma-da-mao/post-palma-da-mao-v01.html`) | Propriedade do projeto (criação original, sem base em biblioteca ou em aparelho de terceiros) | — | Post, zonas Z4, Z5 e Z6 |
| Iconsax | Ícones | — | **PENDENTE: não usado** (licença não verificada, ver `projetos/2026-001-demo-agents-movix/producao/recursos/LICENCAS.md`) | — | Nenhum |
| Lufga | Fonte | — | **PENDENTE: não usada** (sem arquivo nem licença no repositório) | — | Nenhum (substituída por Inter Display) |

Notas:

- As fontes são declaradas em `criacao/tokens.css` por `@font-face` apontando só para `../producao/recursos/fontes/<arquivo>`, **sem `local()`**.
- Nenhuma foto, ilustração de terceiros, áudio ou template externo é usado.
