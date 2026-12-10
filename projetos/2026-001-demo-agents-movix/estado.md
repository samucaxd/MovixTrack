# Estado do projeto — Demo — Como funcionam os agentes do estúdio Movix

> ID: `2026-001-demo-agents-movix` · Criado em: 2026-12-08
> Leia este arquivo primeiro ao retomar o projeto.

## Situação atual

| Campo | Valor |
|---|---|
| Etapa atual | 3 — Revisão de design (rodada v04 / vertical v02) |
| Status | em andamento — vertical reprovado pelo usuário |
| Próxima ação | Crítica Impeccable (A design ∥ motion review; B detector) → redesenho do vertical (art-director) → produção → revisão Impeccable + creative-qa |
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
| 7 | Entrega | concluída — aguardando aprovação | `entrega/relatorio-de-entrega.md` |

## Agentes acionados

| Data | Agente | Tarefa | Resultado |
|---|---|---|---|
| 2026-12-08 | brand-researcher | Marca Movix em `marca/` + pesquisa enxuta | Perfil PARCIAL (dados do usuário CONFIRMADO), tom de voz PROVISÓRIO, brandbook 02 com cores/tipografia/ícones; `research.md` com fatos citados do repositório, tradução para leigos e lista do que não afirmar |
| 2026-12-08 | marketing-strategist | Estratégia | `strategy.md` — metáfora: agência com um diretor como único contato; 4 camadas + 4 fases; carrossel = consulta, motion = visão geral; CTA sem venda; metas PENDENTE |
| 2026-12-08 | copywriter | Copy do carrossel + roteiro do motion | `copy.md` (8 lâminas, legendas) e `roteiro-motion.md` (6 cenas, ~46 s, 91 palavras); voz provisória |
| 2026-12-08 | art-director | Conceito, direção de arte, tokens, fontes | Conceito "O circuito: começa em você, termina em você"; fundo azul-noite #061335, teal reservado à pessoa; contraste calculado; Iconsax PENDENTE → glifos próprios; fontes copiadas sem `local()` |
| 2026-12-08 | graphic-designer | Glifos + carrossel LinkedIn (8 lâminas) | 13 glifos em `producao/recursos/glifos/`; `entrega/finais/carrossel-linkedin/carrossel-linkedin-v01.pdf` + 8 PNGs, validados (0 erros); desvios de legibilidade registrados |
| 2026-12-08 | motion-director | Storyboard + motion horizontal 16:9 | `entrega/finais/motion-horizontal/motion-horizontal-v01.mp4` (46,0 s, 13,9 MB) + capa; check 0 erros; validado em video-horizontal-1080p; fontes conferidas via CDP |
| 2026-12-08 | creative-qa | QA ciclo 1 | 88/100 (carrossel 91 · motion 86), APROVADO; 12 apontamentos (5 MÉDIA) |
| 2026-12-08 | copywriter | Ajustes de texto ciclo 2 (#2, #4, #8) | copy e roteiro v02 |
| 2026-12-08 | graphic-designer | Carrossel v02 (#1, #7, #8) | Lâmina 5 simplificada na ordem do ciclo; lâmina 4 com traço simples e texto v02; validado; v01 em `v01/` |
| 2026-12-08 | motion-director | Motion v02 (#2–#6) | 47,2 s; frases novas; "E decide" 3,2 s; rótulos maiores; versão sem CTA; capa v02; check 0 erros; validado |
| 2026-12-08 | creative-qa | QA ciclo 2 | 92/100 (carrossel 93 · motion 92), APROVADO; 6 apontamentos BAIXA |
| 2026-12-08 | copywriter | Copy v03 + roteiro vertical v01 | Lâmina 8 sem CTA; balão da L6: pedido realista sobre o Movix Track (24 palavras, só funções confirmadas); balão curto no horizontal (10 palavras, tempos novos); `roteiro-motion-vertical.md` (45 s, 14 telas, 104 palavras) |
| 2026-12-08 | art-director | Direção de arte v03 + storyboard vertical | L5 redesenhada como fluxograma (laço "até 2 rodadas", saídas rotuladas, glifo novo `corrige`); L6 balão 768 px com selo dentro; L8 recomposta; adendo de escala do horizontal (anel r280, blocos 104 px, rótulos 52 px, frases 80 px); `storyboard-motion-vertical.md` |
| 2026-12-08 | graphic-designer | Carrossel v03 | Glifo `corrige.svg`; L5 fluxograma, L6 balão realista com selo dentro, L8 sem CTA; PDF v03 + 8 PNGs validados (0 erros); PNGs v02 movidos para `v02/`; v01/v02 intactos (sha256) |
| 2026-12-09 | motion-director | Motion horizontal v03 | Nova escala/grade (anel maior, blocos 104 px, rótulos 52 px, frases 76–80 px), balão realista curto (4,1 s), 47,2 s; com CTA, sem CTA e capa v03 validados; check 0 erros; 14 desvios de posição registrados no relatório do agente (folgas e legibilidade) |
| 2026-12-09 | motion-director | Motion vertical v01 (com passada de escala) | 45,0 s, 1080×1920; LinkedIn com CTA + versão sem CTA (Reels/TikTok/Facebook) + capa; objetos ampliados (diretor 220 px, equipe em grade 2×2 com rótulos 52 px, botões 52 px); validado em linkedin-video-vertical, instagram-reels, tiktok-video, tiktok-capa; check 0 erros |
| 2026-12-09 | creative-qa | QA rodada v03 — ciclo 1 | 93/100 (carrossel 93 · horizontal 93 · vertical 94), APROVADO; 14 apontamentos (1 MÉDIA de documentação, 13 BAIXA) |

## Skills utilizadas

| Skill | Etapa | Por quem |
|---|---|---|

## Arquivos produzidos

| Arquivo | Etapa | Versão |
|---|---|---|

## QA

| Ciclo | Data | Nota | Falhas críticas | Decisão |
|---|---|---|---|---|
| v03-1 | 2026-12-09 | 93/100 (carrossel 93 · horizontal 93 · vertical 94) | nenhuma | APROVADO — ajustes BAIXA ficam opcionais, a pedido do usuário |
| 2 | 2026-12-08 | 92/100 (carrossel 93 · motion 92) | nenhuma | APROVADO — último ciclo automático |
| 1 | 2026-12-08 | 88/100 (carrossel 91 · motion 86) | nenhuma | APROVADO — ciclo 2 aberto para clareza (#1–#4) e itens baratos (#6, #7, #8, #11, #12) |

## Pendências

| Pendência | Responsável | Status |
|---|---|---|
| Logos em SVG / logo "Movix" sem "Track" | Usuário | PENDENTE — PNGs da Movix Track recebidos |
| Arquivos e licença da fonte Lufga | Usuário | PENDENTE — substituta: Inter Display |
| Licença do Iconsax (fontes contraditórias; site inacessível) e aceite de versionar SVGs | Usuário | PENDENTE — glifos próprios no lugar; mapa de troca pronto em `art-direction.md` §5 |
| Prazo | Usuário | PENDENTE |

## Histórico de decisões e alterações

| Data | Decisão / alteração | Motivo |
|---|---|---|
| 2026-12-08 | Projeto criado | — |
| 2026-12-08 | Projeto anterior `2026-001-lancamento-solucao-ia-demo` excluído a pedido do usuário (recuperável no commit `7315d69`) | Pedido do usuário |
| 2026-12-08 | Formatos: carrossel PDF LinkedIn 4:5 + motion horizontal 16:9 ~45 s | Resposta do usuário (rodada 1) |
| 2026-12-08 | Dados da marca Movix recebidos do usuário (CONFIRMADO) | Rodada 1 |
| 2026-12-08 | Pesquisa enxuta: o assunto é o próprio repositório; fatos vêm de `CLAUDE.md`, `documentacao/agentes.md` e `orquestracao-criativa` | Regra da etapa 2 |
| 2026-12-08 | Nome nas peças: "estúdio criativo da Movix" | Decisão do Creative Director — RECOMENDAÇÃO (não aprovada), revisável pelo usuário |
| 2026-12-08 | Não citar o fornecedor da tecnologia nas peças | Público não técnico; evita marca de terceiros — revisável |
| 2026-12-08 | Não usar as taglines da Movix (falam de veículo, não do estúdio); assinar só "Movix" | Coerência de mensagem |
| 2026-12-08 | Exemplo de pedido nas peças é ilustrativo e identificado como tal | Regra de não inventar |
| 2026-12-08 | Inter Display vem do pacote `fonts-inter` 4.0 do sistema (OFL), copiada para o projeto | Substituta da Lufga, sem arquivo/licença |
| 2026-12-08 | Skill `orquestracao-criativa`: etapa 2 corrigida para "em sequência" | Contradição apontada pelo brand-researcher |
| 2026-12-08 | Logos da Movix Track recebidos (4 PNGs) e versionados em `marca/logotipos/movix-track/`; peças usam o logo oficial | Envio do usuário |
| 2026-12-08 | Quem publica: página da Movix no LinkedIn (HIPÓTESE); peças tratadas como bastidor, sem oferta de serviço | Dúvidas da estratégia — decisão revisável do Creative Director |
| 2026-12-08 | Exemplo de pedido: tema neutro, fora do Movix Track, marcado como ilustrativo | Recomendação da estratégia |
| 2026-12-08 | Deixar claro que o Diretor Criativo também é um agente de IA; a única pessoa é quem pede e aprova | Risco apontado pela estratégia |
| 2026-12-08 | Assinatura com o logo oficial da Movix Track (único disponível); trocar quando houver logo "Movix" isolado | Dúvida do copywriter |
| 2026-12-08 | Mantidos: "você" nas lâminas, regra "nota mínima 85 em 100", fases Entender · Planejar · Criar · Revisar, motion de ~46 s, 2 hashtags; sem SRT (vídeo sem fala) | Dúvidas do copywriter — decisões revisáveis do Creative Director |
| 2026-12-08 | Conceito "O circuito" aprovado para produção; nomes de etapas e de papéis seguem a copy | Harmonização copy × arte (Creative Director) |
| 2026-12-08 | Plano de produção: glifos criados pelo graphic-designer e reutilizados pelo motion; finais versionados como v01 | `production-plan.md` |
| 2026-12-08 | Desvios do carrossel aceitos (capa 96 px, lâmina 3 em 2 colunas, lâmina 4 sem rótulo "ETAPA n", lâmina 5 sem tracejado de impasse, lâmina 8 sem raios); `--traco-glifo` do tokens.css (3 px) diverge da §5 (3,5 px usado) — alinhar em revisão | Retorno do graphic-designer |
| 2026-12-08 | Desvios do motion aceitos: anel à direita e frases à esquerda (área de título), blocos de 72 px, sem rótulo "Diretor Criativo" (roteiro não prevê); renderizada a versão LinkedIn (com CTA para o carrossel) | Retorno do motion-director |
| 2026-12-08 | Ciclo 2: legendas exportadas da copy (#11); formato `capa-video-horizontal` criado no validador (#12) | QA ciclo 1 |
| 2026-12-08 | Agentes interrompidos pelo limite de uso da conta e retomados após o reinício, sem perda de trabalho | Limite de uso |
| 2026-12-08 | Motion v02 com 47,2 s (+1,2 s para a decisão ser lida) e versão sem CTA para YouTube/site/apresentações | QA #3 e #6 |
| 2026-12-08 | Pacote entregue para aprovação humana (`entrega/relatorio-de-entrega.md`); nenhuma publicação | Regra 1 do estúdio |
| 2026-12-08 | **Rodada v03 aberta pelo usuário.** Carrossel: (a) tirar a frase de comentário da lâmina 8; (b) redesenhar o diagrama da lâmina 5 ("meio confuso"); (c) exemplo da lâmina 6 com um pedido mais realista. Motion horizontal: melhorar espaçamento e visibilidade. Novo: motion vertical, didático e intuitivo, aproveitando a tela sem apertar conteúdo. v02 preservada | Pedido do usuário |
| 2026-12-08 | Decisões do CD para a v03: o mesmo exemplo de pedido (realista) nas três peças, encurtado no motion se precisar; exemplo pode citar funções da Movix Track que o usuário confirmou (localização, histórico, rotas, comandos, bloqueio/desbloqueio), sem números nem promessas, e segue com o selo "Exemplo ilustrativo"; legenda do post do carrossel mantém a pergunta para comentários (o pedido foi só sobre a lâmina) — revisável | Coerência entre peças; regra 2 |
| 2026-12-08 | Motion vertical: 1080×1920, ~45 s, sem áudio (trilha licenciada PENDENTE), mesma narrativa recomposta para 9:16 (não é o horizontal reduzido); validar em `linkedin-video-vertical` e `instagram-reels` (zona segura) — compatível com Reels/TikTok | Canal principal do projeto é o LinkedIn; formatos verticais do validador |
| 2026-12-08 | Aprovados pelo CD para produção: rótulos da L5 do art-director (11 rótulos, sem número novo além de "85" e "2 rodadas"); balão realista "Quero um carrossel no Instagram apresentando o Movix Track…"; pergunta de abertura do vertical já no quadro 0 (miniatura); ajuste fino: "Confere de novo" colado ao arco de volta na L5 | Revisão dos protótipos |
| 2026-12-08 | Dois motion-director em paralelo (horizontal e vertical), em pastas separadas | Prazo; sem dependência entre as duas peças |
| 2026-12-09 | Os dois motion-director foram interrompidos pelo limite de uso da conta (horizontal antes de editar a composição; vertical no render) e retomados com o contexto após o reinício | Limite de uso |
| 2026-12-09 | Motion vertical v01 renderizado e validado (45,0 s; LinkedIn com CTA, versão sem CTA, capa; check 0 erros). Revisão do CD antes do QA: objetos usavam ~metade da zona segura → passada de escala pedida ao motion-director (sem mudar texto nem tempos); renders v01 serão substituídos (ainda não entregues nem avaliados) | Pedido do usuário: valorizar os espaços da tela |
| 2026-12-09 | Rodada v03 entregue para aprovação (`entrega/relatorio-de-entrega.md` atualizado). Apontamentos BAIXA do QA não aplicados automaticamente: os visuais pediriam o último ciclo automático; ficam como opção para o usuário | Nota acima do mínimo, sem falha crítica |
| 2026-12-09 | **Usuário reprovou o motion vertical v01:** "ficou mt ruim, está desalinhado com a tela, não tá intuitivo e algumas telas como a que mostra a revisão da peça tá ruim"; pediu usar a Impeccable e os agentes para revisar e validar tudo, com rigor de design e componentes | Pedido do usuário |
| 2026-12-09 | CD: vertical será redesenhado como v02 (v01 preservado); crítica Impeccable em todas as peças (vertical em profundidade, carrossel v03 e horizontal v03 em revisão rigorosa); diagnóstico preliminar do CD: eixo da composição em x≈470 (centro da zona segura assimétrica x 120–888), não no centro da tela 540 | Pedido do usuário |
| 2026-12-09 | Usuário: "a parte que mostra o diretor distribuindo as tasks pode ser melhor, parecido com a página do carrossel só que a versão motion" → no vertical v02 a cena da equipe passa a ser a versão animada da lâmina 3 (diretor no topo, 4 grupos com os 8 especialistas nomeados e função curta, tarefas distribuídas a partir do pedido); texto reaproveitado da copy aprovada da L3; duração pode crescer (~50–55 s) | Pedido do usuário |
| 2026-12-09 | Crítica Impeccable consolidada em `qualidade/critica-impeccable-2026-12-09.md` (vertical 9/20 → refazer; carrossel 15/20 e horizontal 12/20 → corrigir). copywriter (roteiro vertical v02, copy v04) e art-director (sistema de componentes, storyboard vertical v02, comps) acionados; interrompidos pelo limite de uso e retomados após o reinício | Crítica + limite de uso |
| 2026-12-09 | copywriter: roteiro vertical v02 (12 telas; equipe = versão motion da L3 com 8 especialistas nomeados), copy v04 (L5 com 4 rótulos + nota; cortes do C1), roteiro horizontal v04. Pela regra nova de leitura o vertical deu 88,7 s → CD fixa teto ≤ 72 s: corte 1 (uma cartela na equipe), Você/botões/cadeado como convenção, +1,5 s por grupo (não por especialista), funções lidas como 2º nível; mantidas as mensagens-chave, as perguntas e texto+visual | Duração adequada ao feed sem perder o pedido do usuário |
| 2026-12-09 | Roteiro vertical v02 fechado em 72,6 s (cortes A–D aprovados; cartela da equipe "Ele escolhe os / especialistas de IA."; teto de 72 s tratado como alvo, não limite rígido) | Decisão do CD |
| 2026-12-09 | art-director: sistema de componentes (§15, `componentes.css/.mjs`, tokens v04; fundo liso sem halo), storyboard vertical v02 + 15 comps (detector 0), specs v04 do carrossel e do horizontal + comps L3/L5 | Crítica Impeccable |
| 2026-12-09 | CD aprova os comps com 2 ajustes: (1) equipe com funções, como a L3 (pedido do usuário): um cartão por grupo (ícone + nome + função), estendendo o palco até y ≈ 1440 e ocultando o indicador durante os cartões; depois organograma compacto (05b); (2) conjunto desce ~48 px para centro óptico. Carrossel v04 e horizontal v04 liberados para produção | Revisão dos comps |
| 2026-12-09 | Comps do vertical v02 rodada 2 aprovados pelo CD: cartões de grupo com ícone + nome + função (Produção termina em y 1438), grade +48 px, 18 quadros (detector 0). Vertical v02 liberado para produção | Revisão dos comps |
| 2026-12-09 | Carrossel v04 produzido (graphic-designer): fundo liso, L2/L3/L5 no sistema de componentes, corpo ≥34 px; validar-midia APROVADO (PDF + 8 PNG); detector 1 achado (oversized-h1 na capa, falso positivo para capa de carrossel). v03 preservada em entrega/finais/carrossel-linkedin/v03/. Desvios registrados no relatório do agente para revisão do CD/QA | Produção |
| 2026-12-09 | motion-director: **vertical v02 renderizado** (72,6 s; LinkedIn com CTA, sem CTA e capa = quadro 0) a partir dos 18 comps aprovados, com os componentes compartilhados (`gerar.mjs` → HyperFrames); comp × render nos mesmos instantes com diferença ≤ 0,3% dos pixels; check 0 erros; validar-midia APROVADO (linkedin-video-vertical, instagram-reels, tiktok-video, tiktok-capa); detector 1 aviso (falso positivo conhecido do logo animado). Desvio registrado: layout dos comps passa da zona segura do HyperFrames (indicador até y 1454, cartões até 1436, checklist até x 926), como aprovado pelo CD. Fonte v01 preservada em `_versoes/motion-vertical-v01/` | Pedido do usuário (reprovação do v01) |
| 2026-12-09 | Carrossel **v05** (ciclo de correção 1 do CD, graphic-designer): L5 com as duas saídas do Revisor (passou → peça com selo "Revisado" → Você; impasse tracejado "Não passou em 2 rodadas? Você decide." → Você) e rótulo do laço acima da Criação; L7 com C6 literal (caixa 180 em x 96, texto 52/1,2, bloco único com divisor); L4 com rótulos de fase ao lado dos nós; PDF com texto vivo (fontes embutidas, `exportar-pdf-vivo.mjs`). validar-midia APROVADO (PDF + 8 PNG); detector 1 achado (oversized-h1 da capa, falso positivo). v04 preservada (fonte e PNGs em `entrega/finais/carrossel-linkedin/v04/`); desvios da v04 aceitos e registrados em art-direction §16.1 | Revisão impeccable-finish-reviewer |
| 2026-12-09 | motion-director: **vertical v03** (ciclo de correção 1 do CD sobre a v02, revisão impeccable-motion-reviewer): cartões 5b–5e centrados no eixo pela linha mais larga (caixa x 538–539), funções 38 px (Artista 3D em 2 linhas; bloco 96 e nome 40 para a Produção caber até y 1437), título acende por cor depois da fatia (fatia termina no Designer na 5d), passagem 5f→6 em duas etapas sem translucidez, revisão com barra vazando 44 px, ida à Criação com peça 220×275 e rótulo Redator, contorno até "Texto ✓", peça 220×275 nas telas 8–10 com botões 480×96, selo centrado, fio teal recolhido, indicador 24 px acima, laço com "Você" no último quadro; 73,7 s (+1,1 s). Check 0 erros; validar-midia APROVADO (3 formatos × 2 versões + capa); detector: só o falso positivo do logo. v02 preservada (renders e fonte em `_versoes/motion-vertical-v02/`) | Ciclo de correção 1 (decisão do CD) |
| 2026-12-09 | motion-director: **horizontal v05** (ciclo de correção 1 do CD): mini-balões lado a lado (y 320–408) com selo único abaixo do diretor; nós feito/atual/futuro (correção: estilo, não atributo); "Produção" na linha de base de "Criação", raios só até o nó; nomes dos especialistas 36 px; erro vazando 30% com linha guia, a peça vai à Criação e volta corrigida, tracejado até "Texto ✓"; empurrão do anel até 1,3; novidades em degraus; revisor volta ao anel; toque visível; 61,3 s (meta ≈56 s não atingida sem violar leituras). Check 0 erros; validar-midia APROVADO (2 vídeos + capa); detector: só o falso positivo do logo. v04 preservada em `_versoes/motion-horizontal-v04/` | Ciclo de correção 1 (decisão do CD) |
| 2026-12-10 | Usuário pediu para excluir as versões antigas e manter só a última como versão final. Removidos do repositório: carrossel v01–v04 (PDFs, PNGs e fontes), horizontal v01–v04 (renders, capas e fontes em _versoes), vertical v01–v02 (renders, capas e fontes), comps _rodada1 e roteiro/storyboard vertical v01. Finais mantidos: carrossel v05, horizontal v05, vertical v03 (v04 em produção; v03 sai quando a v04 for aprovada no QA). Exceção à regra 7 (preservar originais) autorizada explicitamente pelo usuário; tudo continua recuperável pelo histórico do git | Pedido do usuário |
| 2026-12-10 | motion-director: **vertical v04** (ciclo de correção 2, último automático): título do grupo centrado no eixo sob o diretor com ramo vertical reto; título acende 0,25 s antes da 1ª linha; o balão encolhe enquanto o texto sai (sem caixa vazia); blocos da tela 6 nascem separados; junção Texto/Visual → peça sem sobreposição (cartões encolhem e saem, depois a peça entra); 5d +0,3 s → 74,0 s. Funções inativas já eram #4C67A3 sólido (3,28:1). Check 0 erros; validar-midia APROVADO (3 formatos × 2 versões + capa); detector: só o falso positivo do logo. Massa dos cartões 444–505 px (caixa 538–539): a meta 520–560 não é alcançável sem passar da margem 930 — decisão do CD. v03 preservada | Ciclo de correção 2 (decisão do CD) |
| 2026-12-10 | Vertical v04 concluído (ciclo 2: título dos cartões centrado em x 540 com ramo reto; transições do balão, tela 6 e junção limpas; 74,0 s; validações aprovadas). Conforme o pedido do usuário, v03 e a pasta _versoes removidas: ficam só os finais carrossel v05, horizontal v05 e vertical v04. Pacote enviado ao creative-qa | Produção |
| 2026-12-10 | QA final: carrossel 93, horizontal 90, vertical 87; pacote 89 — REPROVADO por CF-1 (texto essencial do vertical fora da zona segura conservadora de Reels/TikTok). Vertical já em 2 ciclos; decisão encaminhada ao usuário. Relatório de entrega atualizado para os finais | QA |
| 2026-12-10 | Usuário decidiu: vertical só no LinkedIn. CF-1 não se aplica ao uso aprovado; pacote liberado para o LinkedIn (carrossel v05, horizontal v05, vertical v04), aguardando aprovação humana das peças. Vertical sem CTA não liberado para Reels/TikTok/Facebook | Decisão do usuário |
