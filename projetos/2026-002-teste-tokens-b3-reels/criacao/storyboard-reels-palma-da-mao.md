# Storyboard — reels-palma-da-mao

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto: `2026-002-teste-tokens-b3-reels` · Agente: motion-director · Duração total: 15 s · Formato: 1080×1920 (`instagram-reels`) · FPS: 30 · Trilha: nenhuma (sem áudio; funciona sem som) · RECOMENDAÇÃO (não aprovada)

| Cena | Início–fim (s) | Duração | Descrição visual | Câmera | Elementos animados | Técnica | Transição de saída | Áudio | Texto na tela |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–2,5 | 2,5 | Hook sozinho no escuro, bloco centrado em y 768; "?" teal | Parada | Hook (opac. + y 24→0, 0,3 s, expo.out) | Kinetic type por bloco | Saída 2,25 (0,2 s, power2.in) | — | Onde está o seu / carro agora? |
| 2 | 2,5–5,0 | 2,5 | Texto no topo (y 320); objeto 300×600 sobe; concha de luz embaixo; ponto teal nasce no centro | Push-in 1→1,06 começa em 2,5 | Texto 2,5; objeto 2,45 (0,8 s); concha 2,6 (0,9 s); ponto 3,6 (0,5 s) | 2.5D em CSS | Texto sai 4,75 | — | A resposta cabe / na palma da mão. |
| 3 | 5,0–7,5 | 2,5 | Interruptor (pílula) no objeto; ponto desliza x 498→582 e a pílula acende teal 18% | Push-in até 1,06 | Pílula 5,1; ponto 5,1 e 5,8 (power3.inOut); preenchimento 6,0 | UI abstrata | Texto sai 7,25 | — | Você no comando. |
| 4 | 7,5–10,0 | 2,5 | Objeto, concha e pílula somem; ponto vai a (540, 880) e se estica em horizonte 480×3 | Volta a 1,0 (7,5–8,5) | Ponto 7,5 (0,6 s) e morph 8,1 (1,0 s); texto só opacidade 7,7 (0,7 s) | Morph ponto→linha | Texto sai 9,75 | — | A calma / de quem sabe. |
| 5 | 10,0–12,5 | 2,5 | Horizonte encolhe a 96×3 em y 930; logo 360 px (centro y 620); tagline | Parada | Traço 10,0 (0,5 s); logo 10,1 (opac. + escala 0,96→1); tagline 10,3 | Continuidade de objeto | Tagline sai 12,25 | — | Seu veículo, seu controle. / Nossa tecnologia. |
| 6 | 12,5–15,0 | 2,5 | Logo no mesmo lugar, CTA, traço teal; nada se move de 12,9 a 15,0 | Parada | CTA 12,5 (0,4 s) | Quadro final estático | — | — | Conheça o / Movix Track |
| Capa | — | still | Hook (y 420–620), objeto a 0,6 com concha e ponto, logo 280 px em y 1150 | — | — | `capa.html` (mesmos tokens) | — | — | Onde está o seu / carro agora? |

## Marcas de sincronia

Sem trilha: não há marcas musicais. Cortes por continuidade a cada 2,5 s (saída 0,25 s antes do fim da cena).

## Notas de produção

- Ferramenta: HyperFrames 0.10.23 + GSAP 3.15.0 (via `npx -y`, local). Sem Blender nem FFmpeg na montagem.
- Assets: Inter 400/700 (OFL, sem `local()`), `logo-preto.png` sem alteração; objeto, concha e ponto em CSS.
- Leitura do ponto: círculo de 28 px sem cauda, anéis ou pulso; no objeto fica sozinho e, com o interruptor e o horizonte, lê-se como indicador/estado, não como pin.
- Textos literais do brief; copy não alterada.
