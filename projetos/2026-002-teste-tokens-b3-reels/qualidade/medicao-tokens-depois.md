# Medição de tokens — rodada DEPOIS (B3 Reels)

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste. Protocolo: `documentacao/economia-de-tokens.md` §4. Base: branch do PR #4 (`claude/project-thread-cpgn7p`), commit `3687d8b`.

| Item | Valor |
|---|---|
| Briefing | B3 — Reels vertical (motion), `documentacao/testes-tokens/briefings-padrao.md` |
| Início | 2026-12-14T21:07:22Z |
| Fim (medição) | 2026-12-14T21:28:34Z |
| Sessão | `b68e7760-cce0-5d64-b0b2-d97ff649f0ab` |
| Modo expresso | **Não**. A peça é vídeo/motion, e a skill limita o expresso a post estático, carrossel curto ou ajuste. Pipeline completo com pesquisa enxuta. |
| Ciclos de QA | **2** (ciclo 1: 89, REPROVADO por FC-4; ciclo 2: 96, APROVADO) |
| Nota final do creative-qa | **96/100** (briefing 25 · marca 20 · visual 19 · comunicação 14 · técnica 14 · plataforma 4) |
| Falhas críticas | Ciclo 1: FC-4, a 1ª linha do hook passava 5 px do limite x 888 (vídeo e capa). Ciclo 2: nenhuma. |
| Total de tokens | **9.575.226** |
| Custo estimado | **US$ 6,02** (preço de tabela da API) |

## Modelo por agente (frontmatter neste branch)

| Agente | Modelo | Effort |
|---|---|---|
| diretor (conversa principal) | claude-opus-5-5 (sessão) | — |
| creative-qa, art-director, copywriter | opus | medium |
| motion-director, brand-researcher, marketing-strategist | sonnet | medium |

## Saída do `medir-tokens.mjs` (tabela)

`node ferramentas/medir-tokens.mjs --dir ~/.claude/projects/-home-user-MovixTrack --sessao b68e7760-cce0-5d64-b0b2-d97ff649f0ab`

Transcrições: /root/.claude/projects/-home-user-MovixTrack · sessão b68e7760-cce0-5d64-b0b2-d97ff649f0ab

## Por agente

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| diretor (conversa principal) | 37 | 90 | 85.399 | 4.502.306 | 20.284 | US$ 1.73 | 28.8% |
| creative-qa | 32 | 64 | 120.143 | 1.486.862 | 34.059 | US$ 1.58 | 26.2% |
| art-director | 28 | 56 | 112.932 | 1.251.635 | 35.817 | US$ 1.53 | 25.4% |
| motion-director | 23 | 50 | 86.716 | 1.410.836 | 21.845 | US$ 0.58 | 9.6% |
| copywriter | 4 | 8 | 33.746 | 99.236 | 7.554 | US$ 0.34 | 5.6% |
| brand-researcher | 5 | 10 | 39.539 | 133.708 | 3.808 | US$ 0.15 | 2.5% |
| marketing-strategist | 3 | 6 | 26.433 | 58.289 | 3.795 | US$ 0.11 | 1.8% |

## Por modelo

| | Respostas | Entrada | Cache (escrita) | Cache (leitura) | Saída | Custo est. | % do custo |
|---|---:|---:|---:|---:|---:|---:|---:|
| claude-opus-5-5 | 101 | 218 | 352.220 | 7.340.039 | 97.714 | US$ 5.18 | 86.1% |
| claude-sonnet-5-5 | 31 | 66 | 152.688 | 1.602.833 | 29.448 | US$ 0.84 | 13.9% |

Total: 9.575.226 tokens · US$ 6.02 (preço de tabela da API; * = modelo sem preço cadastrado)

## Saída `--json` (resumo)

```json
{
 "total": {
  "respostas": 132,
  "entrada": 284,
  "cacheEscrita": 504908,
  "cacheLeitura": 8942872,
  "saida": 127162,
  "custo": 6.0208751,
  "semPreco": false
 },
 "porModelo": {
  "claude-opus-5-5": {
   "respostas": 101,
   "entrada": 218,
   "cacheEscrita": 352220,
   "cacheLeitura": 7340039,
   "saida": 97714,
   "custo": 5.184259799999999,
   "semPreco": false
  },
  "claude-sonnet-5-5": {
   "respostas": 31,
   "entrada": 66,
   "cacheEscrita": 152688,
   "cacheLeitura": 1602833,
   "saida": 29448,
   "custo": 0.8366153,
   "semPreco": false
  }
 }
}
```

## Validação de mídia (`node ferramentas/validar-midia.mjs`)

| Arquivo | Formato | Resultado |
|---|---|---|
| `producao/renderizacoes/reels-palma-da-mao/reels-palma-da-mao-v01.mp4` | instagram-reels | APROVADO (depois reprovado no QA pela FC-4) |
| `producao/renderizacoes/reels-palma-da-mao/capa-reels-v01.png` | instagram-reels | REPROVADO: extensão .png não aceita; o formato só aceita mp4 |
| `producao/renderizacoes/reels-palma-da-mao/capa-reels-v01.png` | tiktok-capa | APROVADO |
| `entrega/finais/reels-palma-da-mao/reels-palma-da-mao-v02.mp4` | instagram-reels | **APROVADO**: 1080×1920, h264, yuv420p, 30 fps, 15 s, 1,07 MB. Avisos: sem áudio (intencional); limites de tamanho e duração não verificados |
| `entrega/finais/reels-palma-da-mao/capa-reels-v02.png` | tiktok-capa | **APROVADO**: 1080×1920 PNG, 1,12 MB. Aviso: limite de tamanho não verificado |

## Observações

- A fase de estratégia usou 2 subagentes, mas enxutos (8 respostas em Sonnet, cerca de US$ 0,26).
- O motion-director foi retomado com SendMessage para a correção, em vez de criar um agente novo.
- O custo do ciclo de correção está distribuído entre art-director, motion-director e creative-qa (2ª chamada de cada).
- A medição foi tirada antes de gravar este arquivo e de fazer o commit. Esses passos finais não entram nos números.
