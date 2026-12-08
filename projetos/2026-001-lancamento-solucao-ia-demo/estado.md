# Estado do projeto — Lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> ID: `2026-001-lancamento-solucao-ia-demo` · Criado em: 2026-12-08
> **[DADOS DE DEMONSTRAÇÃO]** — teste ponta a ponta (Fase 9). Nada pode ser publicado.
> Leia este arquivo primeiro ao retomar o projeto.

## Situação atual

| Campo | Valor |
|---|---|
| Etapa atual | 7 — Entrega |
| Status | aguardando aprovação humana |
| Próxima ação | Aprovação humana do pacote (nada publicado) |
| Bloqueios | — |

## Etapas

| # | Etapa | Status | Arquivos |
|---|---|---|---|
| 1 | Briefing | concluída | `briefing/briefing.md` |
| 2 | Pesquisa e estratégia | concluída | `estrategia/research.md`, `estrategia/strategy.md` |
| 3 | Desenvolvimento criativo | concluída | `criacao/copy.md`, `criacao/roteiro-motion.md`, `criacao/creative-concept.md`, `criacao/art-direction.md`, `criacao/tokens.css` |
| 4 | Plano de produção | concluída | `production-plan.md` |
| 5 | Produção | concluída | `producao/`, `entrega/finais/` |
| 6 | QA | concluída | `qualidade/qa-report.md` |
| 7 | Entrega | concluída — aguardando aprovação | `entrega/relatorio-de-entrega.md` |

## Agentes acionados

| Data | Agente | Tarefa | Resultado |
|---|---|---|---|
| 2026-12-08 | brand-researcher | Pesquisa de contexto de mercado e concorrentes (dados públicos) | `research.md` — fontes primárias, números omitidos, páginas de concorrentes bloqueadas pela rede (achados via trechos de busca) |
| 2026-12-08 | marketing-strategist | Estratégia, matriz de peças, KPIs | `strategy.md` — ideia central definida; metas PENDENTE |
| 2026-12-08 | copywriter | Copy das 3 peças + roteiro do motion | `copy.md`, `roteiro-motion.md` — voz provisória (não aprovada); sem números/claims |
| 2026-12-08 | art-director | Conceito, direção de arte, tokens | Território "Fila em ordem"; contraste calculado; Blender descartado |
| 2026-12-08 | graphic-designer (agente nativo) | Post Instagram + carrossel LinkedIn | `entrega/finais/post-instagram/`, `entrega/finais/carrossel-linkedin/` — validados (0 erros); texto de interface ilustrativo criado pelo designer (revisar); PDF rasterizado |
| 2026-12-08 | motion-director (agente nativo) | Storyboard + motion vertical 15 s | `entrega/finais/motion-vertical/` — 15,7 s, 1080×1920, aprovado em instagram-reels/tiktok-video/linkedin-video-vertical; capa aprovada; check 0 erros; render determinístico |
| 2026-12-08 | creative-qa (agente nativo) | QA ciclo 1 | 91/100, APROVADO, 15 apontamentos (4 MÉDIA) |
| 2026-12-08 | motion-director | Correções #1, #4, #7 → v02 | 16,2 s, validado nos 3 formatos |
| 2026-12-08 | copywriter | Legendas de entrega (#2, #3) | 7 arquivos em `entrega/legendas/`; adaptações LinkedIn/TikTok como RECOMENDAÇÃO |
| 2026-12-08 | creative-qa | QA ciclo 2 | 94/100, APROVADO |

## Skills utilizadas

| Skill | Etapa | Por quem |
|---|---|---|
| orquestracao-criativa | todas | Creative Director |
| sistema-de-marca, competitor-analysis, audience-research, content-research-and-sourcing | 2 | brand-researcher |
| estrategia-de-conteudo, social-strategy, goals-and-kpis, campaign-and-launch-planning | 2 | marketing-strategist |
| redacao-publicitaria (+ hook-writer, caption-writer, linkedin-post-writer, carousel-writer, reels-script) | 3 | copywriter |
| direcao-de-arte, impeccable (craft-floor), hyperframes (motion.md) | 3 | art-director |

## Arquivos produzidos

| Arquivo | Etapa | Versão |
|---|---|---|
| `briefing/briefing.md` | 1 | v1 |
| `estrategia/research.md` | 2 | v1 |
| `estrategia/strategy.md` | 2 | v1 |
| `criacao/copy.md`, `criacao/roteiro-motion.md` | 3 | v1 |
| `criacao/creative-concept.md`, `criacao/art-direction.md`, `criacao/tokens.css` | 3 | v1 |
| `production-plan.md`, `producao/recursos/LICENCAS.md`, `producao/recursos/fontes/` | 4 | v1 |
| `entrega/finais/post-instagram/`, `entrega/finais/carrossel-linkedin/` | 5 | v01 |
| `criacao/storyboard-motion-vertical.md`, `entrega/finais/motion-vertical/` | 5 | v02 (v01 preservada) |
| `qualidade/qa-report.md` | 6 | ciclos 1 e 2 |
| `entrega/legendas/`, `entrega/relatorio-de-entrega.md` | 7 | v01 |

## QA

| Ciclo | Data | Nota | Falhas críticas | Decisão |
|---|---|---|---|---|
| 2 | 2026-12-08 | 94/100 (post 94 · carrossel 93 · motion v02 93) | nenhuma | APROVADO — último ciclo automático; pendências BAIXA no relatório de entrega |
| 1 | 2026-12-08 | 91/100 (post 94 · carrossel 93 · motion 89) | nenhuma | APROVADO — ciclo 2 aberto para correções baratas (#1, #2, #3, #4, #7, #8, #14) |

## Pendências

| Pendência | Responsável | Status |
|---|---|---|
| Diferencial real do produto frente à categoria | usuário (empresa real) | PENDENTE — no demo, assumido "urgência + humano decide" |
| Prazo / data de lançamento | usuário | PENDENTE |
| Vocabulário real de líderes de CX no Brasil | brand-researcher (com acesso a fontes) | HIPÓTESE |
| Conferir links Gartner antes de qualquer citação | humano | PENDENTE (Gartner não é citada nas peças) |
| Logo oficial | usuário | PENDENTE — "DemoTech" em texto |

## Histórico de decisões e alterações

| Data | Decisão / alteração | Motivo |
|---|---|---|
| 2026-12-08 | Projeto criado | Teste ponta a ponta |
| 2026-12-08 | 3 perguntas de briefing respondidas com dados de demonstração | Usuário autorizou dados fictícios no teste |
| 2026-12-08 | Mercado-alvo Brasil (HIPÓTESE); "humano decide" validado como mensagem; concorrentes não citados nas peças | Lacunas apontadas pela pesquisa |
| 2026-12-08 | Mensagem do briefing promovida a mensagem-chave da campanha | Validada pela estratégia |
| 2026-12-08 | Motion sem áudio; sem Blender nesta campanha | Sem trilha licenciada; peça resolvida em 2D/2.5D |
| 2026-12-08 | Agentes do estúdio passaram a ser tipos nativos do Claude Code; produção acionada por nome | Validação da descoberta das subpastas de `.claude/agents/` |
| 2026-12-08 | "Pulso IA" do sobretítulo → rodapé; aviso visível de demonstração em todas as peças | Regra de craft (Impeccable) e regra do estúdio |
| 2026-12-08 | `tokens.css`: `@font-face` trocado de caminhos do sistema para `../producao/recursos/fontes/` (ajuste técnico do Creative Director) | Portabilidade do render |
| 2026-12-08 | JetBrains Mono registrada como Apache-2.0 (licença do pacote instalado) | Verificação de licença |
| 2026-12-08 | Fontes redeclaradas com nomes próprios no `estilos.css` das peças, sem `local()`, para garantir os arquivos do projeto no render | `tokens.css` usa `local()` primeiro e as famílias estão instaladas no sistema |
| 2026-12-08 | Aviso `overused-font` (Inter) do hook Impeccable suprimido localmente | Escolha do art-director; única família com licença verificada disponível offline |
| 2026-12-08 | Motion alongado para 15,7 s (cenas 2 e 3) | Tempo de leitura com a fila em movimento |
| 2026-12-08 | Motion v02 (16,2 s): rascunho igual ao do carrossel, CTA ≥ 3 s, aviso legível na inundação; v01 preservada (render e fonte em `_versoes/`) | QA ciclo 1, itens #1, #4, #7 |
| 2026-12-08 | Legendas de entrega criadas; SRT separado em v01 (preservado) e v02 | QA #2, #3 |
| 2026-12-08 | Textos de licença das fontes versionados junto aos arquivos | QA #8 (OFL e Apache exigem o texto) |
| 2026-12-08 | QA ciclo 2: 94/100, APROVADO; texto integral da Apache-2.0 incluído junto às fontes; plano aponta a v02 | QA N1, N2 |
| 2026-12-08 | Pacote entregue para aprovação humana; nenhuma publicação | Regra 1 do estúdio |
