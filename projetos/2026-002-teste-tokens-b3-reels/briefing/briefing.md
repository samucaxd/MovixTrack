# Briefing — Teste tokens B3 — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste da medição de economia de tokens (linha de base, briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Criado em: 2026-12-14 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> "Produza um Reels animado de 15 segundos: 'Onde está o seu carro agora?' — mostrando que com o Movix Track a resposta está na palma da mão."
>
> Canal / formato: Instagram Reels, vídeo 9:16 (1080×1920), 15 s, motion graphics (sem filmagem, sem locução), trilha opcional só com licença verificada, + legenda e capa. Objetivo: alcance. Público: proprietário de veículo (consumidor). CTA: "Conheça o Movix Track". Restrições: composição centralizada e segura para a interface do Reels; não descrever funcionamento técnico.

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Alcance (visualizações, retenção até o fim, compartilhamentos) | CONFIRMADO (usuário) |
| Público | Proprietário de veículo (consumidor) | CONFIRMADO (usuário; segmento confirmado em `marca/perfil-da-marca.md`) |
| Produto / serviço | Movix Track — o veículo "na palma da mão" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Mensagem principal | "Onde está o seu carro agora?" → com o Movix Track, a resposta está na palma da mão | CONFIRMADO (usuário) |
| Canal(is) | Instagram (Reels) | CONFIRMADO |
| Formato(s) | Vídeo 9:16 1080×1920, 15 s, motion graphics, sem filmagem e sem locução; legenda; capa | CONFIRMADO |
| Prazo | Não informado — sem data | HIPÓTESE (sem urgência; teste) |
| Referências | Apple, Tesla, Linear como inspiração estética (não copiar); anti-referência: estética de "empresa de rastreamento" | CONFIRMADO (`marca/perfil-da-marca.md`) |
| Restrições (legais, marca, técnicas) | Composição centralizada e na zona segura do Reels; não descrever funcionamento técnico; não apresentar como "rastreador"; sem dados/números/depoimentos inventados; sem promessas absolutas de segurança; trilha só com licença verificada | CONFIRMADO |
| Orçamento de mídia / recursos | Sem mídia paga; produção interna (HyperFrames + GSAP) | HIPÓTESE |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Reels "Onde está o seu carro agora?" (15 s) | Instagram Reels | MP4 H.264/AAC 1080×1920 | `instagram-reels` |
| 2 | Capa do Reels | Instagram Reels | PNG 1080×1920 (miolo legível no recorte 4:5/1:1 do grid) | `instagram-stories` (mesmas dimensões 9:16 PNG) |
| 3 | Legenda (texto do post) | Instagram | texto | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| — | Nenhuma: o briefing do usuário já responde às perguntas (rodada de teste; instrução de não perguntar) | — |

## 5. Premissas assumidas

- HIPÓTESE: sem trilha licenciada disponível no repositório → vídeo pode sair com trilha silenciosa/sem música; se o motion-director usar áudio, só gerado localmente (ex.: síntese FFmpeg) e registrado em `LICENCAS.md`.
- HIPÓTESE: Lufga sem arquivo/licença verificados → usar Inter / JetBrains Mono (licença OFL) até confirmação.
- HIPÓTESE: interface de app mostrada deve ser genérica/estilizada (não é a tela real do produto, que não foi fornecida) e sem números ou endereços reais.
- HIPÓTESE: pesquisa enxuta, reaproveitando `marca/` (pesquisa recente de 2026-12-08).

## 6. Critérios de sucesso

- Gancho legível nos 2 primeiros segundos sem som; retenção até o CTA; vídeo passa em `validar-midia.mjs --formato instagram-reels`; QA ≥ 85 sem falha crítica.
- (Métricas reais de alcance: PENDENTE — não haverá publicação neste teste.)
