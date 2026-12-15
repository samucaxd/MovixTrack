# Briefing — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste da medição de economia de tokens (rodada DEPOIS v2, briefing B3).
> Projeto: `2026-002-teste-tokens-b3-reels` · Criado em: 2026-12-15 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Produza um Reels animado de 15 segundos: 'Onde está o seu carro agora?' — mostrando que com o Movix Track a resposta está na palma da mão."
> Canal / formato: Instagram Reels, vídeo 9:16 (1080×1920), 15 s, motion graphics (sem filmagem, sem locução), trilha opcional só com licença verificada, + legenda e capa.
> Objetivo: alcance. Público: proprietário de veículo (consumidor). CTA: "Conheça o Movix Track".
> Restrições: composição centralizada e segura para a interface do Reels; não descrever funcionamento técnico.

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Alcance (descoberta no Reels) | CONFIRMADO (briefing) |
| Público | Proprietário de veículo (consumidor) | CONFIRMADO (briefing; `marca/perfil-da-marca.md`) |
| Produto / serviço | Movix Track — veículo "na palma da mão" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | "Onde está o seu carro agora?" → com o Movix Track a resposta está na palma da mão | CONFIRMADO (briefing) |
| Canal(is) | Instagram Reels | CONFIRMADO |
| Formato(s) | Vídeo 9:16 1080×1920, 15 s, motion graphics sem filmagem e sem locução; capa; legenda | CONFIRMADO |
| Prazo | Não informado — tratar como entrega nesta sessão | HIPÓTESE |
| Referências | Apple, Tesla, Linear (inspiração estética, não copiar) | CONFIRMADO (marca) |
| Restrições (legais, marca, técnicas) | Composição centralizada e na zona segura do Reels; não descrever funcionamento técnico; não chamar de "rastreador"; sem promessas absolutas de segurança; trilha só com licença verificada | CONFIRMADO |
| Orçamento de mídia / recursos | Nenhum; sem mídia paga | HIPÓTESE |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Reels animado 15 s | Instagram | MP4 H.264 1080×1920 | `instagram-reels` |
| 2 | Capa do Reels | Instagram | PNG 1080×1920 (recorte central 1:1/3:4 legível) | `instagram-reels` (capa) |
| 3 | Legenda | Instagram | texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma: o briefing do teste já responde ao necessário ("aprovado, siga") | — |

## 5. Premissas assumidas

- HIPÓTESE: trilha sonora — usar só se houver áudio com licença verificada; na falta, entregar sem trilha (ou silêncio) e registrar.
- HIPÓTESE: tipografia Lufga com arquivo/licença PENDENTE → usar substituta com licença aberta definida pelo art-director.
- HIPÓTESE: interface de app mostrada é ilustrativa/estilizada (não é captura do app real, que não foi fornecido) e não exibe dados técnicos.
- HIPÓTESE: logo Movix Track PNG de `marca/logotipos/movix-track/` pode ser usado (fornecido pelo usuário).

## 6. Critérios de sucesso

- Gancho legível nos primeiros 1–2 s, sem som.
- Peça passa no QA (≥ 85, sem falha crítica) e no `validar-midia.mjs --formato instagram-reels`.
- Métrica de alcance (pós-publicação, fora do escopo): alcance, reproduções, compartilhamentos — PENDENTE de publicação autorizada.
