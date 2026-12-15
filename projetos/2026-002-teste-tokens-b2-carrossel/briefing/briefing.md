# Briefing — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — briefing padrão B2 de `documentacao/testes-tokens/briefings-padrao.md` (medição de tokens, rodada depois v2).

> Projeto: `2026-002-teste-tokens-b2-carrossel` · Criado em: 2026-12-15 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Monte um carrossel para o LinkedIn com 6 lâminas: '5 sinais de que você precisa de mais controle sobre o seu veículo', fechando com o Movix Track."

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Consideração / educação | CONFIRMADO (briefing) |
| Público | Proprietário de veículo com perfil profissional (LinkedIn) | CONFIRMADO (briefing) |
| Produto / serviço | Movix Track — veículo "na palma da mão": localização, histórico, rotas, comandos, bloqueio/desbloqueio e gestão em um único lugar | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | 5 sinais cotidianos de que você precisa de mais controle sobre o veículo; o Movix Track reúne esse controle em um único lugar | CONFIRMADO (pedido) |
| Canal(is) | LinkedIn | CONFIRMADO |
| Formato(s) | Documento PDF 4:5 (1080×1350), 6 lâminas + legenda do post | CONFIRMADO |
| Prazo | Sem prazo informado — fluxo contínuo nesta sessão | HIPÓTESE |
| Referências | Apple, Tesla, Linear (direção estética, não copiar) | CONFIRMADO (marca) |
| Restrições (legais, marca, técnicas) | Sinais = situações cotidianas, sem estatísticas; não citar Movix Fleet como disponível; não apresentar a Movix como "rastreador"; sem especificação técnica não confirmada | CONFIRMADO |
| Orçamento de mídia / recursos | Não se aplica (orgânico) | HIPÓTESE |
| CTA | "Comente 'controle' para receber mais informações" | CONFIRMADO |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Carrossel "5 sinais" (6 lâminas) | LinkedIn | PDF multipágina 1080×1350 (+ PNG por lâmina) | `linkedin-documento-retrato` |
| 2 | Legenda do post | LinkedIn | Texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma pergunta: briefing de teste já responde (instrução da rodada) | — |

## 5. Premissas assumidas

- HIPÓTESE: modo expresso (carrossel curto, `marca/` com perfil e tom de voz) — reutiliza `marca/` e a estratégia de `projetos/2026-001-demo-agents-movix/estrategia/strategy.md`.
- HIPÓTESE: PDF rasterizado a partir dos PNGs (padrão do fluxo carrossel).
- HIPÓTESE: sem logotipo "Movix" isolado; usa-se o logo Movix Track disponível em `marca/logotipos/movix-track/`.

## 6. Critérios de sucesso

- QA ≥ 85 sem falha crítica; PDF e PNGs válidos no `validar-midia.mjs`.
- (pós-publicação, não medido aqui) comentários "controle" e tempo de leitura do documento — HIPÓTESE de KPI.
