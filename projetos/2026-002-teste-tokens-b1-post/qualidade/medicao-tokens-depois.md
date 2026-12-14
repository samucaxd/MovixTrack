# Medição de tokens — DEPOIS (briefing B1)

> **[DADOS DE DEMONSTRAÇÃO]** · Protocolo: `documentacao/economia-de-tokens.md` §4 · Rodada com as medidas do PR #4 aplicadas (branch `claude/project-thread-cpgn7p`)

## Resumo da rodada

| Item | Valor |
|---|---|
| Projeto | `2026-002-teste-tokens-b1-post` |
| Sessão medida | `408b445a-05de-54c3-abf2-0457a740df14` |
| Início | 2026-12-14T21:07:15Z |
| Fim (entrega pronta, antes da medição) | 2026-12-14T21:15:33Z |
| Modo expresso | **Sim** (post estático único; `marca/` com perfil e tom de voz) — sem `brand-researcher` e `marketing-strategist` |
| Agentes acionados | copywriter → art-director → graphic-designer → creative-qa (1 vez cada) |
| Ciclos de QA | **1** |
| Nota final do creative-qa | **92/100** (briefing 24 · marca 18 · visual 18 · comunicação 14 · técnica 14 · plataforma 4) |
| Falhas críticas | **0** |
| Decisão | APROVADO |
| Perguntas ao usuário | 0 |

## `validar-midia.mjs` nas entregas

| Arquivo | Formato | Resultado |
|---|---|---|
| `producao/renderizacoes/post-v01.png` | `instagram-feed-retrato` | APROVADO — 1080×1350, PNG, 0,442 MB · AVISO: limite de tamanho não verificado para o formato |
| `entrega/finais/post-instagram-feed-v01.png` | `instagram-feed-retrato` | APROVADO — 1080×1350, PNG, 0,442 MB · mesmo AVISO |
| `entrega/legendas/legenda-instagram.md` | texto | não se aplica ao validador de mídia |

## Saída de `medir-tokens.mjs` (tabela)

Comando: `node ferramentas/medir-tokens.mjs --dir ~/.claude/projects/-home-user-MovixTrack --sessao 408b445a-05de-54c3-abf2-0457a740df14`

### Consumo de tokens

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 408b445a-05de-54c3-abf2-0457a740df14

#### Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| art-director | 16 | 32 | 82.709 | 897.799 | 25.287 | US$ 1.10 | 34.1% |
| diretor (conversa principal) | 18 | 42 | 58.637 | 1.921.417 | 13.408 | US$ 0.95 | 29.3% |
| creative-qa | 12 | 24 | 68.920 | 552.835 | 11.637 | US$ 0.69 | 21.3% |
| copywriter | 3 | 6 | 39.772 | 59.453 | 5.314 | US$ 0.32 | 9.8% |
| graphic-designer | 5 | 10 | 41.456 | 132.550 | 5.740 | US$ 0.17 | 5.4% |

#### Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 49 | 104 | 250.038 | 3.431.504 | 55.646 | US$ 3.05 | 94.6% |
| claude-sonnet-5-5 | 5 | 10 | 41.456 | 132.550 | 5.740 | US$ 0.17 | 5.4% |

Total: 3.917.048 tokens · US$ 3.22 (preço de tabela da API; * = modelo sem preço cadastrado)

**Total: 3.664.515 tokens · custo estimado US$ 3,13** (preço de tabela da API). Observação: a medição foi feita antes desta etapa de registro/commit; os passos finais da conversa principal ficam fora do número.

## Saída `--json`

```json
{
  "dir": "/root/.claude/projects/-home-user-MovixTrack",
  "filtros": {
    "sessao": "408b445a-05de-54c3-abf2-0457a740df14"
  },
  "total": {
    "respostas": 54,
    "entrada": 114,
    "cacheEscrita": 291494,
    "cacheLeitura": 3564054,
    "saida": 61386,
    "custo": 3.2241418,
    "semPreco": false
  },
  "porAgente": {
    "art-director": {
      "respostas": 16,
      "entrada": 32,
      "cacheEscrita": 82709,
      "cacheLeitura": 897799,
      "saida": 25287,
      "custo": 1.0989727999999999,
      "semPreco": false
    },
    "diretor (conversa principal)": {
      "respostas": 18,
      "entrada": 42,
      "cacheEscrita": 58637,
      "cacheLeitura": 1921417,
      "saida": 13408,
      "custo": 0.9457964000000001,
      "semPreco": false
    },
    "creative-qa": {
      "respostas": 12,
      "entrada": 24,
      "cacheEscrita": 68920,
      "cacheLeitura": 552835,
      "saida": 11637,
      "custo": 0.6880029999999999,
      "semPreco": false
    },
    "copywriter": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 39772,
      "cacheLeitura": 59453,
      "saida": 5314,
      "custo": 0.3170546,
      "semPreco": false
    },
    "graphic-designer": {
      "respostas": 5,
      "entrada": 10,
      "cacheEscrita": 41456,
      "cacheLeitura": 132550,
      "saida": 5740,
      "custo": 0.174315,
      "semPreco": false
    }
  },
  "porModelo": {
    "claude-opus-5-5": {
      "respostas": 49,
      "entrada": 104,
      "cacheEscrita": 250038,
      "cacheLeitura": 3431504,
      "saida": 55646,
      "custo": 3.0498268,
      "semPreco": false
    },
    "claude-sonnet-5-5": {
      "respostas": 5,
      "entrada": 10,
      "cacheEscrita": 41456,
      "cacheLeitura": 132550,
      "saida": 5740,
      "custo": 0.174315,
      "semPreco": false
    }
  }
}
```
