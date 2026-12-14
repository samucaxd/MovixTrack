# Direção de arte — Teste tokens B3 — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste (medição de economia de tokens, briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: art-director · Data: 2026-12-14 · Conceito: "O ponto" (`criacao/creative-concept.md`)
> Status da identidade usada: cores-base `#0E2D8C` / `#4A7FF3` / `#2DD4BF`, famílias Inter e JetBrains Mono, logo PNG oficial e direção "premium, minimalista, tecnológica, sem estética de rastreamento" = **CONFIRMADO** (brandbook 02). Todo o resto (neutras derivadas, papéis, escalas, grid, motion, câmera) = **RECOMENDAÇÃO (não aprovada)**. Lufga e Iconsax: **bloqueados** (licença PENDENTE) — não usar.
> Tokens: `criacao/tokens.css` (todos os valores abaixo existem lá com o mesmo nome).
> Texto exato das cenas: copywriter (`criacao/roteiro-reels-onde-esta.md`). Esta direção vale para blocos de 2–6 palavras; se o roteiro exceder isso, o Creative Director arbitra.

---

## 1. Ponto de vista em uma frase

Um único ponto de luz teal sobre azul-noite calmo: a pergunta é tipografia, a resposta é esse ponto, e a câmera só se move para mostrar que ele estava na palma da sua mão.

## 2. Paleta

Neutras derivadas do azul principal (mesma matiz ≈ 264°), reaproveitadas do sistema do projeto 2026-001 para coerência da marca. Valores OKLCH calculados (sRGB → OKLab).

| Token | HEX | OKLCH | Uso | Proporção na tela |
|---|---|---|---|---|
| `--cor-fundo` | `#061335` | oklch(20.0% 0.070 264.4) | Azul-noite: chão de todo o vídeo e da capa | ~70% |
| `--cor-fundo-profundo` | `#030A26` | oklch(15.9% 0.060 265.6) | Vinheta das bordas; moldura (bezel) do celular | ~8% |
| `--cor-superficie` | `#0B1D4C` | oklch(25.0% 0.090 264.7) | Quarteirões/parque/água do mapa; painel inferior do app | ~10% |
| `--cor-superficie-2` | `#16285E` | oklch(29.7% 0.099 266.4) | Barras-esqueleto da UI; estados de apoio | <2% |
| `--marca-azul-principal` | `#0E2D8C` | oklch(34.9% 0.161 264.7) | Brilho radial atrás do eixo central (`--cor-brilho`, 55% de opacidade) — nunca gradiente linear de tela inteira | ~5% (difuso) |
| `--cor-linha` = `--marca-azul-secundario` | `#4A7FF3` | oklch(62.1% 0.183 263.5) | Avenidas do mapa (opacidade 0,55), borda fina do celular | ~3% |
| `--cor-linha-inativa` | `#4C67A3` | oklch(52.0% 0.101 264.8) | Ruas secundárias do mapa (opacidade 0,35) | ~2% |
| `--cor-texto` | `#F4F7FC` | oklch(97.5% 0.007 260.7) | Toda tipografia principal | ~4% |
| `--cor-texto-2` | `#BFCBE2` | oklch(84.0% 0.035 263.6) | Tagline, texto de apoio | <1% |
| `--cor-texto-3` | `#95A5C5` | oklch(72.0% 0.050 264.2) | Rótulo mono opcional (só ≥ 32 px, nunca informação crítica) | <1% |
| `--cor-ponto` = `--marca-teal` | `#2DD4BF` | oklch(78.5% 0.133 181.9) | **Reservado ao ponto** (o `?` → o carro) e ao seu halo. Nenhum outro elemento usa teal | ≤1% + halo |

**Regra de raridade:** teal aparece em um único objeto por quadro. Se o olho procurar "onde está?", a resposta é sempre o teal.

### Contraste (WCAG 2.x, calculado com a fórmula de luminância relativa — confirma e substitui a estimativa do brandbook)

| Texto / elemento | Fundo | Razão | Uso permitido |
|---|---|---:|---|
| `#F4F7FC` | `#061335` | 16,97:1 | Qualquer texto |
| `#F4F7FC` | `#0B1D4C` | 15,11:1 | Texto no painel do app |
| `#BFCBE2` | `#061335` | 11,16:1 | Corpo/apoio |
| `#95A5C5` | `#061335` | 7,35:1 | Rótulo (≥ 32 px) |
| `#95A5C5` | `#16285E` | 5,65:1 | Rótulo sobre barra |
| `#2DD4BF` | `#061335` | 9,79:1 | Ponto/acento (e texto, se o copy pedir uma palavra em destaque) |
| `#2DD4BF` | `#0B1D4C` | 8,72:1 | Ponto dentro do app |
| `#4A7FF3` | `#061335` | 4,88:1 | "Movix" azul do logo-preto sobre o fundo: legível (≥ 3:1 para logotipo); avenidas |
| `#4A7FF3` | `#0B1D4C` | 4,34:1 | Só elemento gráfico/título grande |
| `#4C67A3` | `#061335` | 3,28:1 | Só linha decorativa (nunca texto) |
| `#2DD4BF` | branco | ~1,9:1 | **Proibido** (não há fundo claro nesta peça) |

Fundo do logo: usar `logo-preto.png` (versão para fundo escuro) sempre sobre `--cor-fundo` `#061335` ou mais escuro — **nunca** sobre `#0E2D8C` (o "Movix" azul cai para ~3,2:1) nem sobre o mapa com linhas atrás.

## 3. Tipografia

Licenças: Inter e Inter Display (SIL OFL 1.1) e JetBrains Mono (SIL OFL 1.1) — arquivos e textos de licença já versionados em `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/`. **Ação de produção (PENDENTE):** copiar para `projetos/2026-002-teste-tokens-b3-reels/producao/recursos/fontes/` os arquivos `InterDisplay-SemiBold.otf`, `InterDisplay-Medium.otf`, `Inter-Medium.otf`, `Inter-SemiBold.otf`, `JetBrainsMono-Medium.ttf` + `LICENCA-OFL-1.1-Inter.txt`, `LICENCA-Inter-copyright-debian.txt`, `LICENCA-JetBrainsMono-copyright-debian.txt`, e registrar em `producao/recursos/LICENCAS.md`. `tokens.css` já aponta para essa pasta, sem `local()`, com nomes de família próprios ("MX Display", "MX Texto", "MX Mono").

| Papel | Família | Peso | Tamanho (canvas 1080×1920) | Entrelinha | Tracking | Onde |
|---|---|---|---|---|---|---|
| Gancho | Inter Display ("MX Display") — substituta da Lufga | 600 | **104 px** (`--escala-v-gancho`) | 1.02 | -0.03em | Bloco 1, capa (112 px) |
| Cartelas | Inter Display | 600 | **88 px** (`--escala-v-payoff`) | 1.06 | -0.025em | Cartelas 2–5 (dúvida, virada, payoff, tagline uma frase por linha) |
| CTA | Inter Display | 600 | **60 px** (`--escala-v-cta`) | 1.1 | -0.015em | Bloco 5 |
| Apoio | Inter ("MX Texto") | 500 | **40 px** (`--escala-v-apoio`) | 1.3 | -0.005em | Reserva: só se o roteiro ganhar texto secundário (hoje não usado) |
| Rótulo do app | Inter | 600 | 34 px no celular em escala 1 (`--escala-v-ui-rotulo`) | 1.2 | 0 | Painel do app (≤ 2 palavras) |
| Rótulo técnico | JetBrains Mono ("MX Mono") | 500 | 32 px mín. (`--escala-v-mono`), caixa alta, +0.06em | 1.2 | +0.06em | Opcional; **nunca com números, coordenadas, horários ou endereços** |

Medições (Inter Display SemiBold, tracking aplicado): "Onde está o" a 104 px ≈ 538 px; a 112 px ≈ 580 px; "Na palma da mão." a 88 px ≈ 674 px; "Conheça o Movix Track" a 60 px ≈ 600 px — tudo cabe na coluna de 696 px (§4). Quebra recomendada do gancho: **"Onde está o / seu carro / agora?"** (3 linhas, centradas). Nunca deixar "agora?" ou "o" sozinhos por quebra automática: quebrar manualmente com `<br>`.

Regras: no máximo 2 pesos visíveis por quadro (600 + 500); só caixa alta no mono; nada de itálico; texto sempre `--cor-texto` (teal só se o copy marcar 1 palavra de destaque — e então o ponto não está na tela naquele quadro).

## 4. Grid e zona segura (9:16)

Fonte: `ferramentas/formatos.json` → `zona_segura_vertical` (CONFIRMADO, padrão do estúdio): conteúdo crítico em **y 288–1248**, **x 120–888**, e **x ≤ 780 abaixo de y 840**.

A zona não é simétrica no eixo do canvas (x = 540). Para compor **centralizado** e ainda caber nela, o estúdio usa um eixo único **x = 540** e duas larguras de coluna:

| Faixa | y | Coluna crítica centrada em 540 | Largura | Uso |
|---|---|---|---|---|
| Faixa superior | 288–840 | x **192–888** | 696 px | Textos (gancho, payoff, CTA, logo, tagline) |
| Faixa inferior | 840–1248 | x **300–780** | 480 px | Celular, ponto, painel do app — nenhum texto longo |
| Fora da zona | y < 288, y > 1248, laterais | — | — | Só mapa, brilho, vinheta (decorativo, pode ser coberto pela interface do Reels) |

- Centro óptico da composição: **(540, 768)** = meio vertical da zona (288 + 1248) / 2.
- Respiro mínimo entre blocos de texto: 48 px (`--esp-5`); entre texto e celular: 64 px (`--esp-6`).
- `validar-midia.mjs --formato instagram-reels` é o juiz final; se acusar sobra, reduzir escala do objeto — nunca deslocar o eixo.

## 5. Imagem: mapa e interface de app

**Estilo:** UI vetorial estilizada + mapa abstrato desenhado como linha técnica. Sem fotografia (não há filmagem), sem 3D renderizado, sem ilustração de pessoas ou mãos. Porquê: a peça vende a sensação de produto digital limpo; vetores dão controle total de cor/contraste e garantem que nada pareça tela real ou dado real.

### 5.1 Mapa abstrato

- Gerado proceduralmente pelo motion-director (SVG próprio, ~2160×3840 px para permitir movimento de câmera). **Proibido** traçar ou importar mapa de cidade real, tiles de serviços de mapas ou capturas de tela.
- Camadas: (a) malha ortogonal irregular de ruas — traço 2 px, `--cor-linha-inativa` a 35%; (b) 2–3 avenidas, uma diagonal e uma em curva longa — traço 6 px, `--cor-linha` a 55%; (c) 2–3 manchas suaves de "parque/água" em `--cor-superficie`, cantos arredondados (raio ≥ 40 px); (d) uma segunda malha mais larga e apagada (18%) num plano mais distante para paralaxe.
- **Nenhum texto no mapa**: sem nomes de rua, bairros, números, bússola, escala, coordenadas, ícones de pontos de interesse.
- O ponto pousa num cruzamento "comum" perto do centro da malha (não em destaque dramático).

### 5.2 O ponto (o carro)

- Círculo sólido `--cor-ponto`, **28 px** no mapa (`--ponto-diametro`); no `?` do gancho começa com o tamanho do ponto do glifo (~14 px a 104 px) e cresce até 28 px na queda.
- Halo: gradiente radial teal 22% → 0, raio 96 px (`--ponto-halo`), aparece **uma vez** no pouso (escala 0,6 → 1, `--easing-chegada`, 900 ms) e fica estático.
- **Não é pin**: nada de gota invertida, alfinete, sombra de alfinete, mira, cruz, anéis concêntricos pulsando (lê como radar). Não pisca. Não usa vermelho.
- Construção do `?`: o glifo "?" do Inter Display em `--cor-texto` com o ponto do glifo **mascarado**, e um elemento círculo teal separado posicionado exatamente sobre ele desde o quadro 0 — é esse elemento que se solta no bloco 2.

### 5.3 Interface de app (genérica)

- **Objeto celular:** placa genérica, sem marca de fabricante: retângulo 420×860 px (escala 1), raio externo 64 px (`--raio-aparelho`), moldura 12 px `--cor-fundo-profundo`, borda 1,5 px `--cor-linha` a 40%, sombra difusa azul-noite (0 40px 120px rgb(3 10 38 / .6)). **Sem** notch, ilha, botões laterais, câmeras ou formato reconhecível de modelo real.
- **Tela:** raio 52 px (`--raio-tela`); o mapa do §5.1 é o próprio conteúdo da tela (mesmo SVG, continuidade da câmera).
- **Sem barra de status** (ela teria hora, bateria e sinal = números).
- **Painel inferior (bottom sheet):** altura 200 px, `--cor-superficie` a 94%, raio superior 32 px (`--raio-painel`), alça de 48×6 px `--cor-superficie-2`. Conteúdo: à esquerda, um mini-ponto teal 20 px; ao lado, **um** rótulo de até 2 palavras vindo do roteiro (ex.: o que o copywriter definir, tipo "Seu carro") em Inter 600 34 px; abaixo, 2 barras-esqueleto `--cor-superficie-2` (12 px de altura, 55% e 35% da largura, raio 6 px) no lugar de qualquer endereço/dado.
- Proibido na UI: dígitos de qualquer tipo, endereços, placas, nomes de pessoas, velocidade, horário, distância, bateria, botões de "bloquear", cadeado, escudo, alerta, ícones de funcionalidades não pedidas no roteiro.
- Ícones: só geométricos próprios (círculo, alça). Iconsax bloqueado.

## 6. Elementos gráficos recorrentes

1. **O ponto teal** — fio condutor (pergunta → carro → último brilho antes do logo).
2. **Brilho central** — radial `--cor-brilho` centrado em (540, 768), raio ~720 px, dá profundidade e mantém o centro "aceso"; nunca gradiente linear, nunca roxo, nunca efeito de partículas.
3. **Vinheta** — radial `--cor-fundo-profundo` nas bordas (começa a 60% do raio), segura o olho no eixo.
4. **Linha técnica** — o desenho do mapa; é o único "padrão" da peça.

Nada além disso: sem partículas, glitch, scanlines, grão pesado, lens flare, reflexos de vidro exagerados.

## 7. Motion

### 7.1 Personalidade

Calmo e decidido. Entradas com desaceleração longa (o movimento "pousa"); saídas curtas e discretas. Nenhuma oscilação, nenhum quique, nenhum loop pulsante.

### 7.2 Curvas (nomes GSAP + equivalentes CSS em `tokens.css`)

| Token | GSAP | cubic-bezier | Uso |
|---|---|---|---|
| `--easing-chegada` | `expo.out` | (0.16, 1, 0.3, 1) | Entrada de texto, halo, painel do app |
| `--easing-camera` | `power3.inOut` | (0.65, 0, 0.35, 1) | Recuo de câmera, endireitar o celular |
| `--easing-movimento` | `power2.inOut` | (0.45, 0, 0.55, 1) | Reposicionamentos |
| `--easing-queda-solta` → `--easing-queda-pouso` | `power2.in` → `expo.out` (duas etapas) | (0.11, 0, 0.5, 0) / (0.16, 1, 0.3, 1) | Ponto: solta com aceleração leve, pousa com desaceleração longa (sem quique) |
| `--easing-deriva` | `sine.inOut` | (0.37, 0, 0.63, 1) | Respiração lenta do mapa/câmera de fundo |
| `--easing-saida` | `power3.in` | (0.32, 0, 0.67, 0) | Saída de texto e do celular |

`back.out`, `elastic`, `bounce`: **proibidos** nesta peça.

### 7.3 Durações

| Token | Valor | Uso |
|---|---|---|
| `--dur-entrada` | 600 ms | Texto entrando (por linha) |
| `--dur-stagger` | 80 ms | Atraso entre linhas |
| `--dur-saida` | 400 ms | Texto/objeto saindo |
| `--dur-transicao` | 900 ms | Halo; painel |
| `--dur-queda` | 1100 ms | Queda do ponto (≈ 350 ms soltando + 750 ms pousando) |
| `--dur-camera` | 2000 ms | Recuo de câmera revelando o celular |

### 7.4 Regras de texto em movimento

- Entrada por **linha inteira**: máscara + subida de 24 px + opacidade 0 → 1, `--easing-chegada`, 600 ms, stagger 80 ms. Nada de letra a letra, máquina de escrever, desfoque ou tracking animado em texto que precisa ser lido.
- Texto vive no **plano da tela** (não recebe perspectiva nem paralaxe da câmera 2.5D).
- Tempo mínimo de leitura parado: **1,0 s + 0,2 s por palavra** (gancho de 6 palavras ⇒ ≥ 2,2 s).
- Enquanto está para ser lido, o texto não se desloca mais que 8 px/s.
- Máx. 1 bloco de texto principal por quadro (+ tagline no fim).
- O gancho precisa estar **inteiro e legível desde o quadro 0** (roteiro: 0,3 s; briefing: 2 s) — entra só com um assentamento de 12 px.
- O CTA e o logo ficam **até o último quadro** (sem fade-out no fim; o loop corta direto).

## 8. Câmera virtual 2.5D

Implementação: container com `perspective: 1800px` (`--camera-perspectiva`); câmera = transformações no grupo de cena (translate/scale/rotate); texto fora desse grupo.

| Plano | `translateZ` | Conteúdo | Paralaxe relativa |
|---|---|---|---|
| P0 | -900 px (`--z-brilho`) | Brilho + vinheta | quase fixo |
| P1 | -450 px (`--z-mapa-fundo`) | Malha distante (18%) | lenta |
| P2 | 0 (`--z-mapa`) | Mapa principal | referência |
| P3 | +24 px (`--z-ponto`) | Ponto + halo | leve destaque sobre o mapa |
| P4 | grupo do celular | Moldura + tela (P2/P3 recortados dentro) | entra no bloco 3 |
| Tela | sem câmera | Textos, logo, CTA | nenhuma |

Limites: rotação ≤ 12° em X/Y, roll ≤ 2°, sem chicote, sem tremor, sem zoom > 1,6× em menos de 1 s. Movimento mínimo contínuo no fundo ("respiração") para o vídeo nunca parecer congelado: deriva de 6–10 px por segundo, `--easing-deriva`.

## 9. Direção por blocos (30 fps, 450 quadros)

Tempos alinhados às 6 cartelas de `criacao/roteiro-reels-onde-esta.md` (versão de 2026-12-14). O motion-director pode deslocar ±0,3 s para o ritmo, mantendo a ordem, os motivos das transições e os mínimos de leitura (§7.4). Uma cartela de texto por vez, sempre na faixa superior (y 288–840, x 192–888); celular e ponto na faixa inferior.

| Bloco / cartela | Tempo (quadros) | Quadro / composição | Movimento e câmera | Transição motivada para o próximo |
|---|---|---|---|---|
| **1 · Pergunta** — cartela 1 "Onde está o seu carro agora?" | 0,0–2,8 s (0–84) | Gancho 104 px em 3 linhas, centrado em x 540, bloco em y ≈ 441–759. Mapa P1/P2 ao fundo, brilho central. `?` com ponto teal | Legível desde o quadro 0 (opacidade inicial 0,85, assenta 12 px até q15 com `--easing-chegada`) — atende "legível em 0,3 s" do roteiro. Câmera: deriva lenta, escala do mapa 1,00 → 1,04 | O ponto teal do `?` é o único elemento de cor: prepara o olho para segui-lo |
| **2 · Dúvida leve** — cartela 2 "Bateu a dúvida?" | 2,8–4,6 s (84–138) | Gancho sai; cartela 2 em Display 88 px, 1 linha, bloco em y ≈ 470–565 (o `?` dela é todo branco: só existe um teal) | q78–90: o ponto teal se solta do `?` do gancho **antes** do texto sair; q84–96 gancho sai (`--easing-saida`); q90 cartela 2 entra. q84–117 o ponto cai em arco suave até (540, 1000), crescendo 14 → 28 px (`--dur-queda`). Câmera acompanha a queda: tilt 0 → 6° em X, desce 120 px | O pouso do ponto **é** a resposta; a cartela 3 a nomeia |
| **3 · Virada** — cartela 3 "A resposta" | 4,6–6,2 s (138–186) | Cartela 3 (Display 88 px) em y ≈ 470–565. Ponto pousado em (540, 1000) com halo | q138 halo abre (900 ms); cartela 3 entra. q150–210 **recuo de câmera**: o mapa (escala 2,4 → 1) se revela recortado pela tela do celular, que vem de `translateZ(+600)` com `rotateX 10° → 0`, `rotateY -12° → 0` (`--easing-camera`, 2000 ms) e **pousa já na escala 0,66** (277×568, centro (540, 950), y 666–1234). O ponto termina no centro da tela do celular | O celular endireitado de frente para quem assiste = "na palma da mão", sem desenhar mão |
| **4 · Payoff** — cartela 4 "na palma da mão." | 6,2–9,0 s (186–270) | Cartela 4 (Display 88 px, 1 linha ≈ 674 px) em y ≈ 470–565; celular a 0,66 abaixo | q186 cartela 3 sai / 4 entra (troca na mesma posição, lê como frase contínua). q200–227 painel inferior do app sobe (`--easing-chegada`) com mini-ponto + rótulo ≤ 2 palavras (sugestão: "Seu carro", vindo do copy) + barras-esqueleto. Leitura parada ≥ 2,0 s | Painel assentado = resposta completa; libera a tagline |
| **5 · Reforço** — cartela 5 tagline "Seu carro. / Seu controle. / Sempre." (ou alternativa sem tagline) | 9,0–11,6 s (270–348) | Display 88 px, **uma frase por linha** (3 linhas, lh 1.06 ≈ 280 px), bloco em y ≈ 360–640; celular parado embaixo | Cada linha entra numa batida: q270, q291, q312 (`--dur-entrada`); as três ficam juntas até q348. Fundo e celular só com deriva | O celular recua: a marca assina |
| **6 · CTA + assinatura** — cartela 6 "Conheça o Movix Track" | 11,6–15,0 s (348–450) | Logo `logo-preto.png` 520 px de largura (≈ 90 px de altura) em y ≈ 470–560; CTA 60 px em y ≈ 628–694. Ambos centrados em 540, na faixa superior | q348–360 tagline sai; celular recua para `translateZ(-400)` e some (`--easing-saida`); o ponto teal da tela é o último a apagar (q372). Logo entra q360 (opacidade + 16 px, 600 ms), CTA q372. Legível parado de q390 a q450 (CTA visível ≥ 2,5 s) | **Loop:** q420–450 o mapa de fundo volta, por deriva, à posição/escala do quadro 0, para o corte final → início ser contínuo |

Desvio intencional do roteiro: a cartela 3 sugere "um celular sobe para a palma de uma mão estilizada". **Não desenhar mão** (clichê de estética de IA, risco de anatomia ruim e de parecer banco de imagem); a "palma" é dita pelo texto e mostrada pelo celular endireitando-se de frente para o espectador. Se o Creative Director quiser mão, só como silhueta vetorial plana de linha única, sem dedos detalhados, aprovada antes da produção.

Logo: arquivo oficial PNG, nunca recolorir, recortar, animar partes internas, aplicar brilho ou sombra colorida; só opacidade/posição/escala uniforme. Área de proteção (PENDENTE na marca) — adotar provisoriamente a altura do ícone "X" (≈ 90 px) livre em volta.

## 10. Capa 1080×1920

**Recortes a respeitar** (centrados verticalmente no 9:16): 1:1 → y 420–1500 (o mais restritivo); 4:5 → y 285–1635; 3:4 → y 240–1680. Interseção com a zona segura do estúdio ⇒ **miolo legível: y 420–1248**, x 192–888 acima de 840 e x 300–780 abaixo de 840. Tudo que importa fica aí; fora disso, só mapa e brilho.

| Elemento | Posição | Especificação |
|---|---|---|
| Pergunta | bloco em y ≈ 452–788, centrado em 540 | "Onde está o / seu carro / agora?" — Inter Display 600, **112 px**, lh 1.0, -0.03em, `--cor-texto`; ponto do `?` teal (mesma construção do §5.2) |
| Ponto pousado | centro (540, 1010) | 28 px teal + halo 96 px; mapa ao fundo mais visível que no vídeo (opacidades +10 pp) |
| Logo | y ≈ 1150–1212, largura 360 px (x 360–720) | `logo-preto.png` sobre área limpa (sem linhas do mapa atrás: máscara radial `--cor-fundo` sob o logo) |
| Fundo | tela inteira | Azul-noite + brilho + vinheta; mapa abstrato |

Leitura esperada no grid (miniatura ≈ 1/3 da largura da tela): pergunta + um ponto teal. Sem CTA na capa (fica no vídeo e na legenda). Validar com `validar-midia.mjs --formato tiktok-capa` (mesma geometria e zona segura) e checar o recorte 1:1 visualmente.

## 11. 3D

Não se aplica. A profundidade é 2.5D (planos CSS em perspectiva). O celular é uma placa genérica, não um modelo 3D. Não acionar Blender.

## 12. Moodboard (inspiração — não reproduzir)

| Referência | O que tirar dela | O que NÃO tirar | Link |
|---|---|---|---|
| Apple — filmes de revelação de produto | Recuo de câmera que revela o objeto; espaço negativo; tipografia grande e calma | Layouts, tipografia SF, formato de iPhone, Dynamic Island, frases | https://www.apple.com |
| Tesla — app do veículo | Ideia de controle do carro numa tela limpa, mapa escuro sem ruído | Interface, ícones, mapa, desenho do carro | https://www.tesla.com |
| Linear — site e changelog | Azul profundo com luz radial suave; precisão; animações curtas e desaceleradas | Gradientes específicos, grid de cards, ilustrações | https://linear.app |

Referências citadas pelo usuário (CONFIRMADO); leitura do que inspira: HIPÓTESE. Nenhum asset dessas marcas entra na peça.

## 13. Do / Don't

| Fazer | Não fazer |
|---|---|
| Um ponto teal como única cor de destaque | Pins vermelhos/gota, mira, radar, anéis pulsando, sirene, alarme, cadeado, escudo |
| Mapa abstrato de linhas, sem texto | Mapa real, nomes de rua, coordenadas, bússola, escala |
| UI genérica com barras-esqueleto | Dígitos, endereços, placas, horários, velocidade, bateria, status de "bloqueio" |
| Celular genérico sem marca de fabricante | Notch/ilha, botões, formato reconhecível de iPhone/Android |
| Câmera lenta e desacelerada, transições com motivo | Chicote, tremor, glitch, zoom brusco, quique (`bounce`/`elastic`/`back`) |
| Azul-noite luminoso + brilho radial do azul principal | Preto puro, roxo, gradiente linear de tela inteira, neon, partículas |
| Texto em linhas inteiras, parado para leitura | Máquina de escrever, letra a letra, texto em perspectiva |
| Tudo crítico na zona segura e no eixo x = 540 | Texto abaixo de y 1248 ou à direita de x 780 abaixo de y 840 |
| Logo oficial `logo-preto.png` sobre `#061335` | Logo sobre `#0E2D8C`, sobre linhas do mapa, recolorido ou animado por partes |
| Inter / Inter Display / JetBrains Mono do projeto | Lufga, Iconsax, fontes do sistema, `local()` |
| Mãos ausentes: "palma da mão" pelo celular de frente | Mão desenhada/gerada por IA segurando o celular |

## 14. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Reels 15 s | **HyperFrames + GSAP** (render HTML → vídeo), em `producao/arquivos-fonte/motion/` | Tipografia nítida, CSS 3D resolve a câmera 2.5D, SVG para mapa e ponto, render determinístico; dependências (GSAP) dentro da pasta do projeto |
| Capa | **HTML/CSS** com `tokens.css` → PNG (Playwright), em `producao/arquivos-fonte/design/` | Peça estática com o mesmo sistema; garante o miolo do §10 sem depender de um quadro do vídeo |
| — | Blender: **não usar** | Nada na peça exige luz/material físico; 3D aumentaria custo sem ganho de mensagem |

## 15. Pendências e dúvidas desta direção

| Item | Etiqueta | Dono |
|---|---|---|
| Cópia das fontes + licenças para a pasta do projeto e registro em `LICENCAS.md` | PENDENTE | motion-director / graphic-designer |
| Texto exato por bloco (resposta, payoff, frase de dúvida) — se exceder 6 palavras por bloco ou 2 linhas a 88 px, rever escala | PENDENTE | copywriter → Creative Director |
| Uso da tagline no bloco 5 | RECOMENDAÇÃO (não aprovada); regra de tagline principal PENDENTE (usuário) | Creative Director |
| Área de proteção / tamanho mínimo do logo | PENDENTE (marca); provisório: altura do ícone | usuário |
| Trilha/áudio | PENDENTE (sem trilha licenciada; silencioso ou síntese local registrada) | motion-director |
| Telas reais do app (substituiriam a UI genérica) | PENDENTE (usuário) | — |
