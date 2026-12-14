# Medição de tokens — linha de base (B1)

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto `2026-002-teste-tokens-b1-post` · Protocolo: `documentacao/economia-de-tokens.md` §4 (PR #4) · Estúdio rodado como está na `main`.

## Execução

| Item | Valor |
|---|---|
| Início | 2026-12-14T20:23:19Z |
| Fim do pipeline (entrega montada) / medição | 2026-12-14T20:35:42Z |
| Sessão | `223650f2-4b4a-5534-8c50-4570ac33b62a` |
| Script | `ferramentas/medir-tokens.mjs` do branch `claude/project-thread-cpgn7p` (não adicionado ao repositório) |
| Pipeline | 1 Briefing → 2 brand-researcher (enxuta) + marketing-strategist → 3 copywriter ∥ art-director → 4 plano → 5 graphic-designer → 6 creative-qa → correção de texto (copywriter) → 7 entrega |
| Acionamentos de subagentes | 7 (brand-researcher, marketing-strategist, copywriter ×2 [criação + alt text], art-director, graphic-designer, creative-qa) |

## Resultado de qualidade

| Item | Valor |
|---|---|
| Nota final do creative-qa | **87/100** (briefing 21, marca 18, visual 17, comunicação 12, técnica 15, plataforma 4) |
| Decisão | APROVADO |
| Falhas críticas | nenhuma |
| Ciclos de QA | 1 (correção ALTA de alt text aplicada depois, só texto, sem novo ciclo; correções MÉDIA/BAIXA não aplicadas) |

## `validar-midia.mjs` por entrega

| Arquivo | Formato | Resultado |
|---|---|---|
| `entrega/finais/post-palma-da-mao/post-palma-da-mao-v01.png` | `instagram-feed-retrato` | APROVADO — 1080×1350, PNG, 0,433 MB · AVISO: limite de tamanho de arquivo não verificado para este formato |

## Consumo (saída do script)

### Tabela

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão 223650f2-4b4a-5534-8c50-4570ac33b62a

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| diretor (conversa principal) | 25 | 61 | 76.673 | 2.888.204 | 15.454 | US$ 1.27 | 23.5% |
| art-director | 13 | 26 | 89.338 | 715.787 | 30.838 | US$ 1.21 | 22.3% |
| creative-qa | 11 | 22 | 82.564 | 560.562 | 15.319 | US$ 0.83 | 15.4% |
| copywriter | 7 | 16 | 102.596 | 237.186 | 11.343 | US$ 0.79 | 14.6% |
| graphic-designer | 12 | 24 | 65.138 | 558.485 | 14.287 | US$ 0.72 | 13.4% |
| brand-researcher | 3 | 6 | 41.304 | 62.312 | 4.469 | US$ 0.31 | 5.7% |
| marketing-strategist | 3 | 6 | 35.841 | 67.709 | 4.041 | US$ 0.27 | 5.1% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 74 | 161 | 493.454 | 5.090.245 | 95.751 | US$ 5.40 | 100.0% |

Total: 5.679.611 tokens · US$ 5.40 (preço de tabela da API; * = modelo sem preço cadastrado)

## Totais

- **Total: 5.679.611 tokens** (entrada 161 · cache escrita 493.454 · cache leitura 5.090.245 · saída 95.751) em 74 respostas.
- **Custo estimado: US$ 5,40** (preço de tabela da API).
- Top 5 por custo: diretor US$ 1,27 (23,5%) · art-director US$ 1,21 (22,3%) · creative-qa US$ 0,83 (15,4%) · copywriter US$ 0,79 (14,6%) · graphic-designer US$ 0,72 (13,4%).
- Observação: a medição foi tirada ao fim do pipeline; as poucas respostas do diretor depois disso (gravar este arquivo, commit e resumo) não estão contadas.

## JSON (`--json`)

```json
{
  "dir": "/root/.claude/projects/-home-user-MovixTrack",
  "filtros": {
    "sessao": "223650f2-4b4a-5534-8c50-4570ac33b62a"
  },
  "total": {
    "respostas": 74,
    "entrada": 161,
    "cacheEscrita": 493454,
    "cacheLeitura": 5090245,
    "saida": 95751,
    "custo": 5.400983000000001,
    "semPreco": false
  },
  "porAgente": {
    "diretor (conversa principal)": {
      "respostas": 25,
      "entrada": 61,
      "cacheEscrita": 76673,
      "cacheLeitura": 2888204,
      "saida": 15454,
      "custo": 1.2703298000000003,
      "semPreco": false
    },
    "art-director": {
      "respostas": 13,
      "entrada": 26,
      "cacheEscrita": 89338,
      "cacheLeitura": 715787,
      "saida": 30838,
      "custo": 1.2067113999999999,
      "semPreco": false
    },
    "creative-qa": {
      "respostas": 11,
      "entrada": 22,
      "cacheEscrita": 82564,
      "cacheLeitura": 560562,
      "saida": 15319,
      "custo": 0.8314004000000002,
      "semPreco": false
    },
    "copywriter": {
      "respostas": 7,
      "entrada": 16,
      "cacheEscrita": 102596,
      "cacheLeitura": 237186,
      "saida": 11343,
      "custo": 0.7873412000000001,
      "semPreco": false
    },
    "graphic-designer": {
      "respostas": 12,
      "entrada": 24,
      "cacheEscrita": 65138,
      "cacheLeitura": 558485,
      "saida": 14287,
      "custo": 0.7232230000000001,
      "semPreco": false
    },
    "brand-researcher": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 41304,
      "cacheLeitura": 62312,
      "saida": 4469,
      "custo": 0.3083864,
      "semPreco": false
    },
    "marketing-strategist": {
      "respostas": 3,
      "entrada": 6,
      "cacheEscrita": 35841,
      "cacheLeitura": 67709,
      "saida": 4041,
      "custo": 0.2735908,
      "semPreco": false
    }
  },
  "porModelo": {
    "claude-opus-5-5": {
      "respostas": 74,
      "entrada": 161,
      "cacheEscrita": 493454,
      "cacheLeitura": 5090245,
      "saida": 95751,
      "custo": 5.400983000000001,
      "semPreco": false
    }
  }
}
```
