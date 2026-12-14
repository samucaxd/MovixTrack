# Direção de arte — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — teste de medição de tokens (briefing B2). Nada foi publicado nem agendado.
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: art-director · Data: 2026-12-14 · Versão vigente: v01 · Modo expresso
> Status da identidade usada: cores-base, famílias e direção estética `CONFIRMADO` (brandbook, 2026-12-08); papéis de cor, escala, grade e elementos gráficos `RECOMENDAÇÃO (não aprovada)`.
> Conceito: "Pontos soltos, um lugar só" (`creative-concept.md`). Tokens: `criacao/tokens.css`.

## 1. Paleta

| Token | HEX | OKLCH | Uso | Proporção |
|---|---|---|---|---|
| `--cor-fundo-capa` (= azul principal) | `#0E2D8C` | 34.9% 0.161 264.7 | Fundo só da L1 (a marca abre o documento sem logo) | L1: 100% fundo |
| `--cor-fundo` | `#061335` | 20% 0.070 264.4 | Fundo L2–L6 | ≈ 85% |
| `--cor-texto` | `#F4F7FC` | 97.5% 0.007 260.7 | Títulos | ≈ 8% |
| `--cor-texto-2` | `#BFCBE2` | 84% 0.035 263.6 | Textos de apoio | ≈ 4% |
| `--cor-numeral` / `--cor-ponto` (= azul secundário) | `#4A7FF3` | 62.1% 0.183 263.5 | Numerais 01–05, ponto ativo, pontos da capa | ≈ 2% |
| `--cor-ponto-inativo` / `--cor-linha` | `#4C67A3` | 52% 0.101 264.8 | Pontos inativos, divisor da L6 | < 1% |
| `--cor-controle` (= teal) | `#2DD4BF` | 78.5% 0.133 181.9 | **Reservado**: pílula e CTA da L6 | < 1% |

**Contraste verificado** (WCAG 2.x, luminância relativa calculada por script em 2026-12-14 — substitui a estimativa preliminar do brandbook):

| Combinação | Razão | Uso permitido |
|---|---:|---|
| `#F4F7FC` / `#061335` | 16,97:1 | Qualquer texto |
| `#BFCBE2` / `#061335` | 11,16:1 | Qualquer texto |
| `#2DD4BF` / `#061335` | 9,79:1 | CTA (texto de corpo ok) |
| `#4A7FF3` / `#061335` | 4,88:1 | Numerais e texto ≥ 34 px |
| `#4C67A3` / `#061335` | 3,28:1 | Só elementos gráficos (pontos, divisor) |
| `#F4F7FC` / `#0E2D8C` | 11,03:1 | Título da capa |
| `#BFCBE2` / `#0E2D8C` | 7,25:1 | Apoio da capa |
| `#4A7FF3` / `#0E2D8C` | 3,17:1 | Só pontos decorativos da capa; **nunca texto** |

Correção ao brandbook: branco sobre `#0E2D8C` é 11,03:1 (não 11,9) e `#4A7FF3` sobre `#0E2D8C` é 3,17:1 (não 3,2). Leitura das regras não muda.

## 2. Tipografia

| Papel | Família (token) | Licença | Peso | Tamanho 1080 px | Entrelinha / tracking |
|---|---|---|---|---|---|
| Título capa | Inter Display (`--fonte-display`) — substituta da Lufga | SIL OFL 1.1 | 600 | 88 | 1.04 / -0.03em |
| Título sinal L2–L5 | Inter Display | SIL OFL 1.1 | 600 | 72 | 1.08 / -0.025em |
| Título sinal 5 (L6) | Inter Display | SIL OFL 1.1 | 600 | 64 | 1.08 / -0.025em |
| Virada L6 | Inter Display | SIL OFL 1.1 | 600 | 52 | 1.10 / -0.02em |
| Apoio L1–L5 | Inter (`--fonte-texto`) | SIL OFL 1.1 | 400 | 40 | 1.35 / 0 |
| Apoio L6 | Inter | SIL OFL 1.1 | 400 | 34 (mínimo) | 1.40 / 0 |
| CTA L6 | Inter | SIL OFL 1.1 | 600 | 36 | 1.30 / 0 |
| Numerais 01–05 | JetBrains Mono (`--fonte-mono`) | Apache 2.0 (cópia Debian; ver LICENCAS.md) | 500 | 160 (L2–L5) / 96 (L6) | 1 / -0.02em |

- **Lufga:** `PENDENTE` (sem arquivo nem licença). Substituta: Inter Display, já versionada com licença no projeto 2026-001 e copiada para este projeto. Decisão: `HIPÓTESE` (registrada em `estado.md` pelo CD). Quando a Lufga chegar, trocar só o `src` de `"MX Display"`.
- Caixa: frase (sentence case) em tudo; sem caixa alta, sem itálico, sem sublinhado.
- Quebra de linha: `text-wrap: balance` nos títulos; sem hifenização (`hyphens: none`); nunca deixar palavra única na última linha do título.

## 3. Grade e zonas seguras

| Formato | Canvas | Margens | Zona segura | Observações |
|---|---|---|---|---|
| `linkedin-documento-retrato` | 1080×1350 | x 96 · topo 112 · base 96 | 888 × 1142 (x 96–984, y 112–1254) | Coluna única; nada de texto fora da zona; LinkedIn reduz a página no feed, por isso mínimo de 34 px |

Posições fixas (px, origem no canto superior esquerdo):

| Elemento | L1 | L2–L5 | L6 |
|---|---|---|---|
| Barra de 5 pontos (144×16) | — | topo y 112, alinhada à direita (x 840–984) | Pílula teal 144×16 no mesmo lugar |
| Numeral | — | topo y 224, x 96 | topo y 208, x 96 |
| Bloco título + apoio | topo do título em y 640 | **ancorado na base** (fim em y 1254), gap 40 título→apoio | título sinal 5 com topo em y 336 |
| Divisor | — | — | y 624, 888 × 2 px |
| Logo | — | — | topo y 688, 400 px de largura |
| Virada → apoio → CTA | — | — | virada topo y 805 · gap 32 · apoio · gap 48 · CTA ancorado na base (fim em y 1254) |
| Seta de swipe | 56×56, canto inferior direito (x 928–984, y 1198–1254) | — | — |
| Pontos espalhados (24 px) | centros: (120,164) (636,236) (342,412) (904,354) (768,544) | — | — |

## 4. Imagem

- Estilo: **nenhuma foto, ilustração ou 3D**. Peça tipográfica; o único gráfico é o sistema de pontos. Motivo: qualquer imagem de carro/mapa/celular puxaria a peça para "empresa de rastreamento" ou para anúncio genérico de app.
- Fonte e licença: não há imagens de terceiros. Ícones Iconsax **não usados** (licença `PENDENTE`).

## 5. Elementos gráficos

- **Ponto:** círculo cheio, sem borda, sem sombra, sem brilho. Ativo `#4A7FF3`, inativo `#4C67A3`.
- **Barra de progresso (L2–L5):** 5 pontos de 16 px, gap 16; o ponto do sinal atual é o ativo; anteriores e seguintes, inativos.
- **Pílula (L6):** retângulo 144×16, raio total, `#2DD4BF` — os cinco pontos fundidos. É o único teal gráfico do documento.
- **Seta de swipe (L1):** SVG próprio, linha horizontal + ponta em "›", traço 4 px, pontas redondas, `#F4F7FC`. Substitui a palavra "Arraste" (não acrescenta texto fora do copy).
- **Divisor (L6):** linha de 2 px `#4C67A3` separando o problema (sinal 5) da solução.
- Sem numeração de página: a barra de pontos + numeral já indicam a posição.

## 6. Motion

Não se aplica à peça. Para desdobramentos: `--easing-padrao` (assentar), `--easing-fusao` (pontos se juntando), 600 ms; texto entra parado e legível, sem digitação letra a letra.

## 7. 3D

Não se aplica (forçaria complexidade sem ganho em peça estática).

## 8. Moodboard (inspiração — não reproduzir)

| Referência | O que tirar dela | Link |
|---|---|---|
| Apple (páginas de produto) | Um assunto por tela; tipografia grande; muito vazio | https://www.apple.com/br/ |
| Tesla (interface do app) | Controle do veículo como gesto calmo, sem alarme | https://www.tesla.com/ |
| Linear (site/produto) | Fundo escuro, precisão, cor de acento usada com parcimônia | https://linear.app/ |

Nenhum layout, ícone, fonte ou texto dessas marcas é reproduzido.

## 9. Do / Don't

| Fazer | Não fazer |
|---|---|
| Um sinal por lâmina, muito vazio | Encher o espaço com ícones, molduras ou cards |
| Teal só na pílula e no CTA da L6 | Teal em títulos, numerais ou pontos L1–L5 |
| Logo oficial `logo-preto.png` sem alteração, só na L6 | Logo na capa ou nas lâminas de sinal; recolorir, recortar, sombrear |
| Fundos lisos | Gradiente, brilho, grão, glow, vinheta |
| Situação contada pela tipografia | Mapas, pins, radar, sirene, cadeado, carro em perigo, vermelho/amarelo de alerta |
| Textos literais de `copy.md` | Reescrever, abreviar ou acrescentar palavras (inclusive "Arraste", "Sinal") |

## 10. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Carrossel 6 lâminas | HTML/CSS + Playwright → PNG 1080×1350 por lâmina + PDF de 6 páginas (skill `design-grafico`); validar com `node ferramentas/validar-midia.mjs <pdf> --formato linkedin-documento-retrato` | Estático, tipográfico, editável; motion/3D não agregam |

## 11. Densidade da L6 (dúvida 1 do copy)

Cálculo na grade acima: sinal 5 (3 linhas a 64 px) + logo + virada (2 linhas) + apoio (≤ 3 linhas a 34 px) + CTA (2 linhas) termina em ≈ y 1236, dentro da zona segura com respiro. **Decisão (`HIPÓTESE`): manter a linha de apoio.** Regra de corte objetiva para o designer: se, no render, o apoio quebrar em 4+ linhas ou o CTA passar de y 1254, remover a linha "Localização, histórico, rotas, comandos e bloqueio/desbloqueio em um único lugar." (já está na legenda) e registrar em `estado.md`. Não reduzir fonte abaixo de 34 px para fazer caber.

## 12. Aspas do CTA

Decisão do Creative Director: na lâmina, aspas simples como no briefing — usar exatamente o caractere de `copy.md` (apóstrofo reto U+0027): `Comente 'controle' para receber mais informações.` A legenda mantém aspas duplas (não é escopo do designer).
