# Medição de tokens — linha de base (briefing B3)

> **[DADOS DE DEMONSTRAÇÃO]** — rodada de LINHA DE BASE do protocolo de economia de tokens (PR #4, `documentacao/economia-de-tokens.md` §4). Estúdio rodado como está na `main` (commit `1b67f3f`), pipeline completo com subagentes.
> Projeto: `2026-002-teste-tokens-b3-reels` · Sessão: `50a3f3a2-55e2-5db5-aeec-d6b81e446dfa`

## Horários

| Marco | UTC |
|---|---|
| Início (primeiro comando da sessão) | 2026-12-14T20:23:34Z |
| Fim do pipeline (entrega pronta, antes da medição) | 2026-12-14T20:50:50Z |
| Duração | ~27 min |

## Resultado da medição (`medir-tokens.mjs`, tabela)

```
# Consumo de tokens

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 50a3f3a2-55e2-5db5-aeec-d6b81e446dfa

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| motion-director | 48 | 100 | 171.065 | 5.525.595 | 58.625 | US$ 3.13 | 35.4% |
| diretor (conversa principal) | 33 | 78 | 79.664 | 3.912.461 | 19.571 | US$ 1.57 | 17.8% |
| art-director | 16 | 34 | 90.679 | 1.088.963 | 41.095 | US$ 1.49 | 16.9% |
| creative-qa | 23 | 48 | 93.692 | 1.408.198 | 20.066 | US$ 1.15 | 13.0% |
| copywriter | 11 | 22 | 83.921 | 363.544 | 12.552 | US$ 0.74 | 8.4% |
| brand-researcher | 9 | 18 | 41.891 | 327.794 | 8.039 | US$ 0.44 | 4.9% |
| marketing-strategist | 3 | 6 | 38.078 | 71.544 | 5.554 | US$ 0.32 | 3.6% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 143 | 306 | 598.990 | 12.698.099 | 165.502 | US$ 8.85 | 100.0% |

Total: 13.462.897 tokens · US$ 8.85 (preço de tabela da API; * = modelo sem preço cadastrado)
```

**Total:** 13.462.897 tokens (entrada 306 · cache escrita 598.990 · cache leitura 12.698.099 · saída 165.502) · **custo estimado US$ 8,85** (preço de tabela da API; modelo único claude-opus-5-5, 143 respostas).

Observação: a medição foi feita antes do commit/push e da escrita deste arquivo; o consumo dessas últimas ações do diretor não está incluído (marginal). A linha do copywriter soma as duas execuções (texto + correção do alt text).

## Qualidade

| Item | Resultado |
|---|---|
| Nota final do creative-qa | **89/100** (briefing 23/25 · marca 18/20 · visual 16/20 · comunicação 12/15 · técnica 15/15 · plataforma 5/5) |
| Falhas críticas | **0** (10 verificadas) |
| Ciclos de QA | **1** (APROVADO no ciclo 1) |
| Correções pós-QA | #2 alt text (copywriter, MÉDIA) aplicada; #1, #3, #4, #5 (motion-director, MÉDIA/BAIXA) deixadas para v02 opcional |

## `validar-midia.mjs` em cada entrega

| Entrega | Formato | Resultado |
|---|---|---|
| `entrega/finais/reels-onde-esta/reels-onde-esta-v01.mp4` | `instagram-reels` | **APROVADO** — 1080×1920, h264, yuv420p, 30 fps, 15 s, AAC 48 kHz, −14,1 LUFS, pico −7 dBTP, 4,324 MB · AVISOS: limite de tamanho e de duração não verificados para o formato |
| `entrega/finais/reels-onde-esta/capa-reels-onde-esta-v01.png` | `instagram-stories` | **APROVADO** — 1080×1920 PNG, 0,976 MB · AVISO: limite de tamanho não verificado |

`validar-estudio.mjs`: 0 erros, 2 avisos (inclui Blender não instalado — não usado).

## Agentes acionados (ordem)

brand-researcher → marketing-strategist → copywriter ∥ art-director → motion-director → creative-qa (ciclo 1) → copywriter (correção alt text).

## Saída JSON (`--json`)

```json
{
  "dir": "/root/.claude/projects/-home-user-MovixTrack",
  "filtros": {
    "sessao": "50a3f3a2-55e2-5db5-aeec-d6b81e446dfa"
  },
  "total": {
    "respostas": 143,
    "entrada": 306,
    "cacheEscrita": 598990,
    "cacheLeitura": 12698099,
    "saida": 165502,
    "custo": 8.845833800000001,
    "semPreco": false
  },
  "porAgente": {
    "motion-director": {
      "respostas": 48,
      "entrada": 100,
      "cacheEscrita": 171065,
      "cacheLeitura": 5525595,
      "saida": 58625,
      "custo": 3.133344,
      "semPreco": false
    },
    "diretor (conversa principal)": {
      "respostas": 33,
      "entrada": 78,
      "cacheEscrita": 79664,
      "cacheLeitura": 3912461,
      "saida": 19571,
      "custo": 1.5725442,
      "semPreco": false
    },
    "art-director": {
      "respostas": 16,
      "entrada": 34,
      "cacheEscrita": 90679,
      "cacheLeitura": 1088963,
      "saida": 41095,
      "custo": 1.4932235999999997,
      "semPreco": false
    },
    "creative-qa": {
      "respostas": 23,
      "entrada": 48,
      "cacheEscrita": 93692,
      "cacheLeitura": 1408198,
      "saida": 20066,
      "custo": 1.1516116,
      "semPreco": false
    },
    "copywriter": {
      "respostas": 11,
      "entrada": 22,
      "cacheEscrita": 83921,
      "cacheLeitura": 363544,
      "saida": 12552,
      "custo": 0.7434418,
      "semPreco": false
    },
    "brand-researcher": {
      "respostas": 9,
      "entrada": 18,
      "cacheEscrita": 41891,
      "cacheLeitura": 327794,
      "saida": 8039,
      "custo": 0.4358658,
      "semPreco": false
    },
    "marketing-strategist": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 38078,
      "cacheLeitura": 71544,
      "saida": 5554,
      "custo": 0.31580280000000005,
      "semPreco": false
    }
  },
  "porModelo": {
    "claude-opus-5-5": {
      "respostas": 143,
      "entrada": 306,
      "cacheEscrita": 598990,
      "cacheLeitura": 12698099,
      "saida": 165502,
      "custo": 8.845833800000001,
      "semPreco": false
    }
  }
}
```
