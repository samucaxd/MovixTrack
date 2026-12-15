# Medição de tokens — B3 Reels · rodada DEPOIS v2

> **[DADOS DE DEMONSTRAÇÃO]** — teste do protocolo de `documentacao/economia-de-tokens.md` §4 (PR samucaxd/MovixTrack#4).
> Branch medido: `claude/project-thread-cpgn7p` @ `9aef5c8` (modelo/effort por agente, brief de produção, regras de contexto, motion-director em Opus, piso de densidade de carrossel).
> Sessão: `55aafc2e-e0ee-50e5-8d57-9a05094a39d9` · Projeto: `projetos/2026-002-teste-tokens-b3-reels`

## Horário

| Marco | UTC |
|---|---|
| Início | 2026-12-15T17:35:10Z |
| Fim (entrega aprovada pelo QA; medição) | 2026-12-15T17:56:02Z |

## Resultado do estúdio

| Item | Valor |
|---|---|
| Nota final do creative-qa | **92/100** (briefing 24 · marca 18 · visual 17 · comunicação 14 · técnica 15 · plataforma 4) |
| Falhas críticas | nenhuma |
| Ciclos de QA | 1 (aprovado no 1º) |
| Modo expresso | **não** — pedido é vídeo; a skill `orquestracao-criativa` reserva o expresso a post estático, carrossel curto ou ajuste |
| Pipeline | brand-researcher (enxuta) → marketing-strategist → copywriter ∥ art-director (+ brief-producao) → motion-director → creative-qa |

## Modelo por agente (frontmatter deste branch)

| Agente | Modelo | Effort |
|---|---|---|
| diretor (conversa principal) | claude-opus-5-5 (sessão) | — |
| motion-director | opus | medium |
| art-director | opus | medium |
| creative-qa | opus | medium |
| copywriter | opus | medium |
| brand-researcher | sonnet | medium |
| marketing-strategist | sonnet | medium |

## Saída do `medir-tokens.mjs` (tabela)

# Consumo de tokens

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 55aafc2e-e0ee-50e5-8d57-9a05094a39d9

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| motion-director | 48 | 102 | 150.701 | 4.629.641 | 58.396 | US$ 2.85 | 39.0% |
| diretor (conversa principal) | 31 | 71 | 141.739 | 3.714.347 | 19.412 | US$ 1.84 | 25.2% |
| art-director | 18 | 36 | 89.254 | 1.166.850 | 27.923 | US$ 1.24 | 16.9% |
| creative-qa | 18 | 36 | 75.466 | 904.594 | 15.680 | US$ 0.87 | 11.9% |
| copywriter | 3 | 6 | 27.704 | 63.236 | 4.467 | US$ 0.24 | 3.3% |
| brand-researcher | 4 | 8 | 42.563 | 100.685 | 4.158 | US$ 0.16 | 2.2% |
| marketing-strategist | 3 | 6 | 27.527 | 59.566 | 3.662 | US$ 0.11 | 1.5% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 118 | 251 | 484.864 | 10.478.668 | 125.878 | US$ 7.04 | 96.3% |
| claude-sonnet-5-5 | 7 | 14 | 70.090 | 160.251 | 7.820 | US$ 0.27 | 3.7% |

Total: 11.327.836 tokens · US$ 7.31 (preço de tabela da API; * = modelo sem preço cadastrado)

JSON completo: `node ferramentas/medir-tokens.mjs --dir ~/.claude/projects/-home-user-MovixTrack --sessao 55aafc2e-e0ee-50e5-8d57-9a05094a39d9 --json` (mesmos totais: 125 respostas · entrada 265 · cache escrita 554.954 · cache leitura 10.638.919 · saída 133.698 · custo US$ 7,31).

**Total: 11.327.836 tokens · custo estimado US$ 7,31** (preço de tabela da API). A medição foi feita ao fim da entrega; as poucas respostas seguintes do diretor (gravar este arquivo, commit, resumo) não estão incluídas.

## Validação de mídia (`node ferramentas/validar-midia.mjs`) nas entregas

```
APROVADO · projetos/2026-002-teste-tokens-b3-reels/entrega/finais/reels-onde-esta/reels-onde-esta-v01.mp4 · instagram-reels (Instagram Reels / Facebook Reels 9:16)
  medidas: {"tamanho_mb":2.608,"largura":1080,"altura":1920,"codec_video":"h264","pix_fmt":"yuv420p","fps":30,"duracao_s":15,"codec_audio":"aac","audio_hz":48000,"loudness_lufs":-70,"pico_dbtp":null}
  AVISO: Limite de tamanho de arquivo não verificado para este formato.
  AVISO: Limites de duração não verificados para este formato.
  AVISO: Loudness -70 LUFS fora do alvo -14±2 LUFS.
---
APROVADO · projetos/2026-002-teste-tokens-b3-reels/entrega/finais/reels-onde-esta/capa-reels-onde-esta-v01.png · tiktok-capa (Capa de vídeo vertical (TikTok/Reels))
  medidas: {"tamanho_mb":1.672,"largura":1080,"altura":1920,"codec":"png"}
  AVISO: Limite de tamanho de arquivo não verificado para este formato.
---
REPROVADO · projetos/2026-002-teste-tokens-b3-reels/entrega/finais/reels-onde-esta/capa-reels-onde-esta-v01.png · instagram-reels (Instagram Reels / Facebook Reels 9:16)
  medidas: {"tamanho_mb":1.672}
  ERRO : Extensão .png não aceita para instagram-reels (aceitas: mp4).
  AVISO: Limite de tamanho de arquivo não verificado para este formato.
```

- MP4: APROVADO em `instagram-reels`. Loudness -70 LUFS = faixa AAC de silêncio digital por decisão do CD (sem trilha licenciada).
- Capa PNG: APROVADO em `tiktok-capa` (1080×1920); REPROVADO em `instagram-reels` só por extensão (o formato aceita apenas MP4 — não há formato de capa de Reels em `formatos.json`).
- `validar-estudio.mjs`: 0 erros, 2 avisos (um: Blender ausente).
