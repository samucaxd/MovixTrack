# Direção de arte — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste B2 (linha de base da medição de economia de tokens). Nada aqui é publicado, agendado ou enviado.
>
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: art-director · Data: 2026-12-14
> Conceito: **Cinco peças, um lugar** (`criacao/creative-concept.md`) · Tokens: `criacao/tokens.css`
> Status da identidade usada: cores-base, famílias Inter / JetBrains Mono e logo **CONFIRMADOS** (brandbook, 2026-12-08). Neutras, escala, grid, glifos e composição: **RECOMENDAÇÃO (não aprovada)**. Lufga e Iconsax **não usados** (licença PENDENTE).
> Peça: carrossel LinkedIn, documento PDF 4:5, 1080×1350, 6 lâminas (`linkedin-documento-retrato`).

## 0. Estrutura das lâminas (segue `strategy.md`)

| Lâmina | Conteúdo | Numeral | Trilho (segmentos 1–5) |
|---|---|---|---|
| L1 | Capa | — | todos inativos |
| L2 | Sinal 01 | 01 | 1 atual |
| L3 | Sinal 02 | 02 | 1 passado · 2 atual |
| L4 | Sinal 03 | 03 | 1–2 passados · 3 atual |
| L5 | Sinal 04 | 04 | 1–3 passados · 4 atual |
| L6 | Sinal 05 (curto) + virada Movix Track + CTA + logo | 05 | **todos teal** (resolução) |

HIPÓTESE: a numeração 01–05 percorre L2–L6, porque a estratégia põe o 5º sinal dentro da L6. Se o copywriter mudar a estrutura (ex.: 5º sinal em L5 e L6 só fechamento), o template de sinal vale para L2–L5 com 01–04 + "05" em L5, e a L6 perde o bloco "05". Nada mais muda.

## 1. Paleta

| Token | HEX | OKLCH | Uso | Proporção aprox. |
|---|---|---|---|---|
| `--cor-fundo` | `#061335` | oklch(20.0% 0.070 264.4) | Fundo único das 6 lâminas (azul-noite derivado do azul principal) | 75% |
| `--cor-superficie` | `#0B1D4C` | oklch(25.0% 0.090 264.7) | Cartão "um lugar" da L6 | 5% (só L6) |
| `--marca-azul-principal` | `#0E2D8C` | oklch(34.9% 0.161 264.7) | Preenchimento das peças já vistas e das peças da capa | 5% |
| `--marca-azul-secundario` | `#4A7FF3` | oklch(62.1% 0.183 263.5) | Contornos, trilho passado, borda dos chips, divisória | 3% |
| `--cor-linha-inativa` | `#4C67A3` | oklch(52.0% 0.101 264.8) | Contorno das peças futuras, trilho futuro (nunca texto) | 2% |
| `--cor-texto` | `#F4F7FC` | oklch(97.5% 0.007 260.7) | Títulos, chips, CTA | 7% |
| `--cor-texto-2` | `#BFCBE2` | oklch(84.0% 0.035 263.6) | Texto de apoio, tagline | — |
| `--cor-texto-3` | `#95A5C5` | oklch(72.0% 0.050 264.2) | Rótulos mono, paginação | — |
| `--marca-teal` / `--cor-destaque` | `#2DD4BF` | oklch(78.5% 0.133 181.9) | **Só o "controle"**: palavra "controle" na capa e no CTA, numeral do sinal, peça atual, segmento atual do trilho, barra do CTA, peças alinhadas da L6 | ≤ 3% por lâmina |

Regra do teal: no máximo **3 elementos teal por lâmina** (exceto L6, onde as peças alinhadas e o trilho completo são a resolução). Teal nunca vira fundo de área grande, nunca é usado sobre branco.

### Contraste verificado (WCAG 2.x, calculado por script em 2026-12-14)

| Texto / elemento | Fundo | Razão | Uso permitido |
|---|---|---|---|
| `#F4F7FC` | `#061335` | 16,97:1 | Qualquer texto |
| `#BFCBE2` | `#061335` | 11,16:1 | Apoio (corpo) |
| `#95A5C5` | `#061335` | 7,35:1 | Rótulos mono ≥ 26 px |
| `#2DD4BF` | `#061335` | 9,79:1 | Numeral, palavra "controle" |
| `#4A7FF3` | `#061335` | 4,88:1 | Linhas; "Movix" do logo oficial fica legível |
| `#4C67A3` | `#061335` | 3,28:1 | Só não-texto (contornos ≥ 3:1) |
| `#F4F7FC` | `#0B1D4C` | 15,11:1 | Chips no cartão |
| `#4A7FF3` | `#0B1D4C` | 4,34:1 | Borda dos chips (não-texto) |
| `#2DD4BF` | `#0B1D4C` | 8,72:1 | Peças alinhadas no cartão |
| `#061335` (glifo) | `#2DD4BF` | 9,79:1 | Glifo sobre a peça acesa |
| `#F4F7FC` | `#0E2D8C` | 11,03:1 | (reserva) |
| `#2DD4BF` | `#FFFFFF` | 1,86:1 | **Proibido** |

Todas as combinações de texto passam AA para corpo (≥ 4,5:1). A estimativa preliminar do brandbook (HIPÓTESE) fica confirmada com estes números para as combinações usadas.

## 2. Tipografia

| Papel | Família (nome no CSS) | Licença | Peso | Tamanho em 1080 px | Entrelinha · tracking | Limite |
|---|---|---|---|---|---|---|
| Título da capa | Inter Display ("MX Display"), substituta da Lufga | SIL OFL 1.1 (arquivo no projeto) | 600 | 96 px | 1.04 · −0.03em | 4 linhas (o título do pedido, 66 caracteres, dá 4 linhas, medido em Chromium) |
| Título do sinal (L2–L5) | Inter Display | idem | 600 | 80 px (fallback 72 px) | 1.06 · −0.025em | 3 linhas (≈ 8 palavras, 45–55 caracteres) |
| Virada (L6) | Inter Display | idem | 600 | 64 px | 1.08 · −0.02em | 2 linhas |
| Sinal 05 (L6) | Inter Display | idem | 600 | 48 px | 1.12 · −0.015em | 2 linhas em 738 px |
| CTA (L6) | Inter Display | idem | 600 | 44 px | 1.16 · −0.01em | 2 linhas em 880 px |
| Apoio | Inter ("MX Texto") | SIL OFL 1.1 | 400 | 38 px | 1.42 · 0 | 4 linhas em 820 px (≈ 25 palavras, medido) |
| Chips de função | Inter | SIL OFL 1.1 | 500 | 30 px | 1 · 0 | 1 linha |
| Tagline (opcional, L6) | Inter | SIL OFL 1.1 | 400 | 30 px | 1.3 · 0 | 1 linha |
| Numeral do sinal | JetBrains Mono ("MX Mono") | Apache 2.0 (pacote Debian; upstream OFL) | 500 | 220 px (L2–L5) · 112 px (L6) | 0.9 · −0.04em | "01"…"05", sempre 2 dígitos |
| Rótulos / paginação | JetBrains Mono | idem | 500 | 26 px, caixa alta | 1.2 · 0.08em | **26 px é o mínimo absoluto** de qualquer texto |

**Legibilidade em miniatura:** no celular o documento aparece com ≈ 360 pt de largura, ou seja, cerca de 1/3 do canvas. Título 80 px ≈ 27 pt, apoio 38 px ≈ 13 pt, rótulo 26 px ≈ 9 pt (só informação secundária). Nada essencial abaixo de 38 px.

**Medições (Chromium + fontes do projeto, 2026-12-14):** título do pedido a 96 px = 4 linhas; títulos de teste com 8–9 palavras a 80 px = 2–3 linhas; apoio de 27 palavras a 38 px = 4 linhas; CTA literal a 44 px = 2 linhas. Se o título real passar de 3 linhas a 80 px, usar 72 px; se ainda passar, devolver ao copywriter (não reduzir mais).

Regras: frases em caixa normal (não caixa alta, exceto rótulos mono). Sem itálico. Sem sublinhado. Destaque = cor teal, só na palavra "controle". Quebras de linha manuais para evitar viúva (1 palavra sozinha na última linha) e para não separar "Movix Track".

## 3. Grid e zonas seguras

| Formato | Canvas | Margens | Zona segura / área útil | Observações |
|---|---|---|---|---|
| LinkedIn documento 4:5 | 1080×1350 | x 88 px · topo 104 px · base 96 px | x 88–992 (904 px) · y 104–1254 (1150 px) | 6 colunas de ≈ 130,7 px, gutter 24 px. Nada de texto, logo ou peça fora da área útil. Todas as páginas exatamente 1080×1350 |

Faixas verticais fixas (L2–L5):

| Faixa | y | Conteúdo |
|---|---|---|
| Trilho | 104–110 | 5 segmentos de 171,2 × 6 px, gap 12 px, raio 3 px |
| Rótulo | 134–165 | Mono 26 px `--cor-texto-3`: "SINAL 01 / 05" (L1: "5 SINAIS") |
| Herói | 200–560 | Esquerda: numeral (x 88). Direita: cluster das 5 peças (x 560–992) |
| Texto | ancorado embaixo, termina em y 1150 | Título → 32 px → apoio. Início varia com o tamanho da copy (nunca acima de y 600) |
| Rodapé | 1206–1254 | Esquerda: `icon-preto.png` 48×48. Direita: paginação mono "02 / 06" `--cor-texto-3`, alinhada à base |

Texto alinhado à esquerda sempre (nunca centralizado). O bloco de texto ancorado embaixo mantém a linha de base do título no mesmo lugar visual entre lâminas mesmo com copy de tamanho diferente.

## 4. Templates por lâmina

### L1 · Capa

- Trilho: 5 segmentos `--cor-linha-inativa`. Rótulo "5 SINAIS".
- Herói (y 196–600): 5 peças de 152 px, raio 36 px, preenchimento `#0E2D8C`, contorno 3 px `#4A7FF3`, sem glifo, nenhuma teal. Posições (canto sup. esq., rotação): P1 (120, 232, −8°) · P2 (360, 196, 5°) · P3 (610, 260, −4°) · P4 (820, 200, 9°) · P5 (470, 430, −6°).
- Título: 96 px, ancorado embaixo, termina em y 1110. "controle" em teal; resto `--cor-texto`.
- Rodapé: ícone 48 px à esquerda; à direita, "DESLIZE" mono 26 px `--cor-texto-2` + seta desenhada em CSS (linha 40 px + chevron, traço 3 px, `--cor-destaque`). É o único teal fora da palavra "controle".
- Sem logo horizontal na capa (estratégia: não parecer anúncio).

### L2–L5 · Sinal (template único)

- Trilho conforme tabela da §0: passado `#4A7FF3`, atual `#2DD4BF`, futuro `#4C67A3`.
- Numeral "0n": Mono 500, 220 px, teal, x 88, topo y 200.
- Cluster (posições fixas, iguais nas 4 lâminas, peças de 120 px, raio 28 px):
  P1 (560, 220, −6°) · P2 (736, 196, 4°) · P3 (872, 300, −3°) · P4 (600, 400, 7°) · P5 (776, 444, −4°).
  - Peça atual (= número do sinal): preenchimento teal, sem contorno, glifo 72 px centrado em `#061335`, rotação 0° (ela "endireita" — a primeira a ficar em ordem).
  - Peças passadas: preenchimento `#0E2D8C`, contorno 3 px `#4A7FF3`, sem glifo, rotação original.
  - Peças futuras: sem preenchimento, contorno 3 px `#4C67A3`.
- Título 80 px `--cor-texto` + 32 px + apoio 38 px `--cor-texto-2`, largura 904 / 820 px, ancorados em y 1150.
- Rodapé: ícone + paginação.

### L6 · Sinal 05 + virada + CTA

| Bloco | y | Especificação |
|---|---|---|
| Trilho | 104–110 | 5 segmentos teal |
| Rótulo | 134 | "SINAL 05 / 05" |
| Sinal 05 | 190–302 | "05" Mono 112 px teal em x 88; texto do sinal 48 px `--cor-texto` em x 254–992 (738 px), máx. 2 linhas, alinhado ao topo do numeral |
| Divisória | 334 | Linha 2 px, `#4A7FF3` a 40% de opacidade, 904 px |
| Virada | 366–504 | 64 px `--cor-texto`, máx. 2 linhas. Se a copy citar "Movix Track", em texto (o logo vem no rodapé) |
| Cartão "um lugar" | 544–892 | `--cor-superficie`, raio 32 px, padding 32 px, largura 904. Linha 1: 5 peças de 56 px, raio 14 px, teal, retas (0°), gap 16 px, alinhadas à esquerda. 24 px abaixo: 6 chips em 2 colunas × 3 linhas (coluna 410 px, gap 12 px): "localização", "histórico", "rotas", "comandos", "bloqueio/desbloqueio", "gestão" (nomes CONFIRMADOS; grafia/ordem final do copywriter). Chip: altura 60 px, pílula, borda 2 px `#4A7FF3`, Inter 500 30 px `--cor-texto`, padding x 24 px. Sem ícones nos chips |
| CTA | 940–1042 | Barra teal 6 × altura do bloco à esquerda (x 88), texto em x 118, 44 px, "controle" em teal, resto `--cor-texto`; texto literal da copy |
| Tagline (opcional) | 1074–1113 | Inter 30 px `--cor-texto-2`. Só se o copywriter usar (regra de tagline PENDENTE) |
| Logo | 1192–1254 | `logo-preto.png` oficial, 360 px de largura (≈ 62 px de altura), x 88, base em 1254. Respiro mínimo de 31 px (0,5 × altura) livre ao redor. Sem paginação na L6 |

Se a copy da L6 ficar mais longa que os limites, a ordem de corte é: tagline → apoio da virada → reduzir sinal 05 a 1 linha. Nunca reduzir CTA nem logo.

## 5. Imagem e glifos

- **Estilo:** só geometria própria (CSS + SVG inline). Sem fotografia, sem 3D, sem ilustração de carro, sem mockup de app (funcionamento e telas do app são PENDENTES; desenhar uma interface inventaria função). Por quê: o conceito é sobre ordem e encaixe, e a geometria o diz sem prometer nada técnico.
- **Fonte e licença:** produção própria do estúdio (desenhos abaixo). Nenhum ícone de biblioteca. Iconsax **não usado** (licença PENDENTE).
- **Glifos** — `viewBox="0 0 48 48"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="4"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, renderizados a 72 px, cor `#061335`. Mapeados ao sinal pela ordem da estratégia (se o copywriter reordenar, o glifo acompanha o tema, não a posição):

| Sinal (tema) | Lâmina | Glifo | Desenho |
|---|---|---|---|
| S1 · onde estacionou | L2 | **vaga** | 3 quadrados 14×14 rx 3 em (8,8), (26,8), (8,26) com traço contínuo; o 4º em (26,26) com `stroke-dasharray="3 6"` (a vaga que você não lembra) |
| S3 · quanto rodou / por onde passou | L3 | **percurso** | Polilinha (8,38)→(18,22)→(30,28) contínua; segmento (30,28)→(40,10) com `stroke-dasharray="3 6"`; círculo r 3,5 preenchido em (8,38) |
| S2 · carro fora das suas mãos | L4 | **distância** | Círculo r 7 preenchido em (12,24); linha (21,24)→(29,24) com `stroke-dasharray="3 6"`; círculo r 7 só contorno em (36,24) |
| S4 · cabeça no carro em lugar desconhecido | L5 | **fora do quadro** | Retângulo x 6 y 16 w 26 h 26 rx 6 contorno; círculo r 4,5 preenchido em (39,9) |
| S5 · informações espalhadas | L6 | — | Sem glifo: a resposta visual é o alinhamento das 5 peças no cartão |

## 6. Elementos gráficos recorrentes

1. **As 5 peças** (quadrado arredondado, raio ≈ 23% do lado). Eco do formato do ícone oficial, sem reproduzir o "X".
2. **Trilho de progresso** de 5 segmentos no topo.
3. **Numeral mono** teal.
4. **Rodapé** com ícone oficial + paginação mono.
5. Nada mais: sem gradiente, sem brilho, sem textura, sem sombra, sem grade de fundo. A única variação de luz permitida é zero.

## 7. Motion

Não há vídeo neste projeto. Tokens de reserva (`--easing-chegada`, `--easing-encaixe`, `--easing-saida`, durações 600/900/300 ms) em `tokens.css`, caso a peça seja animada depois. Texto em movimento: só opacidade + 24 px de deslocamento vertical; nunca girar ou escalar texto.

## 8. 3D

Não se aplica (peça simples, estática; 3D não acrescenta e exigiria inventar um veículo/produto).

## 9. Moodboard (inspiração — não reproduzir)

| Referência | O que tirar dela | Link |
|---|---|---|
| Apple (páginas de produto) | Uma ideia por tela, tipografia grande como protagonista, muito respiro | https://www.apple.com/br/ |
| Tesla (app e telas de controle do veículo) | Sensação de "veículo como produto digital", sobriedade, paleta contida | https://www.tesla.com/ |
| Linear (site e interface) | Fundo escuro com contraste preciso, mono para metadados, acento de cor único e disciplinado | https://linear.app/ |
| Painel de instrumentos à noite (genérico, sem marca) | Azul-noite, poucas luzes acesas, a luz acesa significa estado | — |

Nenhum layout, ícone, texto, fonte proprietária ou captura dessas marcas é usado. A leitura do que inspira é HIPÓTESE (brandbook).

## 10. Do / Don't

| Fazer | Não fazer |
|---|---|
| Fundo `#061335` liso nas 6 lâminas | Gradiente, brilho radial, glow, partículas, grade de fundo |
| Teal só no que é "controle" (≤ 3 elementos/lâmina) | Teal decorativo, teal sobre claro, teal em área grande |
| Peças geométricas próprias e glifos da §5 | Mapa, pin (de qualquer cor), radar/ondas concêntricas, satélite, cadeado, escudo, sirene, carro com cadeado, silhueta de ladrão |
| Paleta só azul/teal/neutros frios | Vermelho, laranja ou amarelo de alerta; triângulo de aviso |
| Logo oficial `logo-preto.png` sem alteração, 360 px na L6 | Recriar, recolorir, contornar, aplicar sombra ou pôr o logo sobre o cartão `#0B1D4C` ou sobre `#0E2D8C` |
| Texto à esquerda, título ancorado embaixo, rótulos mono | Texto centralizado, caixa alta em frases, itálico |
| Mesmo cluster e posições em L2–L5 (progressão legível) | Reposicionar peças por lâmina; trocar o tamanho das peças |
| Chips só com os nomes CONFIRMADOS das funções | Mockup de app, telas, dados de velocidade/posição, números inventados |
| Inter Display / Inter / JetBrains Mono do projeto | Lufga, Iconsax ou qualquer fonte/ícone sem licença no repositório |

## 11. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Carrossel (6 PNG + PDF multipágina) | HTML/CSS + Playwright (`ferramentas/exportar-design.mjs`), importando `criacao/tokens.css` | Texto real e editável, fontes do projeto, medidas exatas em px, glifos SVG inline. Sem motion nem 3D |
| Legenda | — (copywriter) | Texto |

Validação: `node ferramentas/validar-midia.mjs <arquivo> --formato linkedin-documento-retrato`.

## 12. Crítica (passe próprio, estilo `impeccable critique`, antes da produção)

| Risco | Correção aplicada |
|---|---|
| "Dark mode tech" genérico | Um único acento com significado fixo (teal = controle), motivo próprio (peças → encaixe) e progressão; nada de glow nem gradiente |
| Peças lidas como "ícones de app" sem sentido | Glifos só na peça acesa e ligados ao sinal; as demais são forma pura (estado) |
| L6 densa | Orçamento vertical fechado na §4 com ordem de corte; CTA e logo protegidos |
| Rótulos pequenos na miniatura | Rótulos são secundários; mínimo 26 px; tudo que carrega sentido ≥ 38 px |
| Logo "Movix" azul sobre fundo escuro | Fundo `#061335` dá 4,88:1 ao azul do logo; proibido sobre `#0E2D8C` (3,17:1) |

Pendente: crítica da peça renderizada (modo *Persuade*) após a produção do `graphic-designer`.
