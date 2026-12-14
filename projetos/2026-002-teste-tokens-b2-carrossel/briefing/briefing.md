# Briefing — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste B2 da rodada de **linha de base** da medição de economia de tokens (protocolo do PR samucaxd/MovixTrack#4, `documentacao/economia-de-tokens.md` seção 4). Nada aqui é publicado, agendado ou enviado.
>
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Criado em: 2026-12-14 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Monte um carrossel para o LinkedIn com 6 lâminas: '5 sinais de que você precisa de mais controle sobre o seu veículo', fechando com o Movix Track."

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Consideração / educação | CONFIRMADO (briefing B2) |
| Público | Proprietário de veículo com perfil profissional (LinkedIn) | CONFIRMADO (briefing B2) |
| Produto / serviço | Movix Track — o veículo "na palma da mão": localização, histórico, rotas, comandos, bloqueio/desbloqueio e gestão em um único lugar | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | 5 sinais cotidianos de que você precisa de mais controle sobre o seu veículo → o Movix Track coloca esse controle em um único lugar | CONFIRMADO (pedido) |
| Canal(is) | LinkedIn | CONFIRMADO |
| Formato(s) | Documento PDF 4:5 (1080×1350), 6 lâminas + legenda do post | CONFIRMADO |
| Prazo | Não informado; rodada de teste | HIPÓTESE: sem prazo externo |
| Referências | Apple, Tesla, Linear como direção estética (não copiar); anti-referência: estética de "empresa de rastreamento" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Restrições (legais, marca, técnicas) | Sinais = situações cotidianas, **sem estatísticas**; **não citar o Movix Fleet como disponível**; não apresentar a Movix como "rastreador"; sem promessas absolutas de segurança; não descrever funcionamento técnico não confirmado | CONFIRMADO |
| CTA | "Comente 'controle' para receber mais informações" | CONFIRMADO (briefing B2) |
| Orçamento de mídia / recursos | Não se aplica (orgânico, não publicado) | HIPÓTESE |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Carrossel "5 sinais" — 6 lâminas (PDF multipágina + PNGs) | LinkedIn | Documento 4:5, 1080×1350 | `linkedin-documento-retrato` |
| 2 | Legenda do post | LinkedIn | Texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma pergunta feita: o briefing de teste já responde ao necessário (instrução da rodada: "aprovado, siga"). | — |

## 5. Premissas assumidas

- HIPÓTESE: estrutura de 6 lâminas = capa + 5 sinais, com o fechamento no Movix Track e o CTA integrados à lâmina 6 (o 5º sinal e a virada para o produto). Alternativa a decidir pela criação: capa + 4 sinais + (5º sinal + fechamento). Decisão final do copywriter registrada em `copy.md`.
- HIPÓTESE: pesquisa enxuta, reutilizando `marca/` (peça simples, marca com perfil recente de 2026-12-08).
- HIPÓTESE: o logo do Movix Track em PNG (`marca/logotipos/movix-track/`) pode ser usado na lâmina final.
- HIPÓTESE: fontes — Lufga com licença PENDENTE; usar alternativa licenciada se a direção de arte decidir (registrar em `LICENCAS.md`).

## 6. Critérios de sucesso

- QA ≥ 85/100 sem falha crítica; PDF e PNGs válidos em `validar-midia.mjs` (`linkedin-documento-retrato`).
- Métrica de post (se publicado no futuro, fora deste teste): comentários com "controle" e salvamentos — RECOMENDAÇÃO (não aprovada).
