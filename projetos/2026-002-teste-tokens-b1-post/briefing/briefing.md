# Briefing — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b1-post` · Criado em: 2026-12-14 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Crie um post estático para o feed do Instagram apresentando o Movix Track: o seu veículo na palma da mão — localização, histórico e rotas num só app."

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Reconhecimento de marca | CONFIRMADO (briefing B1) |
| Público | Proprietário de veículo (consumidor) | CONFIRMADO (briefing B1; `marca/perfil-da-marca.md`) |
| Produto / serviço | Movix Track | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | O seu veículo na palma da mão — localização, histórico e rotas num só app | CONFIRMADO (briefing B1) |
| Canal(is) | Instagram feed | CONFIRMADO |
| Formato(s) | Imagem única 4:5 (1080×1350) + legenda | CONFIRMADO |
| Prazo | Sem prazo informado — tratado como imediato (rodada de teste) | HIPÓTESE |
| Referências | Apple, Tesla, Linear como inspiração estética (não copiar); anti-referência: estética de "empresa de rastreamento" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Restrições (legais, marca, técnicas) | Não chamar a Movix de "rastreador"; não descrever funcionamento técnico; sem preço; não citar Movix Fleet como disponível; sem números/depoimentos inventados | CONFIRMADO |
| Orçamento de mídia / recursos | Não se aplica (orgânico) | HIPÓTESE |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Post estático "Movix Track — na palma da mão" + legenda | Instagram | PNG 1080×1350 | `instagram-feed-retrato` |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma pergunta feita: o briefing B1 já responde ao necessário (regra da rodada de teste) | — |

## 5. Premissas assumidas

- HIPÓTESE: modo expresso (peça simples, `marca/` com perfil e tom de voz) — sem `brand-researcher` nem `marketing-strategist`.
- HIPÓTESE: tela de app ilustrativa/abstrata (sem mock de interface real, que não foi fornecida); ~~sem logotipo em arquivo~~ — corrigido em 2026-12-14: há logo oficial em `marca/logotipos/movix-track/`; usar `logo-preto.png` conforme art-direction.
- HIPÓTESE: fonte Lufga sem arquivo/licença → usar fallback licenciado (ver `producao/recursos/LICENCAS.md`).

## 6. Critérios de sucesso

- Peça aprovada pelo `creative-qa` (≥ 85, sem falha crítica), dentro da spec `instagram-feed-retrato`.
- Mensagem "na palma da mão" legível em < 3 s; nenhuma ocorrência de "rastreador".
