---
name: producao-de-video
description: Padrão de finalização de vídeo do estúdio — vídeo institucional, Reels, TikTok e vídeos de feed — cobrindo estrutura narrativa, áudio (trilha, locução, SFX, loudness), legendas/closed captions, capas, export por plataforma com FFmpeg e validação técnica. Use junto com motion-design na finalização ou sozinho para montar e exportar vídeos.
when_to_use: >-
  Exemplos de pedidos: vídeo institucional, exporte para Reels e TikTok, ajuste o áudio, gere a capa do vídeo, comprima o MP4, adicione legendas.
---

# Produção de vídeo

## Quando usar / quando não usar

- **Usar:** finalização e export de qualquer vídeo; vídeo institucional; montagem com material gravado fornecido; capas e legendas.
- **Não usar:** criação de animações (`motion-design`), cenas 3D (`producao-3d`), roteiro (`redacao-publicitaria`).

## Estruturas narrativas de referência

| Tipo | Duração típica | Estrutura |
|---|---|---|
| Reels / TikTok publicitário | 15–30 s | Hook (0–3 s) → problema/tensão → solução/produto → prova → CTA |
| Motion de lançamento | 15–45 s | Teaser → revelação → benefícios (3 no máx.) → CTA |
| Vídeo institucional | 60–120 s | Propósito → o que fazemos → como → para quem → prova → convite |

## Áudio

- Trilha/SFX/locução somente com licença registrada.
- Locução: gravação fornecida ou TTS **com ferramenta configurada e autorizada** (ver `media-use`); sem isso, roteiro sem locução (texto na tela).
- Loudness de entrega para redes: **-14 LUFS integrado, pico ≤ -1 dBTP** (referência usual; confirmar na spec atual).
  ```bash
  ffmpeg -i entrada.mp4 -af loudnorm=I=-14:TP=-1:LRA=11 -c:v copy saida.mp4
  ```
- Vídeo deve funcionar **sem som** (texto na tela/legendas).

## Legendas

- Gerar `.srt` em `entrega/legendas/<peca>.srt` quando houver fala.
- Legendas queimadas apenas se o briefing pedir; respeitar zonas seguras.

## Export por plataforma (padrão do estúdio — validar specs atuais)

```bash
# Vertical 9:16 1080x1920, H.264 High, 30 fps, AAC 48 kHz
ffmpeg -i master.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -r 30 \
  -b:v 12M -maxrate 16M -bufsize 24M -movflags +faststart \
  -c:a aac -b:a 192k -ar 48000 saida-9x16.mp4

# Capa (frame escolhido)
ffmpeg -ss 00:00:01.500 -i saida-9x16.mp4 -frames:v 1 capa.png
```

Depois: `node ferramentas/validar-midia.mjs saida-9x16.mp4 --formato instagram-reels`.

## Fluxo de finalização

1. Receber o render do HyperFrames/Blender (master).
2. Mixar/normalizar áudio; conferir sincronia.
3. Exportar versões por plataforma (mesmo master, não re-render desnecessário).
4. Gerar capa(s) e legendas.
5. Validar cada arquivo; inspecionar frames inicial, meio e final.
6. Nomear: `<id>-<peca>-<plataforma>-vNN.mp4`.

## Critérios de qualidade

- Dimensão, fps, codec, duração e tamanho dentro da spec atual.
- Sem frames pretos/duplicados no início/fim; áudio sincronizado, sem clipping.
- Funciona sem som; capa legível em miniatura.

## Skills externas relacionadas

`hyperframes-cli` (render), `media-use` (áudio, color, transcrição), `ai-video` (roteamento/brief, sem gerar sem ferramenta configurada), `reels-script`, `tiktok-script`, `blender-video-editing` (alternativa de edição no Blender).
