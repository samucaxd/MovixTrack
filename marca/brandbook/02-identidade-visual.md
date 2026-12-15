# 02 · Identidade visual

> Responsável: art-director · Status: **PARCIAL** — cores, famílias tipográficas, biblioteca de ícones e direção estética CONFIRMADAS pelo usuário (2026-12-08); logotipo, arquivos/licença da Lufga, licença do Iconsax, neutras, escala tipográfica e aplicações PENDENTES.
> Base: `01-pesquisa-de-marca.md` · Registro inicial dos dados do usuário: brand-researcher (2026-12-08)
> Propostas entram como `RECOMENDAÇÃO (não aprovada)` até aprovação do usuário. Só `CONFIRMADO`/`APROVADO` é regra para o QA.

**Fonte "Usuário (2026-12-08)"** = texto integral em `projetos/2026-001-demo-agents-movix/briefing/briefing.md`, seção "Dados de marca enviados pelo usuário".

## Logotipo

- Arquivos oficiais: `marca/logotipos/movix-track/` — **CONFIRMADO** (usuário, 2026-12-08): logo horizontal "Movix Track" e ícone "X", em PNG transparente, cada um em versão para fundo claro e para fundo escuro. Detalhes e regras em `marca/logotipos/LEIAME.md`.
- PENDENTE: SVG vetorial; logo da marca-mãe "Movix" sem "Track"; Movix Fleet.
- Nunca redesenhar, recolorir ou distorcer o logo. — regra do estúdio (`sistema-de-marca`)
- Área de proteção, tamanho mínimo, versões (horizontal, símbolo, monocromática): PENDENTE
- Grafia dos submarcas em texto: "Movix", "Movix Track", "Movix Fleet" — CONFIRMADO (Usuário, 2026-12-08)

## Paleta de cores (`marca/cores/`)

| Nome | HEX | OKLCH | Papel | Status |
|---|---|---|---|---|
| Azul principal | `#0E2D8C` | PENDENTE (art-director calcula) | Cor principal da marca | CONFIRMADO (Usuário, 2026-12-08) |
| Azul secundário | `#4A7FF3` | PENDENTE (art-director calcula) | Cor secundária | CONFIRMADO (Usuário, 2026-12-08) |
| Verde/teal de destaque | `#2DD4BF` | PENDENTE (art-director calcula) | Destaque / acento | CONFIRMADO (Usuário, 2026-12-08) |
| Neutras (fundos, texto, linhas) | — | — | — | PENDENTE |
| Semânticas (sucesso, alerta, erro) | — | — | — | PENDENTE |

### Contraste — estimativa preliminar (verificar)

Cálculo manual de razão de contraste WCAG feito pelo brand-researcher; **o art-director deve confirmar com ferramenta** antes de virar regra. — HIPÓTESE

| Combinação | Razão aprox. | Leitura |
|---|---:|---|
| Branco sobre `#0E2D8C` | ≈ 11,9:1 | Passa AA para texto de corpo |
| `#2DD4BF` sobre `#0E2D8C` | ≈ 6,4:1 | Passa AA para texto de corpo |
| Branco sobre `#4A7FF3` | ≈ 3,7:1 | Só títulos grandes (≥ 3:1); **não** para texto de corpo |
| `#4A7FF3` sobre `#0E2D8C` | ≈ 3,2:1 | Só títulos grandes / elementos gráficos |
| `#2DD4BF` sobre branco | ≈ 1,9:1 | **Falha** — não usar teal como cor de texto em fundo claro |

## Tipografia (`marca/tipografia/`)

| Papel | Família | Licença | Status |
|---|---|---|---|
| Identidade / títulos | **Lufga** | **PENDENTE** — não há arquivo nem licença no repositório | Escolha: CONFIRMADO (Usuário, 2026-12-08) · uso em produção: **bloqueado** até o usuário fornecer arquivos + licença |
| Substituta provisória de títulos | Inter Display (corte de tamanho óptico da família Inter) | SIL OFL 1.1 (família Inter) — arquivos do corte Display **não estão no repositório**; obter na fonte oficial (github.com/rsms/inter) e versionar com o texto da licença | APROVADO (provisório) — Usuário, 2026-12-15, até a Lufga ser fornecida com licença. O QA não desconta por essa substituição |
| Texto / interface | **Inter** | SIL OFL 1.1 — texto da licença em `.claude/skills/hyperframes/assets/frame-presets/code-editorial/fonts/OFL-inter.txt` (arquivos `Inter-400.woff2`, `Inter-700.woff2` na mesma pasta) | CONFIRMADO (Usuário, 2026-12-08) · licença verificada no repositório |
| Técnico / números / informações de sistema | **JetBrains Mono** | SIL OFL 1.1 — texto da licença em `.claude/skills/hyperframes/assets/frame-presets/code-editorial/fonts/OFL-jetbrains-mono.txt` (arquivos `JetBrainsMono-400.woff2`, `JetBrainsMono-700.woff2`) | CONFIRMADO (Usuário, 2026-12-08) · licença verificada no repositório |

- Escala tipográfica, pesos, entrelinha, uso em vídeo: PENDENTE (art-director).
- Regra de produção (estúdio): copiar os arquivos de fonte para a pasta do projeto com o texto da licença e declarar famílias com nome próprio (não `local()`), conforme `documentacao/relatorio-final.md`.

## Ícones

| Biblioteca | Licença | Status |
|---|---|---|
| **Iconsax** | **PENDENTE de verificação** (licença e origem oficial dos arquivos) | Escolha: CONFIRMADO (Usuário, 2026-12-08) · uso em produção: **só após** licença verificada e arquivos disponíveis localmente; até lá, ícones geométricos próprios — regra do briefing 2026-001 |

- Estilo de ícone a usar (linear, bold, bulk etc.), espessura de traço e tamanho: PENDENTE (art-director).

## Estilo visual

| Diretriz | Status |
|---|---|
| Premium, minimalista e tecnológica | CONFIRMADO (Usuário, 2026-12-08) |
| Interface limpa, bastante espaço | CONFIRMADO (Usuário, 2026-12-08) |
| Animações suaves | CONFIRMADO (Usuário, 2026-12-08) — detalhes em `04-motion-e-3d.md` |
| Sensação de produto tecnológico | CONFIRMADO (Usuário, 2026-12-08) |
| Evitar a estética genérica de "empresa de rastreamento" | CONFIRMADO (Usuário, 2026-12-08) |

### Referências (inspiração — nunca reprodução)

| Referência | O que inspira | Status |
|---|---|---|
| Apple | Premium, minimalismo, espaço | Citada pelo usuário: CONFIRMADO · leitura do que inspira: HIPÓTESE |
| Tesla | Produto tecnológico, controle do veículo pelo app | Citada pelo usuário: CONFIRMADO · leitura do que inspira: HIPÓTESE |
| Linear | Interface limpa, precisão, animações suaves | Citada pelo usuário: CONFIRMADO · leitura do que inspira: HIPÓTESE |

Não copiar layouts, campanhas, textos, ícones ou fontes proprietárias dessas marcas (regra 4 do `CLAUDE.md`).

## Direção fotográfica
PENDENTE (art-director). Base confirmada: premium, minimalista, tecnológica.

## Direção de ilustração
PENDENTE (art-director).

## Elementos gráficos
PENDENTE (art-director).

## Do / Don't

| Do | Don't | Status |
|---|---|---|
| Interface limpa, muito espaço, poucas cores por peça | Estética genérica de "empresa de rastreamento" | CONFIRMADO (Usuário, 2026-12-08) |
| Usar os arquivos oficiais de `marca/logotipos/` | Desenhar, recolorir ou simular logotipo | Regra do estúdio |
| Inspirar-se em Apple, Tesla, Linear | Copiar peças dessas marcas | CONFIRMADO + regra do estúdio |
| Comunicar controle e autonomia ("na palma da mão") | Imagens de medo/ameaça: ladrão, sirene, cadeado gigante, radar, pins vermelhos de mapa como protagonistas | Exemplos do "don't": RECOMENDAÇÃO (não aprovada) |
| Teal `#2DD4BF` como acento sobre fundos escuros | Teal como cor de texto sobre fundo claro (contraste ≈ 1,9:1) | HIPÓTESE (cálculo a verificar) |

## Histórico

| Data | Alteração | Por |
|---|---|---|
| 2026-12-08 | Registro de cores, tipografia, ícones, direção estética e referências enviados pelo usuário; pendências de logo, Lufga e Iconsax; estimativa preliminar de contraste. Status: PENDENTE → PARCIAL | brand-researcher (a pedido do Creative Director) |
