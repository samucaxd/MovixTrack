# Estado do projeto — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]**

> ID: `2026-002-teste-tokens-b3-reels` · Criado em: 2026-12-14
> Leia este arquivo primeiro ao retomar o projeto.

## Situação atual

| Campo | Valor |
|---|---|
| Etapa atual | 7 — Entrega |
| Status | aguardando usuário |
| Próxima ação | Aprovação humana da entrega (nada publicado) |
| Bloqueios | — |

## Etapas

| # | Etapa | Status | Arquivos |
|---|---|---|---|
| 1 | Briefing | concluída | `briefing/briefing.md` |
| 2 | Pesquisa e estratégia | concluída | `estrategia/research.md`, `estrategia/strategy.md` |
| 3 | Desenvolvimento criativo | concluída | `criacao/copy.md`, `criacao/creative-concept.md`, `criacao/art-direction.md` |
| 4 | Plano de produção | concluída | `production-plan.md` |
| 5 | Produção | concluída | `producao/` |
| 6 | QA | concluída | `qualidade/qa-report.md` |
| 7 | Entrega | aguardando usuário | `entrega/relatorio-de-entrega.md` |

## Agentes acionados

| Data | Agente | Tarefa | Resultado |
|---|---|---|---|
| 2026-12-14 | brand-researcher | Pesquisa enxuta | `estrategia/research.md` |
| 2026-12-14 | marketing-strategist | Estratégia do Reels | `estrategia/strategy.md` |
| 2026-12-14 | copywriter | Roteiro 6 cenas, capa, legenda | `criacao/copy.md` |
| 2026-12-14 | art-director | Conceito "Concha de luz", direção, tokens, brief | `criacao/*.md`, `tokens.css`, fontes Inter + LICENCAS |
| 2026-12-14 | motion-director | Storyboard, HyperFrames, render, capa | v01 MP4 + capa; validador OK |
| 2026-12-14 | creative-qa | QA ciclo 1 | 89, REPROVADO (FC-4) |
| 2026-12-14 | art-director | Correção 1a/2: hook 88 px, ponto da capa no interruptor | tokens/brief/art-direction atualizados; v01 em `_versoes/` |
| 2026-12-14 | motion-director | Correção 1b/3/4: render v02 | v02 MP4 + capa; C3 a 78 px; validador OK |
| 2026-12-14 | creative-qa | QA ciclo 2 (incremental) | 96, APROVADO |

## Skills utilizadas

| Skill | Etapa | Por quem |
|---|---|---|
| orquestracao-criativa | todas | creative-director |
| motion-design, hyperframes, hyperframes-cli | 5 | motion-director |
| controle-de-qualidade | 6 | creative-qa |

## Arquivos produzidos

| Arquivo | Etapa | Versão |
|---|---|---|
| `entrega/finais/reels-palma-da-mao/reels-palma-da-mao-v02.mp4` | 7 | v02 |
| `entrega/finais/reels-palma-da-mao/capa-reels-v02.png` | 7 | v02 |
| `entrega/legendas/legenda-reels.txt` | 7 | v01 |
| `entrega/relatorio-de-entrega.md` | 7 | — |

## QA

| Ciclo | Data | Nota | Falhas críticas | Decisão |
|---|---|---|---|---|
| 1 | 2026-12-14 | 89 | FC-4: hook vaza 5 px além de x 888 (vídeo e capa) | REPROVADO → correção: art-director (1a, 2), motion-director (1b, 3, 4), CD (5, 6) |
| 2 | 2026-12-14 | 96 | nenhuma | APROVADO |

## Pendências

| Pendência | Responsável | Status |
|---|---|---|
| Regra de uso das taglines | usuário | PENDENTE |
| @/link oficial para legenda | usuário | PENDENTE |
| Licença Lufga; neutras #061440/#C9D6F5 (RECOMENDAÇÃO) | usuário | PENDENTE |
| Trilha licenciada (vídeo sai sem som) | usuário | PENDENTE |
| B1: 78 px da C3 → token ou exceção | art-director | PENDENTE (baixa) |

## Histórico de decisões e alterações

| Data | Decisão / alteração | Motivo |
|---|---|---|
| 2026-12-14 | Projeto criado | — |
| 2026-12-14 | Pipeline completo (sem modo expresso) | Peça é vídeo/motion; modo expresso só vale para post estático, carrossel curto ou ajuste |
| 2026-12-14 | Pesquisa enxuta reutilizando `marca/` | Marca com perfil e tom de voz recentes; peça única |
| 2026-12-14 | Sem perguntas ao usuário; lacunas como HIPÓTESE (ver briefing §5) | Instrução da rodada de teste |
| 2026-12-14 | Fecho com tagline "Seu veículo, seu controle. Nossa tecnologia." (HIPÓTESE) | Recomendação do strategist: "Sempre" soa absoluto |
| 2026-12-14 | Cena 4 = "A calma de quem sabe."; sem CTA de compartilhamento | CD: CTA único; reserva fica em copy.md |
| 2026-12-14 | Capa validada com ID `tiktok-capa` ("Capa de vídeo vertical (TikTok/Reels)") | `instagram-reels` só aceita mp4 |
| 2026-12-14 | Entrega das v02 aprovadas (QA 96, 2 ciclos); aguardando aprovação humana | Etapa 7 |
| 2026-12-14 | Legenda copiada para `entrega/legendas/legenda-reels.txt` (QA item 5) | Etapa de entrega |
| 2026-12-14 | Inter no lugar da Lufga; ignore impeccable `overused-font=Inter` | Inter é tipografia CONFIRMADA da marca |
