# Modelos

Modelos dos documentos intermediários do pipeline. O script `node ferramentas/novo-projeto.mjs "<slug>"` copia todos para a pasta do projeto e substitui `{{ID}}`, `{{TITULO}}` e `{{DATA}}`.

| Pasta | Modelo | Destino no projeto | Etapa |
|---|---|---|---|
| `briefing/` | `briefing.md` | `briefing/briefing.md` | 1 |
| `briefing/` | `research.md`, `strategy.md` | `estrategia/` | 2 |
| `briefing-criativo/` | `copy.md`, `creative-concept.md`, `art-direction.md` | `criacao/` | 3 |
| `briefing-criativo/` | `production-plan.md` | `production-plan.md` | 4 |
| `storyboard/` | `storyboard.md` | `criacao/storyboard-<peca>.md` (copiar por peça) | 5 |
| `checklist-qualidade/` | `qa-report.md`, `checklist.md` | `qualidade/` | 6 |
| `entrega/` | `relatorio-de-entrega.md` | `entrega/relatorio-de-entrega.md` | 7 |
| `estado-do-projeto/` | `estado.md` | `estado.md` | todas |
