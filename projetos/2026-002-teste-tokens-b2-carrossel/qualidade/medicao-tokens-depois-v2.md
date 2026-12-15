# Medição de tokens — B2 carrossel LinkedIn · rodada "depois v2"

> **[DADOS DE DEMONSTRAÇÃO]** · Protocolo: `documentacao/economia-de-tokens.md` §4 · Branch-base: PR #4 (`claude/project-thread-cpgn7p` @ 9aef5c8) · Branch desta rodada: `claude/teste-tokens-b2-depois-v2-1797356120`

| Campo | Valor |
|---|---|
| Início | 2026-12-15T17:35:11Z |
| Fim (medição) | 2026-12-15T17:46:35Z (≈ 12 min) |
| Sessão | `c1ebc4cf-4088-5fc9-9da4-72874121f525` |
| Modo expresso | **Sim** (carrossel curto; `marca/` com perfil e tom de voz) — sem brand-researcher/marketing-strategist |
| Pipeline | copywriter → art-director (com `brief-producao.md`, 4.031 B) → graphic-designer → creative-qa |
| Nota final do creative-qa | **91/100** (briefing 24 · marca 17 · visual 18 · comunicação 14 · técnica 14 · plataforma 4) |
| Falhas críticas | **0** |
| Ciclos de QA | **1** (aprovado no 1º) |
| Recomendações não bloqueantes | 1 média (ícone `icon-preto.png` nas lâm. 1–5) + baixas; não aplicadas (pacote aprovado) |

## validar-midia.mjs (entregas)

| Arquivo | Formato | Resultado |
|---|---|---|
| `entrega/finais/carrossel-5-sinais-v01.pdf` | `linkedin-documento-retrato` | APROVADO — 6 págs., 0,517 MB (avisos: limites de tamanho/páginas não verificados) |
| `entrega/finais/png-v01/slide-01..06.png` | `linkedin-imagem-retrato` | APROVADO ×6 — 1080×1350 |

## Saída do medir-tokens.mjs (tabela)


## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| diretor (conversa principal) | 21 | 46 | 128.469 | 2.302.658 | 15.383 | US$ 1.41 | 35.7% |
| creative-qa | 13 | 26 | 83.417 | 710.081 | 14.431 | US$ 0.85 | 21.4% |
| art-director | 12 | 24 | 51.292 | 526.939 | 19.540 | US$ 0.75 | 19.0% |
| copywriter | 6 | 12 | 52.131 | 180.502 | 13.961 | US$ 0.58 | 14.6% |
| graphic-designer | 11 | 22 | 59.171 | 457.222 | 17.467 | US$ 0.37 | 9.3% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 52 | 108 | 315.309 | 3.720.180 | 63.315 | US$ 3.59 | 90.7% |
| claude-sonnet-5-5 | 11 | 22 | 59.171 | 457.222 | 17.467 | US$ 0.37 | 9.3% |

Total: 4.632.794 tokens · US$ 3.96 (preço de tabela da API; * = modelo sem preço cadastrado)

## Saída --json

```json
{
  "dir": "/root/.claude/projects/-home-user-MovixTrack",
  "filtros": {
    "sessao": "c1ebc4cf-4088-5fc9-9da4-72874121f525"
  },
  "total": {
    "respostas": 63,
    "entrada": 130,
    "cacheEscrita": 374480,
    "cacheLeitura": 4177402,
    "saida": 80782,
    "custo": 3.9556767000000006,
    "semPreco": false
  },
  "porAgente": {
    "diretor (conversa principal)": {
      "respostas": 21,
      "entrada": 46,
      "cacheEscrita": 128469,
      "cacheLeitura": 2302658,
      "saida": 15383,
      "custo": 1.4107206,
      "semPreco": false
    },
    "creative-qa": {
      "respostas": 13,
      "entrada": 26,
      "cacheEscrita": 83417,
      "cacheLeitura": 710081,
      "saida": 14431,
      "custo": 0.8478252000000002,
      "semPreco": false
    },
    "art-director": {
      "respostas": 12,
      "entrada": 24,
      "cacheEscrita": 51292,
      "cacheLeitura": 526939,
      "saida": 19540,
      "custo": 0.7527438,
      "semPreco": false
    },
    "copywriter": {
      "respostas": 6,
      "entrada": 12,
      "cacheEscrita": 52131,
      "cacheLeitura": 180502,
      "saida": 13961,
      "custo": 0.5760234000000001,
      "semPreco": false
    },
    "graphic-designer": {
      "respostas": 11,
      "entrada": 22,
      "cacheEscrita": 59171,
      "cacheLeitura": 457222,
      "saida": 17467,
      "custo": 0.3683636999999999,
      "semPreco": false
    }
  },
  "porModelo": {
    "claude-opus-5-5": {
      "respostas": 52,
      "entrada": 108,
      "cacheEscrita": 315309,
      "cacheLeitura": 3720180,
      "saida": 63315,
      "custo": 3.587313,
      "semPreco": false
    },
    "claude-sonnet-5-5": {
      "respostas": 11,
      "entrada": 22,
      "cacheEscrita": 59171,
      "cacheLeitura": 457222,
      "saida": 17467,
      "custo": 0.3683636999999999,
      "semPreco": false
    }
  }
}
```

## Comparação

| Rodada | Tokens | Custo est. | Nota | Ciclos |
|---|---:|---:|---:|---:|
| Linha de base (main) | 7.124.038 | US$ 6,07 | 92 | 1 |
| Depois (PR #4, v1) | 4.489.106 | US$ 3,44 | 88 | 1 |
| Depois v2 (esta) | 4.632.794 | US$ 3,96 | 91 | 1 |

Observação: a medição inclui os turnos do Creative Director até a geração deste arquivo; o commit/push e a resposta final ficam fora.
