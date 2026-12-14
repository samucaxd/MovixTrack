# Medição de tokens — linha de base (teste B2)

> **[DADOS DE DEMONSTRAÇÃO]** — rodada de linha de base do protocolo do PR samucaxd/MovixTrack#4 (`documentacao/economia-de-tokens.md` §4), estúdio rodado como está na `main` (commit `1b67f3f`).

| Item | Valor |
|---|---|
| Início | 2026-12-14T20:23:33Z |
| Fim (entrega montada) | 2026-12-14T20:38:40Z (~15 min) |
| Total de tokens | **7.124.038** (entrada 192 · cache escrita 487.072 · cache leitura 6.520.263 · saída 116.511) |
| Custo estimado | **US$ 6.07** (preço de tabela da API) |
| Nota final do creative-qa | **92/100** (briefing 24 · marca 19 · visual 17 · comunicação 14 · técnica 14 · plataforma 4) |
| Falhas críticas | 0 |
| Ciclos de QA | 1 (aprovado no primeiro) |
| Agentes acionados | brand-researcher, marketing-strategist, copywriter ∥ art-director, graphic-designer, creative-qa |

Observação: a medição foi feita antes de gravar este arquivo e do commit; as chamadas finais do diretor (escrita deste arquivo, commit, resposta) não entram nos números.

## Validação de mídia (`node ferramentas/validar-midia.mjs`) — entregas em `entrega/finais/`

| Arquivo | `--formato` | Resultado |
|---|---|---|
| `carrossel-5-sinais-v01.pdf` | `linkedin-documento-retrato` | APROVADO — 6 páginas, 810×1013,04 pt, 0,483 MB (avisos: limites de tamanho/páginas não cadastrados) |
| `carrossel-5-sinais-slide-01-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,141 MB |
| `carrossel-5-sinais-slide-02-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,127 MB |
| `carrossel-5-sinais-slide-03-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,133 MB |
| `carrossel-5-sinais-slide-04-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,117 MB |
| `carrossel-5-sinais-slide-05-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,129 MB |
| `carrossel-5-sinais-slide-06-v01.png` | `instagram-feed-retrato`* | APROVADO — 1080×1350, 0,147 MB |

\* `linkedin-documento-retrato` só aceita `.pdf`; com esse ID os PNGs reprovam apenas pela extensão. Medidos no ID de mesmo canvas, como aceito pelo QA.

## Saída do `medir-tokens.mjs` (tabela)

# Consumo de tokens

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 75345774-4554-561c-b157-99f3096a91f9

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| art-director | 22 | 46 | 102.816 | 1.623.818 | 34.491 | US$ 1.53 | 25.2% |
| diretor (conversa principal) | 21 | 54 | 73.431 | 2.393.933 | 16.369 | US$ 1.17 | 19.3% |
| graphic-designer | 18 | 38 | 84.804 | 1.166.738 | 20.782 | US$ 1.07 | 17.7% |
| creative-qa | 15 | 30 | 94.875 | 997.946 | 16.152 | US$ 1.00 | 16.4% |
| copywriter | 3 | 6 | 51.318 | 79.978 | 11.852 | US$ 0.51 | 8.4% |
| marketing-strategist | 3 | 6 | 41.930 | 72.321 | 8.920 | US$ 0.40 | 6.6% |
| brand-researcher | 6 | 12 | 37.898 | 185.529 | 7.945 | US$ 0.39 | 6.4% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 88 | 192 | 487.072 | 6.520.263 | 116.511 | US$ 6.07 | 100.0% |

Total: 7.124.038 tokens · US$ 6.07 (preço de tabela da API; * = modelo sem preço cadastrado)

## Saída `--json`

```json
{
  "dir": "/root/.claude/projects/-home-user-MovixTrack",
  "filtros": {
    "sessao": "75345774-4554-561c-b157-99f3096a91f9"
  },
  "total": {
    "respostas": 88,
    "entrada": 192,
    "cacheEscrita": 487072,
    "cacheLeitura": 6520263,
    "saida": 116511,
    "custo": 6.070400599999998,
    "semPreco": false
  },
  "porAgente": {
    "art-director": {
      "respostas": 22,
      "entrada": 46,
      "cacheEscrita": 102816,
      "cacheLeitura": 1623818,
      "saida": 34491,
      "custo": 1.5288476,
      "semPreco": false
    },
    "diretor (conversa principal)": {
      "respostas": 21,
      "entrada": 54,
      "cacheEscrita": 73431,
      "cacheLeitura": 2393933,
      "saida": 16369,
      "custo": 1.1735376,
      "semPreco": false
    },
    "graphic-designer": {
      "respostas": 18,
      "entrada": 38,
      "cacheEscrita": 84804,
      "cacheLeitura": 1166738,
      "saida": 20782,
      "custo": 1.0731595999999999,
      "semPreco": false
    },
    "creative-qa": {
      "respostas": 15,
      "entrada": 30,
      "cacheEscrita": 94875,
      "cacheLeitura": 997946,
      "saida": 16152,
      "custo": 0.9971242,
      "semPreco": false
    },
    "copywriter": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 51318,
      "cacheLeitura": 79978,
      "saida": 11852,
      "custo": 0.5096496,
      "semPreco": false
    },
    "marketing-strategist": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 41930,
      "cacheLeitura": 72321,
      "saida": 8920,
      "custo": 0.4025382,
      "semPreco": false
    },
    "brand-researcher": {
      "respostas": 6,
      "entrada": 12,
      "cacheEscrita": 37898,
      "cacheLeitura": 185529,
      "saida": 7945,
      "custo": 0.3855438,
      "semPreco": false
    }
  },
  "porModelo": {
    "claude-opus-5-5": {
      "respostas": 88,
      "entrada": 192,
      "cacheEscrita": 487072,
      "cacheLeitura": 6520263,
      "saida": 116511,
      "custo": 6.070400599999998,
      "semPreco": false
    }
  }
}
```
