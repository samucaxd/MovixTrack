# reels-onde-esta — fonte editável (v01)

> **[DADOS DE DEMONSTRAÇÃO]** — projeto `2026-002-teste-tokens-b3-reels`, teste de medição de tokens. Motion-director, 2026-12-15.

Reels "Onde está o seu carro agora?" (15 s, 1080×1920, 30 fps) e capa PNG 1080×1920, conceito "O ponto da pergunta".
Storyboard: `../../../../criacao/storyboard-reels-onde-esta.md`.

## Arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Composição raiz HyperFrames (timeline GSAP pausada em `window.__timelines["main"]`) |
| `capa.html` | Quadro dedicado da capa (mesmos tokens, fontes, fundo, grão e ponto; sem celular) |
| `exportar-capa.mjs` | Exporta `capa.html` → PNG (Playwright do ambiente) + prévia do recorte 3:4 |
| `assets/tokens.css` | Cópia de `criacao/tokens.css`; muda só o `src` das fontes (para `assets/fontes/`, sem `local()`) e `--ponto` medido (16 px; `--ponto-capa` 18 px) |
| `assets/peca.css` | Estilos da peça (só variáveis de tokens) |
| `assets/fontes/` | Inter Display SemiBold, Inter SemiBold + `LICENCA-OFL-1.1-Inter.txt` |
| `assets/logo/logo-preto.png` | Cópia byte a byte de `marca/logotipos/movix-track/logo-preto.png` |
| `assets/textura/grao-512.png` | Ruído gerado por script (semente 20261215) |

GSAP 3.15.0 instalado **localmente** (`npm install --save-exact gsap@3.15.0`), carregado de `node_modules/gsap/dist/gsap.min.js`; sem CDN. `node_modules/` não é versionado: rode `npm install` antes de renderizar.

## Medidas do ponto

- Inter Display 600 a 104 px: o ponto do "?" é um círculo de 15,6 px, centro 7,0 px acima da linha de base e 27,3 px à direita da origem do glifo (a 120 px: 18 px; 8,05 px; 31,5 px).
- O ponto do glifo é escondido por `clip-path: inset(0 0 0.318em 0)` em `#interrogacao`; `#ponto` (teal) é desenhado no mesmo centro (666,7; 737,9) e tamanho → sem salto na troca.
- Pouso: o celular ainda sobe ~48 px às 5,9 s; o ponto pousa onde a tela está e acompanha o fim da subida com a mesma curva (expo.out) — `#ponto-camada`.

## Comandos

```bash
npm install                                    # GSAP local
npx hyperframes@0.10.23 check                  # lint + validação
npx hyperframes@0.10.23 render -o <saida>.mp4 -q delivery -f 30
ffmpeg -i <saida>.mp4 -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=48000 \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -t 15 -movflags +faststart reels-onde-esta-vNN.mp4   # faixa AAC de silêncio
node exportar-capa.mjs capa-reels-onde-esta-vNN.png previa-3x4.png
```

Avisos do `check` aceitos: `timeline_track_too_dense` e `nested_structure_needs_subcomposition` (o ponto e o celular são objetos persistentes que atravessam as cenas; ficaram na raiz de propósito).
