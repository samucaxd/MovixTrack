# Direção de arte — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b1-post` · Agente: art-director · Data: 2026-12-14 · Versão vigente: v01
> Status da identidade usada: cores-base, famílias tipográficas e logotipo **CONFIRMADOS** (`marca/`); papéis de cor, neutras, escala, grade e ilustração são **RECOMENDAÇÃO (não aprovada)**, herdadas do sistema do projeto 2026-001 para manter as campanhas coerentes.
> Tokens: `criacao/tokens.css`. Conceito: `criacao/creative-concept.md`.

## 1. Paleta

| Token | HEX | OKLCH | Uso | Proporção |
|---|---|---|---|---|
| `--cor-fundo` | `#061335` | 20.0% 0.070 264.4 | Chão da peça | ~70% |
| `--cor-fundo-profundo` | `#030A26` | 15.9% 0.060 265.6 | Corpo do celular | ~8% |
| `--cor-tela` | `#071740` | 22.2% 0.081 264.3 | Vidro da tela | ~6% |
| `--cor-superficie-sutil` | `#0B1D4C` | 25.0% 0.090 264.7 | Cartões da tela | ~8% |
| `--marca-azul-principal` (via `--cor-brilho` a 55%) | `#0E2D8C` CONFIRMADO | 34.9% 0.161 264.7 | Brilho radial atrás do celular | atmosfera |
| `--cor-linha` = azul secundário | `#4A7FF3` CONFIRMADO | 62.1% 0.183 263.5 | Contorno do CTA, curva de rota, linha do tempo | ~2% |
| `--cor-voce` = teal | `#2DD4BF` CONFIRMADO | 78.5% 0.133 181.9 | **Reservado:** "na palma da mão." e o ponto do veículo. Nada mais | ~2% |
| `--cor-texto` | `#F4F7FC` | 97.5% 0.007 260.7 | Headline linha 1, CTA | — |
| `--cor-texto-2` | `#BFCBE2` | 84.0% 0.035 263.6 | Texto de apoio | — |

**Contraste verificado** (WCAG 2.x, cálculo de luminância relativa, 2026-12-14) sobre `--cor-fundo`: `#F4F7FC` 16,97:1 · `#BFCBE2` 11,16:1 · teal 9,79:1 · `#4A7FF3` 4,88:1 (só traço/contorno e o "Movix" do logo; nunca texto corpo) · `#0E2D8C` 1,54:1 (só atmosfera, nunca texto). Todos os textos passam AA para corpo. A estimativa do brandbook (branco sobre `#0E2D8C` ≈ 11,9:1) foi confirmada: 11,85:1.

## 2. Tipografia

| Papel | Família (token) | Licença | Peso | Tamanho em 1080 px | Entrelinha / tracking |
|---|---|---|---|---|---|
| Headline | Inter Display, `"MX Display"`. Substitui a Lufga (CONFIRMADA como escolha, mas sem arquivo nem licença: PENDENTE) | SIL OFL 1.1 (arquivo e licença no projeto) | 600 | 104 px (2 linhas; a mais longa ≈ 776 px) | 1.02 / -0.03em |
| Apoio | Inter, `"MX Texto"` (CONFIRMADA) | SIL OFL 1.1 | 400 | 40 px (2 linhas; a mais longa ≈ 553 px) | 1.35 / 0 |
| CTA | Inter, `"MX Texto"` | SIL OFL 1.1 | 500 | 30 px (≈ 353 px) | 1 / 0 |

- Inter Display e não outra geométrica (ex.: Outfit) porque foi a substituta usada no projeto 2026-001: uma substituta só, até a Lufga chegar. HIPÓTESE: a troca para Lufga exige apenas alterar o `@font-face` de `"MX Display"`, mas as larguras mudam e a quebra da headline precisa ser rechecada.
- JetBrains Mono não entra: a peça não tem número nem informação de sistema.

## 3. Grade e zona segura

| Formato | Canvas | Margens | Zona segura | Observações |
|---|---|---|---|---|
| `instagram-feed-retrato` | 1080×1350 | 96 px nos quatro lados; 6 colunas de 128 px, gutter 24 | Todo texto e o logo dentro de x 96–984, y 96–1254 | HIPÓTESE: a grade do perfil mostra o post 4:5 recortado em 3:4 (≈ 34 px a menos de cada lado); as margens de 96 px cobrem esse recorte. Só o celular pode sair do canvas, e só pela borda inferior |

**Mapa da peça** (coordenadas do canto superior esquerdo; valores em `tokens.css`):

| Bloco | x | y | Tamanho |
|---|---|---|---|
| Logo oficial | 96 | 96 | 264 px de largura (≈ 46 px de altura) |
| Headline (2 linhas) | 96 | 232 | ≈ 212 px de altura |
| Apoio (2 linhas) | 96 | 484 | ≈ 108 px de altura |
| Celular | 624 | 656 | 360×744, termina em y 1400 (50 px cortados) |
| CTA (pílula) | 96 | 1182 | altura 72, largura ≈ 421 |

Leitura em Z: logo → headline → apoio → celular → CTA. O quadrante inferior esquerdo fica vazio de propósito. Não preencher.

## 4. Imagem: ilustração de UI abstrata em HTML/CSS

- **Por quê:** não há interface real do app fornecida (PENDENTE). Usar imagem de terceiros está proibido nesta peça. Um mock realista inventaria funções e números. A tela abstrata mostra as três ideias do apoio sem prometer nada técnico.
- **Celular:** retângulo 360×744, raio 64, preenchimento `--cor-fundo-profundo`, borda 2 px `--cor-borda-celular`. Sem notch, sem ilha, sem botões laterais: nada que copie hardware de marca nenhuma. Tela com inset de 12 px, raio 52 e cor `--cor-tela`, padding 24.
- **Cartões da tela** (largura 288, raio 28, `--cor-superficie-sutil`), de cima para baixo, na ordem do texto de apoio:
  1. **Localização** (y 716, 184 px): ponto teal de 28 px com halo `box-shadow: 0 0 40px var(--cor-halo-voce)`, à esquerda; duas linhas-esqueleto à direita (160 e 112 px). Sem mapa, sem grade de ruas, sem anéis concêntricos.
  2. **Histórico** (y 916, 184 px): linha do tempo vertical com 4 pontos de 12 px ligados por um traço de 2 px `--cor-linha`. O primeiro ponto é teal e os demais são `--cor-linha` a 60%. Cada ponto tem uma linha-esqueleto ao lado (larguras 168, 120, 144, 96).
  3. **Rotas** (y 1116, 260 px, cortado pela borda): uma curva em S, SVG inline, traço de 4 px `--cor-linha` com pontas arredondadas. Começa num círculo vazado de 12 px e termina num ponto teal de 16 px. A curva fica solta sobre o cartão, sem mapa.
- Linhas-esqueleto: altura 10, raio 5, `--cor-esqueleto`. **Nenhum texto, número, ícone ou horário dentro da tela.**
- **Brilho:** `radial-gradient` circular de raio 560 px centrado em (804, 1040), indo de `--cor-brilho` a transparente. É a única "luz" da peça.
- Fonte e licença: produção própria do estúdio (HTML/CSS/SVG), sem asset externo.

## 5. Elementos gráficos

- Pílula de CTA: contorno de 2 px `--cor-linha`, raio 36, padding x 32, sem preenchimento.
- O par teal (palavra + ponto) é a assinatura da peça. Não somar um terceiro elemento teal.

## 6. Logotipo

- **Decisão:** usar o logo oficial `marca/logotipos/movix-track/logo-preto.png`, a versão para fundos escuros (CONFIRMADO em `marca/logotipos/LEIAME.md`), com 264 px de largura e proporção mantida.
- Isto **substitui a HIPÓTESE do briefing §5** ("sem logotipo em arquivo — marca escrita em tipografia"): os PNG oficiais existem desde 2026-12-08 e foram usados no projeto 2026-001. O brandbook proíbe simular logotipo, e escrever "Movix Track" em tipografia funcionaria como logo falso. Contraste do "Movix" (`#4A7FF3`) sobre `--cor-fundo`: 4,88:1, adequado para logo.
- Se o Creative Director mantiver a regra "sem arquivo", a alternativa é: nenhum nome de marca na arte (a marca vai na legenda e no perfil). Não usar wordmark tipográfico.

## 7. Motion e 3D

Não se aplicam a esta peça. Se houver desdobramento, os tokens são `--easing-suave` / `--easing-preciso`, 600/400 ms (ver `creative-concept.md`). 3D: não usar. Ver `marca/brandbook/04-motion-e-3d.md` (PENDENTE).

## 8. Moodboard (inspiração, não reproduzir)

| Referência | O que tirar dela | Link |
|---|---|---|
| Apple (páginas de produto) | Um objeto por quadro, fundo escuro, muito espaço, luz que vem de trás | https://www.apple.com/br/ |
| Tesla (comunicação do app) | O carro como coisa que se controla do bolso, tom sereno | https://www.tesla.com/ |
| Linear (site) | Esqueletos de interface sóbrios e traço fino | https://linear.app/ |

Referências do usuário (CONFIRMADO). A leitura do que tirar de cada uma é HIPÓTESE. Não copiar layout, mockup, ícone, fonte nem texto dessas marcas.

## 9. Do / Don't

| Fazer | Não fazer |
|---|---|
| Teal só em "na palma da mão." e no ponto do veículo | Teal em CTA, borda ou decoração |
| Tela abstrata: pontos, traços e esqueletos | Mapa de ruas, pin de mapa, radar, anéis concêntricos, cadeado, escudo, carro desenhado |
| Celular cortado só pela borda inferior | Celular inclinado, com mão desenhada ou mockup de iPhone |
| Fundo liso com um brilho radial | Gradiente linear de tela inteira, roxo, partículas, brilho "IA" |
| Logo oficial `logo-preto.png` | Wordmark digitado, logo recolorido ou redesenhado |
| Textos literais de `copy.md` | Números, horários, km, nomes de rua, "tempo real", "rastreador" |

## 10. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Post 4:5 | HTML/CSS + SVG inline → PNG (Playwright), skill `design-grafico` | Tudo é vetorial e construído pelo próprio estúdio. Os tokens são reutilizáveis e editáveis. Blender e HyperFrames seriam excesso para uma peça estática |
