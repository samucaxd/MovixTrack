# Briefing — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste da medição de tokens (rodada DEPOIS, briefing B3).
> Projeto: `2026-002-teste-tokens-b3-reels` · Criado em: 2026-12-14 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Produza um Reels animado de 15 segundos: 'Onde está o seu carro agora?' — mostrando que com o Movix Track a resposta está na palma da mão."
>
> Canal / formato: Instagram Reels, vídeo 9:16 (1080×1920), 15 s, motion graphics (sem filmagem, sem locução), trilha opcional só com licença verificada, + legenda e capa. Objetivo: alcance. Público: proprietário de veículo (consumidor). CTA: "Conheça o Movix Track". Restrições: composição centralizada e segura para a interface do Reels; não descrever funcionamento técnico.

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Alcance (visualizações, compartilhamentos) | CONFIRMADO (briefing B3) |
| Público | Proprietário de veículo (consumidor) | CONFIRMADO (briefing B3; `marca/perfil-da-marca.md`) |
| Produto / serviço | Movix Track — veículo "na palma da mão" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | "Onde está o seu carro agora?" → com o Movix Track a resposta está na palma da mão | CONFIRMADO (briefing B3) |
| Canal(is) | Instagram Reels | CONFIRMADO |
| Formato(s) | Vídeo 9:16 1080×1920, 15 s, motion graphics, sem filmagem e sem locução; legenda; capa | CONFIRMADO |
| Prazo | Não informado | PENDENTE (não bloqueia) |
| Referências | Apple, Tesla, Linear como inspiração estética (não copiar) | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Restrições (legais, marca, técnicas) | Composição centralizada e segura para a UI do Reels; não descrever funcionamento técnico; não apresentar como "rastreador"; sem promessas absolutas de segurança; sem números/provas inventados | CONFIRMADO |
| Orçamento de mídia / recursos | Trilha opcional só com licença verificada | CONFIRMADO |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Reels animado 15 s | Instagram | MP4 H.264 1080×1920 | `instagram-reels` |
| 2 | Capa do Reels | Instagram | PNG/JPG 1080×1920 | `instagram-reels` (capa, mesma dimensão) |
| 3 | Legenda | Instagram | Texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma: o briefing B3 já responde às perguntas; instrução de seguir sem aprovações intermediárias | — |

## 5. Premissas assumidas

- HIPÓTESE: vídeo sem trilha sonora (silencioso) — nenhuma trilha com licença verificada disponível; o Reels deve funcionar sem som.
- HIPÓTESE: logotipo Movix Track a partir dos PNG em `marca/logotipos/movix-track/`.
- HIPÓTESE: Lufga sem arquivo/licença → títulos em Inter (licença OFL) até a Lufga ser confirmada.
- HIPÓTESE: interface de app representada de forma genérica/abstrata (sem prometer telas reais do produto).
- HIPÓTESE: prazo livre (teste).

## 6. Critérios de sucesso

- QA ≥ 85/100 sem falha crítica; arquivo aprovado em `node ferramentas/validar-midia.mjs --formato instagram-reels`.
- Hook legível no primeiro 1 s sem som; CTA "Conheça o Movix Track" visível no fim.
