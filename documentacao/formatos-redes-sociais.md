# Formatos para redes sociais

> **Especificações não são permanentes.** Fonte de máquina: `ferramentas/formatos.json` (usada por `validar-midia.mjs` e `exportar-design.mjs`). Data da última verificação: **2026-12-08**.
> Antes de toda exportação final, verifique se a data tem menos de 90 dias; se não, confirme nas fontes oficiais de cada plataforma e atualize os dois arquivos.

## Origem dos valores

| Marca | Significado |
|---|---|
| (smskills) | Social Media Skills instaladas (`carousel-writer/references/platform-specs.md`, `image-prompt`) |
| (hyperframes) | Skill HyperFrames (`references/types/vertical.md`) e presets do CLI 0.10.23 |
| (referência) | Valor de uso comum — **confirmar** na fonte oficial antes de exportar |
| (estúdio) | Padrão interno de entrega, não exigência da plataforma |

Limites de tamanho, duração e páginas **verificados em 2026-12-15** nas fontes oficiais (links em `formatos.json` → `fontes`; cada formato indica `fonte_limites`):

| Formato | Limite | Fonte |
|---|---|---|
| Instagram feed / stories (imagem) | 8 MB; publicação via API só em JPEG sRGB | Meta for Developers (IG User Media) |
| Instagram Reels | 3 s a 15 min, 300 MB (API); no app até 20 min, recomendado ≤ 3 min | Meta for Developers |
| Capa de vídeo vertical | 8 MB (limite da capa de Reels; JPEG via API) | Meta for Developers |
| TikTok vídeo | 3 s a 10 min, 4 GB (API); no app até 60 min | TikTok for Developers |
| LinkedIn documento (PDF) | 100 MB, 300 páginas | Ajuda do LinkedIn |
| LinkedIn vídeo | 3 s a 10 min (celular; 15 min no desktop), 5 GB | Ajuda do LinkedIn |

Os demais formatos (imagens do LinkedIn e do Facebook, vídeo horizontal) seguem com `null`: o validador avisa em vez de reprovar. Preencha ao verificar, sempre com a fonte.

## Instagram

| Formato | ID | Dimensão | Proporção | Origem |
|---|---|---|---|---|
| Feed retrato | `instagram-feed-retrato` | 1080×1350 | 4:5 | smskills |
| Feed quadrado | `instagram-feed-quadrado` | 1080×1080 | 1:1 | smskills |
| Carrossel | mesmos IDs do feed; todas as lâminas na mesma proporção | — | 4:5 ou 1:1 | smskills (até 20 lâminas, "re-verify quarterly") |
| Reels | `instagram-reels` | 1080×1920 | 9:16 | hyperframes |
| Stories | `instagram-stories` | 1080×1920 | 9:16 | hyperframes |

Legenda: até ~2.200 caracteres (smskills, aproximado). Links não clicáveis na legenda.

## LinkedIn

| Formato | ID | Dimensão | Proporção | Origem |
|---|---|---|---|---|
| Imagem quadrada | `linkedin-imagem-quadrada` | 1080×1080 | 1:1 | referência |
| Imagem retrato | `linkedin-imagem-retrato` | 1080×1350 | 4:5 | referência |
| Documento/carrossel PDF | `linkedin-documento-quadrado` / `linkedin-documento-retrato` | 1080×1080 / 1080×1350 | 1:1 / 4:5 | smskills ("square or portrait") |
| Vídeo | `linkedin-video-quadrado` / `linkedin-video-vertical` / `video-horizontal-1080p` | — | 1:1 / 9:16 / 16:9 | referência |
| Capa de vídeo horizontal (também YouTube e site) | `capa-video-horizontal` | 1920×1080 | 16:9 | estúdio |

## TikTok

| Formato | ID | Dimensão | Proporção | Origem |
|---|---|---|---|---|
| Vídeo vertical | `tiktok-video` | 1080×1920 | 9:16 | hyperframes |
| Capa | `tiktok-capa` | 1080×1920 | 9:16 | hyperframes |
| Photo mode (carrossel) | `tiktok-carrossel` | 1080×1920 | 9:16 | smskills |

Legendas e palavras-chave importam para a busca (smskills).

## Facebook

| Formato | ID | Dimensão | Proporção | Origem |
|---|---|---|---|---|
| Feed | `facebook-feed-retrato` / `facebook-feed-quadrado` | 1080×1350 / 1080×1080 | 4:5 / 1:1 | referência |
| Reels | `instagram-reels` | 1080×1920 | 9:16 | hyperframes |
| Stories | `instagram-stories` | 1080×1920 | 9:16 | hyperframes |

## Zona segura vertical (9:16)

Fonte: HyperFrames `references/types/vertical.md` — área livre comum a TikTok, Reels e Shorts em 1080×1920:

- Vertical: **y 288 → 1248 px**
- Horizontal: **x 120 → 888 px**, estreitando para **780 px** abaixo de y 840 (barra de ações do TikTok)
- Fora disso, só textura/decoração. `npx hyperframes check` avisa `outside_safe_zone`; para uma plataforma específica, `--safe-zone tiktok|reels|shorts`.
- **A zona segura é limite, não caixa de composição.** O eixo de composição de uma peça 9:16 é o **centro do canvas (x 540)**, com margens simétricas (ex.: 150/150, que já livram o trilho de ações à direita). Centralizar objetos no meio da zona segura (x ≈ 470–504) deixa a peça visivelmente torta — erro real do projeto `2026-001-demo-agents-movix` (vertical v01, reprovado pelo usuário em 2026-12-09). Ver `projetos/2026-001-demo-agents-movix/qualidade/critica-impeccable-2026-12-09.md`.

## Padrão técnico de entrega de vídeo (estúdio)

- Contêiner MP4, vídeo H.264 (perfil High), `yuv420p`, 30 fps (ou o especificado), `+faststart`
- Áudio AAC 48 kHz, 192 kbps
- Loudness alvo -14 LUFS integrado (± 2), pico ≤ -1 dBTP (referência)
- Sem tela preta ≥ 0,25 s no início/fim

## Como validar

```bash
node ferramentas/validar-midia.mjs --listar
node ferramentas/validar-midia.mjs entrega/finais/motion/motion-v01.mp4 --formato instagram-reels
```
