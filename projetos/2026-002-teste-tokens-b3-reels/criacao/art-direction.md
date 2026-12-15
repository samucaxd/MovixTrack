# Direção de arte — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste de medição de tokens.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: art-director · Data: 2026-12-15 · Conceito: "O ponto da pergunta" (`creative-concept.md`)
> Status: cores-base, Inter, JetBrains Mono e logo CONFIRMADO; papéis, escalas, motion e substituta da Lufga são **RECOMENDAÇÃO (não aprovada)**. Valores exatos em `tokens.css`.

## 1. Paleta

| Token | HEX | OKLCH | Uso | Proporção |
|---|---|---|---|---|
| --cor-fundo | #061335 | 20.0% 0.070 264.4 | Fundo liso de todas as cenas (+ grão 2%) | ~70% |
| --cor-tela | #0E2D8C (azul principal) | 34.9% 0.161 264.7 | Tela do celular: a única fonte de luz | ~12% |
| --cor-aparelho | #0B1D4C | 25.0% 0.090 264.7 | Corpo do celular | ~6% |
| --cor-linha | #4A7FF3 (azul secundário) | 62.1% 0.183 263.5 | Borda do aparelho | ~1% |
| --cor-linha-suave | #4C67A3 | 52.0% 0.101 264.8 | Ruas na tela (decorativo) | ~3% |
| --cor-texto | #F4F7FC | 97.5% 0.007 260.7 | Cartelas, CTA, cartão da tela | ~6% |
| --cor-resposta | #2DD4BF (teal) | 78.5% 0.133 181.9 | **Reservado:** o ponto do "?" e o marcador do carro. Nada mais | ≤ 2% |

Contraste WCAG calculado: texto/fundo 16,97 · texto/tela 11,03 · teal/fundo 9,79 · teal/tela 6,36 · glifo #061335/teal 9,79 · "Movix" do logo/fundo 4,88 · ruas/tela 2,13 (só decorativo). Proibido #4A7FF3 como texto na tela (3,17).

## 2. Tipografia

| Papel | Família (nome no CSS) | Licença | Peso | Tamanho (1080 px) | Entrelinha / tracking |
|---|---|---|---|---|---|
| Gancho (cena 1, capa) | Inter Display — "MX Display" | SIL OFL 1.1 | 600 | 104 px (capa 120) | 1.02 / -0.03em |
| Cartelas 2–5a | "MX Display" | SIL OFL 1.1 | 600 | 88 px, ≤ 3 linhas | 1.06 / -0.025em |
| CTA | Inter — "MX Texto" | SIL OFL 1.1 | 600 | 56 px | 1.2 / 0 |
| Selo | Não usar (decisão do CD, 2026-12-15) | — | — | — | — |

- **Lufga: PENDENTE** (sem arquivo/licença). Substituta: **Inter Display**, já versionada com licença em `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/` (reuso). Copiar as 3 fontes do `tokens.css` + textos de licença para `producao/recursos/fontes/`. Sem `local()`.
- Mínimo absoluto de texto no vídeo: 28 px (só o selo mono). Sem texto dentro da interface.

## 3. Grade e zona segura (Reels 1080×1920, `formatos.json` → `zona_segura_vertical`)

- Zona segura: x 120–888, y 288–1248; abaixo de y 840, x ≤ 780.
- **Eixo central x = 540** (centralizado). Faixa de texto: x 192–888 (simétrica em 540, 696 px), **y 300–800**, cartela ancorada pela base em y 760. Nenhum texto abaixo de y 840.
- **Celular:** 400×820 px, x 340–740, topo em y 880 (base em 1700, decorativa, sob a UI do Reels). Marcador do carro centrado em (540, 1080). Tudo o que importa na tela fica em y 900–1240 e x 340–740.
- **Fecho (13–15 s):** logo `logo-preto.png` 600 px de largura (104 px de altura), topo y 600, centrado; CTA com topo em y 752. Respiro do logo: 0,5 × altura.
- **Capa:** recorte 3:4 = y 240–1680. Pergunta 120 px centrada em y 640–1000; ponto teal solto 80 px abaixo; logo 360 px com topo em y 1300. Nada crítico fora de y 400–1520.

## 4. Imagem: interface estilizada (ilustração vetorial própria)

- Celular genérico (medidas no `tokens.css`): sem botões, câmeras ou formas de um modelo real.
- Tela: 4–5 "ruas" em curvas suaves irregulares (traço 6 px, `--cor-linha-suave`), **sem grade, círculos concêntricos ou varredura**. Marcador do carro: círculo teal 120 px + glifo do carro visto de cima, 64 px, traço 3,5 px `--cor-fundo`. Cartão branco 320×96 px raio 24 px no terço inferior da tela, 2 barras abstratas (#D1D8E5), **sem texto nem dado algum**.
- Ícones: Iconsax PENDENTE de licença → glifo do carro desenhado pelo estúdio (grade 48, `stroke-linecap: round`).
- Luz: só a tela brilha (`--sombra-tela`).

## 5. Motion

| Curva | Token | Uso |
|---|---|---|
| Chegada | --easing-chegada (expo.out) | Cartelas, celular subindo, marcador crescendo |
| Movimento | --easing-movimento (power2.inOut) | Aproximação de 4% na cena 4 |
| Saída | --easing-saida (power3.in) | Cartelas saindo para cima |
| Queda | --easing-queda (power2.in) | O ponto descendo (3,6–5,9 s); sem quique no pouso |
| Traço | --easing-traco (sine.inOut) | Ruas se desenhando |

- Durações em `tokens.css` (`--dur-*`). Texto entra por palavra: opacidade + y 24 px + blur 6→0.
- Leitura: segurar cada cartela ≥ 0,5 s + 0,3 s por palavra (tempos de `copy.md` já cumprem).
- Gancho: quadro 0 já mostra "Onde está"; pergunta inteira até 0,6 s.
- Transição = continuidade do ponto; nunca flash, glitch, whip pan, máquina de escrever. Último 1,5 s parado.

## 6. 3D

Não se aplica (peça 2D).

## 7. Moodboard (inspiração, não reproduzir)

| Referência | O que tirar | Link |
|---|---|---|
| Apple (filmes de produto) | Espaço vazio, um objeto por vez | apple.com |
| Tesla (app) | Carro como estado calmo, não alarme | tesla.com/support/tesla-app |
| Linear (site) | Fundo escuro liso, curvas longas | linear.app |

## 8. Fazer / não fazer

| Fazer | Não fazer |
|---|---|
| Teal só no ponto/marcador | Teal em texto ou fundos |
| Um gesto por vez, desaceleração longa | Pulsar, piscar, quicar, anel que se expande |
| Ruas orgânicas e discretas | Mapa de radar, mira, grade, pin vermelho, sirene, vermelho/âmbar |
| Logo oficial sem alteração | Recolorir, recortar ou redesenhar o logo |
| Interface sem dados | Coordenadas, km, hora, bateria, "ao vivo", "GPS" |
| Fundo liso + grão 2% | Gradiente roxo, partículas, brilho gratuito |

## 9. Ferramenta por peça

Reels: HyperFrames + GSAP no projeto (tipografia e vetor 2D, render determinístico). Capa: HTML/CSS + Playwright, mesmos tokens.

## 10. Licenças a registrar em `producao/recursos/LICENCAS.md`

Inter Display/Inter (OFL 1.1) e JetBrains Mono (Apache 2.0/OFL), com textos ao lado · `logo-preto.png` (marca) · glifo do carro e celular (próprios) · GSAP (Standard) · grão (script). Trilha: nenhuma.
