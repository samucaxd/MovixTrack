# Direção de arte — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (linha de base da medição de economia de tokens, briefing B1). Nada é publicado.
> Projeto: `2026-002-teste-tokens-b1-post` · Agente: art-director · Data: 2026-12-14 · Conceito: "Antes, agora, depois" (`criacao/creative-concept.md`)
> Status da identidade usada: cores-base, Inter, JetBrains Mono, logotipo PNG e direção estética **CONFIRMADOS** (IV, usuário 2026-12-08). Papéis de cor, neutras, derivadas, escala, grid, glifos e substituta da Lufga: **RECOMENDAÇÃO (não aprovada)**.
> Tokens: `criacao/tokens.css` · Licenças: `producao/recursos/LICENCAS.md` · Reuso: paleta de papéis e fontes já usadas no projeto `2026-001-demo-agents-movix` (mesmos valores e arquivos, regra 9 do estúdio).

## 1. Paleta

Contraste: razões WCAG 2.x calculadas por script (fórmula de luminância relativa sRGB) em 2026-12-14; OKLCH convertido pelo mesmo script. Isso confirma, com cálculo, a estimativa preliminar do IV para as combinações usadas aqui.

| Token | HEX | OKLCH | Uso | Proporção aprox. | Status |
|---|---|---|---|---|---|
| `--marca-azul-principal` | `#0E2D8C` | `oklch(34.9% 0.161 264.7)` | Só no brilho radial atrás do aparelho | ~10% (difuso) | CONFIRMADO (cor) |
| `--marca-azul-secundario` | `#4A7FF3` | `oklch(62.1% 0.183 263.5)` | Traço do **histórico** (pontilhado) e seu glifo; está também no logo | ~1% | CONFIRMADO (cor) |
| `--marca-teal` | `#2DD4BF` | `oklch(78.5% 0.133 181.9)` | **Agora e o que vem**: ponto de localização, linha de rota, destino, seta do CTA | ~2% | CONFIRMADO (cor) |
| `--cor-fundo` | `#061335` | `oklch(20.0% 0.070 264.4)` | Fundo da peça (azul-noite) | ~55% | RECOMENDAÇÃO |
| `--cor-tela` | `#081840` | `oklch(22.5% 0.079 264.3)` | Tela do app ilustrativo (área do mapa) | ~15% | RECOMENDAÇÃO |
| `--cor-superficie` | `#0B1D4C` | `oklch(25.0% 0.090 264.7)` | Painel inferior da tela | ~5% | RECOMENDAÇÃO |
| `--cor-mapa` | `#13265C` | `oklch(28.9% 0.100 265.7)` | Linhas do mapa abstrato (decorativo, 1,2:1 sobre a tela, de propósito) | <1% | RECOMENDAÇÃO |
| `--cor-moldura` | `#030A26` | `oklch(15.9% 0.060 265.6)` | Corpo do aparelho | ~5% | RECOMENDAÇÃO |
| `--cor-texto` | `#F4F7FC` | `oklch(97.5% 0.007 260.7)` | Headline, rótulos, CTA, anel do ponto | ~5% | RECOMENDAÇÃO |
| `--cor-texto-2` | `#BFCBE2` | `oklch(84.0% 0.035 263.6)` | Subtítulo | ~2% | RECOMENDAÇÃO |
| `--cor-texto-3` | `#95A5C5` | `oklch(72.0% 0.050 264.2)` | Nota "Interface ilustrativa"; barras de texto simulado (com opacidade) | <1% | RECOMENDAÇÃO |

**Contraste verificado (texto ou elemento sobre fundo):**

| Combinação | Razão | Uso permitido |
|---|---:|---|
| `--cor-texto` sobre `--cor-fundo` | 16,97:1 | Qualquer texto |
| `--cor-texto-2` sobre `--cor-fundo` | 11,16:1 | Corpo (subtítulo) |
| `--cor-texto-3` sobre `--cor-fundo` | 7,35:1 | Texto pequeno (nota) |
| `--marca-teal` sobre `--cor-fundo` | 9,79:1 | Glifos, seta, texto se preciso |
| `--marca-azul-secundario` sobre `--cor-fundo` | 4,88:1 | Glifos e traço (≥ 3:1 para elementos gráficos); o "Movix" do logo passa |
| `--marca-teal` sobre `--cor-tela` | 9,28:1 | Rota e ponto na tela |
| `--marca-azul-secundario` sobre `--cor-tela` | 4,63:1 | Pontilhado do histórico na tela |
| `--cor-texto` sobre `--cor-tela` | 16,10:1 | Anel do ponto de localização |
| `--marca-teal` sobre `--cor-superficie` | 8,72:1 | Glifos do seletor no painel |
| `--marca-azul-secundario` sobre `--cor-superficie` | 4,34:1 | Glifo pontilhado no painel |

Regras: teal **nunca** em área grande (máx. traços de 5 px e o disco de 20 px); **sem** gradiente linear de tela inteira, sem roxo e sem brilho além do único brilho radial descrito na §5.

## 2. Tipografia

| Papel | Família (nome no CSS) | Arquivo · licença | Peso | Tamanho em 1080 px | Entrelinha · tracking | Status |
|---|---|---|---|---|---|---|
| Headline | Inter Display (`"MX Display"`), **substituta da Lufga** | `InterDisplay-SemiBold.otf` · SIL OFL 1.1 | 600 | **92 px** (mín. 80 px se a copy passar de 2 linhas a 92) | 1,02 · −0,03em | **HIPÓTESE**: substituta provisória; a Lufga (CONFIRMADA como escolha) segue sem arquivo e sem licença |
| Subtítulo | Inter (`"MX Texto"`) | `Inter-Regular.otf` · SIL OFL 1.1 | 400 | **34 px** | 1,35 · 0 | Família CONFIRMADA; escala RECOMENDAÇÃO |
| Rótulos (3) | Inter (`"MX Texto"`) | `Inter-SemiBold.otf` · SIL OFL 1.1 | 600 | **36 px** | 1,2 · −0,01em | Idem |
| CTA | Inter (`"MX Texto"`) | `Inter-SemiBold.otf` | 600 | **32 px** | 1,2 · 0 | Idem |
| Nota "Interface ilustrativa" | JetBrains Mono (`"MX Mono"`) | `JetBrainsMono-Medium.ttf` · Apache 2.0 (cópia Debian; o projeto original também distribui em OFL 1.1) | 500 | **24 px**, caixa alta | 1,2 · +0,06em | Família CONFIRMADA (papel "informação de sistema") |

- Por que Inter Display, e não outra fonte do Google Fonts: é o corte de tamanho óptico da própria Inter, que já é a fonte de texto CONFIRMADA. A peça fica com **uma família só** (mais coesa e premium) e o arquivo e a licença já estão verificados no estúdio. A Lufga é uma geométrica de terminais arredondados e a Inter Display é uma grotesca neo: a troca muda o caráter da headline. Quando a Lufga chegar com licença, refazer a headline com ela (esperado: tracking ~−0,02em e tamanho ~4% menor). HIPÓTESE.
- Medidas reais (Pillow + arquivos do projeto): "Saiba mais no link da bio" a 32 px = 379 px; "Localização" a 36 px = 208 px; uma headline de ~30 caracteres a 92 px = ~1.306 px (cabe em 2 linhas de 888 px).
- Hierarquia (ordem de leitura): headline > tela > rótulos > subtítulo > CTA > logo > nota. O logo fica pequeno de propósito: em post de apresentação, quem identifica é a peça inteira (cor + símbolos), e o logo assina.
- Caixa: frases em caixa normal (sentence case). Caixa alta só na nota mono.
- Proibido: itálico, sublinhado, texto em teal sobre fundo claro (a peça não tem fundo claro), mais de 3 pesos visíveis.

## 3. Grid e zonas seguras: `instagram-feed-retrato` (1080×1350)

| Item | Valor |
|---|---|
| Canvas | 1080×1350 px, PNG, sRGB |
| Margens | 96 px nas laterais, 96 px no topo, 96 px na base. Área útil: x 96–984, y 96–1254 (888×1158) |
| Colunas | 6 colunas de 128 px, calha de 24 px. Início das colunas: x 96 · 248 · 400 · 552 · 704 · 856 |
| Linha de base | Múltiplos de 8 px |
| Zona segura de recorte da grade do perfil | HIPÓTESE (sem verificação externa nesta rodada): a grade do perfil mostra recorte 3:4 central (~1012×1350, corta ~34 px de cada lado). Tudo o que importa já fica em x 96–984. Se o recorte ainda fosse 1:1 (y 135–1215), cairiam o logo e a nota, mas headline, tela e rótulos ficariam visíveis: aceitável |
| Sobreposições do feed | Imagem estática não tem UI sobreposta, exceto o ícone de marcação de pessoas (canto inferior esquerdo) se houver marcação. HIPÓTESE: não marcar perfis neste post |

### Mapa de zonas (coordenadas absolutas do canvas)

| Zona | Conteúdo | Caixa (x, y, largura × altura) | Alinhamento |
|---|---|---|---|
| Z1 Assinatura | Logo horizontal `logo-preto.png` (versão para fundo escuro) | x 96, y 96, **altura 44 px** (largura ≈ 255 px, proporção 10285:1776 mantida) | Esquerda |
| Z2 Headline | `[HEADLINE — copy.md]` | x 96, y 216, 888 × até 188 (2 linhas) | Esquerda, alinhada à coluna 1 |
| Z3 Subtítulo | `[SUBTÍTULO — copy.md]` | x 96, topo = base da headline + 32 px (~y 436), 736 × até 92 (2 linhas, colunas 1–5) | Esquerda |
| Z4 Produto | Aparelho + tela ilustrativa (§4) | Corpo: x 552–984 (colunas 4–6, 432 px), y 616 → 1504 (**sangra 154 px pela base**) | Direita, rente à margem direita |
| Z5 Legenda (3 rótulos) | Glifo 48 px + rótulo 36 px, uma linha cada | Colunas 1–3 (x 96–480). Centros das linhas: **y 792 · 888 · 984** (passo 96). Glifo em x 96; texto em x 168 | Esquerda; o centro do bloco (y 888) fica na altura do centro do mapa |
| Z6 CTA | `"Saiba mais no link da bio"` + seta própria 32 px teal (12 px de distância) | x 96, centro da linha em y 1164; largura total ≈ 424 px (termina em x ≈ 520, a 32 px do aparelho) | Esquerda |
| Z7 Nota | "INTERFACE ILUSTRATIVA" (mono 24 px, `--cor-texto-3`) | x 96, base em y 1254 (~302 px de largura) | Esquerda |

Espaço vazio é parte do sistema: entre Z3 e Z5 ficam ≥ 150 px livres à esquerda. Não preencher.

## 4. Imagem: interface ilustrativa (UI) em HTML/CSS + SVG próprio

**Por que UI e não fotografia, ilustração figurativa ou 3D:** não há fotos licenciadas (BR §5); o produto é vivido **pelo app**; e uma tela abstrata comunica "num só app" de forma direta, sem descrever funcionamento. 3D não acrescenta nada a uma peça estática simples.

**Aparelho (genérico, desenho próprio):**
- Corpo: retângulo x 552–984, y 616–1504, raio 72 px, `--cor-moldura`, borda 2 px `rgb(244 247 252 / 0.16)`.
- Tela: recuo de 12 px (x 564–972, topo y 628), raio 60 px, `--cor-tela`.
- **Sem** entalhe, "ilha", botões, câmera, reflexo especular ou logo de fabricante.

**Conteúdo da tela (coordenadas do canvas), tudo abstrato:**

| Camada | Desenho | Cor |
|---|---|---|
| Barra superior simulada | Pílula 120×14 em (596, 664) e círculo Ø28 em (916, 657). Sem texto, sem horário, sem bateria | `--cor-texto-3` a 35% · `--cor-superficie` |
| Mapa abstrato | Área y 716–1084. 6–8 curvas orgânicas (tipo curva de nível / quadras suaves), traço 2 px, sem nomes, sem números, sem pins | `--cor-mapa` |
| **Histórico** (o que passou) | Caminho curvo de (600, 1060) até o ponto (716, 860). Traço 5 px, `stroke-dasharray: 0 14`, pontas redondas (vira uma fileira de pontos) | `--marca-azul-secundario` |
| **Localização** (agora) | Em (716, 860): disco Ø20 teal + anel Ø32 com traço 4 px `--cor-texto` + halo estático Ø56 teal a 18%. **Um só** halo, sem ondas concêntricas (não é radar) | `--marca-teal`, `--cor-texto` |
| **Rota** (o que vem) | De (716, 860) para a direita até x 860, curva de raio 24 px, sobe até y 772. Traço 5 px contínuo, pontas redondas | `--marca-teal` |
| Destino | Quadrado vazado 20×20, traço 4 px, raio 4, centrado em (860, 760) | `--marca-teal` |
| Painel inferior | Topo em y 1110, x 564–972, raio superior 36 px. Alça 48×6 centrada em y 1126. Seletor de 3 segmentos (x 588–948, y 1156–1220, raio 20, fundo `--cor-fundo`) com os **mesmos 3 glifos** a 28 px, sem texto. Duas barras de texto simulado (240×14 e 160×14, y 1248 e 1276) | `--cor-superficie`; barras `--cor-texto-3` a 35% e 20% |

**Glifos próprios** (grade 48×48, `fill="none"` salvo o disco, traço 3,5 px, pontas e junções redondas). São idênticos aos traços da tela; essa repetição é o conceito:

| Glifo | Desenho | Cor |
|---|---|---|
| `localizacao` | Disco r 7 no centro (24, 24) + anel r 13 com traço 3,5 | disco teal, anel `--cor-texto` |
| `historico` | Curva de (8, 40) a (36, 12) com `stroke-dasharray: 0 7.5` (pontos) | `--marca-azul-secundario` |
| `rota` | Ponto r 4 em (10, 38) → linha horizontal até x 30, curva r 6, sobe até y 18 → quadrado vazado 10×10 centrado em (32, 12) | `--marca-teal` |
| `seta` (CTA) | Linha de (8, 24) a (38, 24) + ponta em V (28, 14)–(38, 24)–(28, 34) | `--marca-teal` |

Ícones de biblioteca: **não usar**. O Iconsax segue com licença PENDENTE (IV).

## 5. Elementos gráficos

- **Brilho radial único** atrás do aparelho: `radial-gradient(circle 520px at 768px 980px, rgb(14 45 140 / 0.55), transparent)`. É a "luz de produto" e não se repete.
- **Código de traço** (assinatura reutilizável, RECOMENDAÇÃO): pontilhado = passou · ponto com anel = agora · linha contínua com quadrado vazado = vai.
- Sem textura, sem grão, sem vidro fosco, sem sombras projetadas pesadas, sem molduras ou cartões em volta do texto.

## 6. Hierarquia e placeholders (copy em paralelo)

| Ordem | Elemento | Placeholder no HTML | Regra de tamanho da copy |
|---|---|---|---|
| 1 | Headline | `[HEADLINE]` | ≤ 2 linhas a 92 px (≈ 40 caracteres) |
| 2 | Subtítulo | `[SUBTÍTULO]` | ≤ 2 linhas a 34 px em 736 px (≈ 80 caracteres) |
| 3 | Rótulos | `[RÓTULO 1 — localização]`, `[RÓTULO 2 — histórico]`, `[RÓTULO 3 — rotas]` | 1 palavra ou até ~16 caracteres cada (cabem 312 px a 36 px); ordem fixa: localização, histórico, rotas, ligada aos glifos |
| 4 | CTA | `Saiba mais no link da bio` (CONFIRMADO, BR) | Fixo |
| 5 | Logo | `logo-preto.png` | Altura 44 px |
| 6 | Nota | `Interface ilustrativa` | Fixo; obrigatório |

O `graphic-designer` substitui os placeholders pelo texto aprovado de `criacao/copy.md`. O subtítulo pode repetir a sequência dos rótulos; se ficar redundante, a sugestão vai ao Creative Director, sem mexer na copy.

## 7. Moodboard (inspiração: não reproduzir)

| Referência | O que tirar dela | O que **não** tirar | Link |
|---|---|---|---|
| Apple: fotografia de produto | Objeto único sobre fundo escuro, muito vazio, luz que nasce de trás | Formato de aparelho, "ilha", layouts e tipografia (SF Pro é proprietária) | https://www.apple.com |
| Tesla: app do veículo | A sensação de controle calmo pelo app, poucas ações e muito respiro | Telas, ícones e silhueta de carro | https://www.tesla.com |
| Linear: interface e site | Precisão, traços finos, contenção de cor em UI escura | Gradientes, layouts de página e ícones | https://linear.app |
| Legendas cartográficas (convenção geral de mapas) | Legenda como chave de leitura: símbolo + palavra | Mapas reais, nomes de lugares | — (convenção, sem obra específica) |

## 8. Motion (registro para peças futuras; não há vídeo nesta rodada)

RECOMENDAÇÃO (não aprovada), base "animações suaves" (CONFIRMADO, `04-motion-e-3d.md`):
- Curvas: `--easing-entrada: cubic-bezier(0.16, 1, 0.3, 1)` (desaceleração longa) · `--easing-traco: cubic-bezier(0.65, 0, 0.35, 1)` (desenho de linha) · `--easing-saida: cubic-bezier(0.7, 0, 0.84, 0)`.
- Durações: textos 600 ms; traços 900–1200 ms na ordem pontilhado → ponto → rota; intervalo entre camadas 120 ms.
- Texto em movimento: entra por opacidade + 24 px de deslocamento vertical, nunca letra a letra; nada de pulsar o ponto (lembra radar).
- Ferramenta: HyperFrames + GSAP, reaproveitando estes tokens.

## 9. 3D

Não se aplica. Se um dia houver: aparelho genérico com material acetinado escuro, luz principal de recorte por trás (coerente com o brilho radial), lente 85 mm equivalente e movimento de câmera lento em arco. RECOMENDAÇÃO.

## 10. Do / Don't

| Fazer | Não fazer |
|---|---|
| Tela saindo pela base do post (a mão fica subentendida) | Desenhar mão, rosto, carro ou chave |
| Ponto com anel e um halo estático para "agora" | Pin vermelho, gota de mapa, ondas de radar, satélite, globo, mira |
| Mapa abstrato, sem texto | Ruas com nome, endereços, coordenadas, horários, velocidades, km, % de bateria |
| Glifos próprios repetidos na legenda e na tela | Ícones de biblioteca (Iconsax segue PENDENTE) ou emojis |
| Muito vazio; 3 cores de destaque no máximo, cada uma com uma função | Gradiente roxo, neon, vidro fosco, partículas, "brilho de IA" |
| Logo oficial `logo-preto.png` sem alteração, altura 44 px | Recolorir, recortar o ícone do logo, aplicar sombra ou contorno |
| Nota "Interface ilustrativa" visível | Fazer a tela parecer captura real do app |
| Aparelho genérico desenhado em CSS | Silhueta reconhecível de um fabricante |

## 11. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Post `instagram-feed-retrato` 1080×1350 | HTML/CSS + SVG inline, export PNG com Playwright (skill `design-grafico`); validar com `node ferramentas/validar-midia.mjs <png> --formato instagram-feed-retrato` | Peça estática, tipográfica e vetorial: editável, precisa ao pixel, com fontes do projeto. HyperFrames e Blender seriam excesso |

Notas de produção para o `graphic-designer`:
- Importar `criacao/tokens.css`. As fontes já estão em `producao/recursos/fontes/` (cópias conferidas com `cmp`, licenças ao lado) e o logo em `producao/recursos/logotipos/logo-preto.png`.
- Antes do export, confirmar o carregamento com `document.fonts.check('600 92px "MX Display"')` (e o mesmo para "MX Texto" e "MX Mono").
- Sugestão de arquivo: `producao/arquivos-fonte/post/post-v01.html` → `entrega/finais/post-v01.png` (versões novas viram v02, v03…).

## 12. Crítica antes da produção (passe de autocrítica, critérios do `impeccable critique`)

- Risco de genérico ("app escuro com mapa"): mitigado pelo código de três traços, que dá à tela um **significado** (passado, agora, próximo) e liga a tela à legenda. Mantido.
- Risco de clichê de rastreamento: halo único e estático, sem pin, sem radar; o veículo aparece como ponto neutro. Mantido.
- Risco de excesso de elementos (7 zonas numa peça): a legenda não tem linhas de chamada e o subtítulo é limitado a 2 linhas. Se a peça renderizada parecer cheia, **retirar as duas barras de texto simulado do painel** antes de mexer em qualquer outra coisa.
- Pendente: crítica sobre o PNG renderizado (modo *Persuade*) quando a peça existir.
