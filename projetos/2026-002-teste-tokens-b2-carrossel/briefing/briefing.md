# Briefing — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste da medição de economia de tokens (briefing B2 de `documentacao/testes-tokens/briefings-padrao.md`, rodada "depois").
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Criado em: 2026-12-14 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Monte um carrossel para o LinkedIn com 6 lâminas: '5 sinais de que você precisa de mais controle sobre o seu veículo', fechando com o Movix Track."

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Consideração / educação | CONFIRMADO (briefing B2) |
| Público | Proprietário de veículo com perfil profissional (LinkedIn) | CONFIRMADO (briefing B2) |
| Produto / serviço | Movix Track — veículo "na palma da mão": localização, histórico, rotas, comandos, bloqueio/desbloqueio e gestão em um único lugar | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | 5 situações cotidianas mostram falta de controle sobre o veículo; o Movix Track devolve esse controle em um único lugar | Tema: CONFIRMADO · redação: HIPÓTESE |
| Canal(is) | LinkedIn | CONFIRMADO |
| Formato(s) | Documento PDF 4:5 (1080×1350), 6 lâminas + legenda do post | CONFIRMADO |
| Prazo | Não informado; teste sem prazo | HIPÓTESE |
| Referências | Apple, Tesla, Linear (inspiração estética, não copiar); anti-referência: estética de "empresa de rastreamento" | CONFIRMADO (`marca/`) |
| Restrições (legais, marca, técnicas) | Sinais = situações cotidianas, **sem estatísticas**; **não citar Movix Fleet como disponível**; não apresentar a Movix como "rastreador"; sem promessas absolutas de segurança; sem funções técnicas não confirmadas | CONFIRMADO |
| CTA | "Comente 'controle' para receber mais informações" | CONFIRMADO (briefing B2) |
| Orçamento de mídia / recursos | Não se aplica (nada é publicado) | — |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Carrossel "5 sinais" — 6 lâminas (capa + sinais + fechamento Movix Track) | LinkedIn | PDF 4:5 1080×1350 (+ PNGs por lâmina) | `linkedin-documento-retrato` (PNGs: `linkedin-imagem-retrato`) |
| 2 | Legenda do post | LinkedIn | texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma: o briefing B2 já responde (regra da rodada de teste) | — |

## 5. Premissas assumidas

- HIPÓTESE: distribuição das 6 lâminas fica a cargo do copywriter (ex.: capa + 5 sinais com fechamento na última, ou capa + 4 + fechamento); deve caber "5 sinais" + fechamento Movix Track em 6 lâminas.
- HIPÓTESE: uso do logo Movix Track em PNG de `marca/logotipos/movix-track/` na lâmina final.
- HIPÓTESE: Lufga sem arquivo/licença → usar fonte licenciada substituta registrada em LICENCAS.md (decisão do art-director).
- Modo expresso (decisão do Creative Director): sem `brand-researcher`/`marketing-strategist`; reutiliza `marca/` e `projetos/2026-001-demo-agents-movix/estrategia/strategy.md`.

## 6. Critérios de sucesso

- QA ≥ 85/100 sem falha crítica; PDF validado em `linkedin-documento-retrato`.
- Nenhum dado inventado; restrições do briefing respeitadas.
