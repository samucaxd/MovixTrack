# Medição de tokens — rodada DEPOIS (briefing B2)

> **[DADOS DE DEMONSTRAÇÃO]** · Protocolo: `documentacao/economia-de-tokens.md` §4 · Branch medido: `claude/project-thread-cpgn7p` (PR #4), executado em branch de desenvolvimento própria.

## Resumo

| Item | Valor |
|---|---|
| Início | 2026-12-14T21:07:18Z |
| Fim (entrega pronta; antes da medição/commit) | 2026-12-14T21:16:38Z |
| Modo expresso | **Sim** (carrossel curto; `marca/` com perfil e tom de voz) — sem brand-researcher/marketing-strategist |
| Agentes acionados | copywriter → art-director → graphic-designer → creative-qa |
| Ciclos de QA | 1 |
| Nota final do creative-qa | **88/100** — APROVADO |
| Falhas críticas | 0 |
| Total de tokens | 4.489.106 |
| Custo estimado | **US$ 3.44** (preço de tabela da API) |

## validar-midia (entregas em `entrega/finais/`)

| Arquivo | Formato | Resultado |
|---|---|---|
| `carrossel-5-sinais-v01.pdf` (6 págs, 0,28 MB) | `linkedin-documento-retrato` | APROVADO (avisos: limite de tamanho/páginas não verificado) |
| `carrossel-5-sinais-v01-png/slide-01…06-v01.png` | `linkedin-imagem-retrato` | APROVADO (6/6) |

## Saída do `medir-tokens.mjs` (tabela)

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 568a20af-10e5-5a7d-a4f0-6f244e72f342

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| diretor (conversa principal) | 21 | 46 | 65.820 | 2.365.771 | 12.973 | US$ 1.06 | 30.9% |
| art-director | 14 | 28 | 69.810 | 776.809 | 24.454 | US$ 0.99 | 28.9% |
| creative-qa | 10 | 20 | 70.397 | 481.425 | 12.784 | US$ 0.70 | 20.5% |
| copywriter | 6 | 12 | 39.548 | 199.169 | 9.340 | US$ 0.42 | 12.3% |
| graphic-designer | 8 | 16 | 56.517 | 295.593 | 8.574 | US$ 0.26 | 7.5% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 51 | 106 | 245.575 | 3.823.174 | 59.551 | US$ 3.18 | 92.5% |
| claude-sonnet-5-5 | 8 | 16 | 56.517 | 295.593 | 8.574 | US$ 0.26 | 7.5% |

Total: 4.489.106 tokens · US$ 3.44 (preço de tabela da API; * = modelo sem preço cadastrado)

## Saída `--json` (total)

```json
{
  "total": {
    "respostas": 59,
    "entrada": 122,
    "cacheEscrita": 302092,
    "cacheLeitura": 4118767,
    "saida": 68125,
    "custo": 3.4405776000000006,
    "semPreco": false
  }
}
```

Observação: a medição foi feita ao fim da entrega; o turno de commit/push e esta resposta final não entram nos números.
