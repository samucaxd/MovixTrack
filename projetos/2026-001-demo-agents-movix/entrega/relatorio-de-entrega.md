# Relatório de entrega — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Atualizado em: 2026-12-10 (rodada final: carrossel v05, horizontal v05, vertical v04) · Status: **AGUARDANDO DECISÃO HUMANA** (ver "Decisão necessária")
> Nada foi publicado ou agendado.

## Resumo

As peças da Movix explicam a um público **não técnico** como funciona o estúdio criativo de agentes de IA deste repositório e qual é o passo a passo para usá-lo.

**Ideia central:** "Você fala com um diretor, uma equipe de especialistas faz o trabalho, e a palavra final é sempre sua."

O que as peças precisam deixar claro:
- o diretor **também é um agente de IA**;
- a única pessoa no processo é quem pede e aprova;
- nada é publicado sem autorização.

Todos os fatos vêm do próprio repositório. Não há números de tempo, custo ou produtividade.

## O que mudou nesta rodada (pedidos do usuário em 2026-12-09 e 2026-12-10)

| Pedido | O que foi feito |
|---|---|
| Vertical "desalinhado com a tela, não intuitivo, revisão ruim"; usar a Impeccable e ser rigoroso com design e componentes | Crítica Impeccable completa (`qualidade/critica-impeccable-2026-12-09.md`). Causa raiz: a composição centrava na zona segura assimétrica (x≈470), não no centro da tela. O vertical foi refeito no eixo x 540 com margens simétricas, "Você" fixo o filme inteiro, um único objeto que viaja (o pedido desce, a peça sobe) e um sistema de componentes único para as três peças (`criacao/componentes.css`/`.mjs`). Passou por 2 ciclos de revisão de motion da Impeccable. |
| Cena do diretor distribuindo tarefas "parecida com a página do carrossel, só que motion" | O diretor entrega a tarefa a um grupo por vez; cada grupo aparece como cartão com ícone, nome e função de cada especialista (versão animada da lâmina 3), título do grupo centrado sob o diretor, e fecha num organograma. |
| Revisão da peça clara | O revisor confere a peça com uma lista (Marca ✓, Formato ✓, Texto "ajustar"); o erro é visível (o título vaza da peça), a peça desce até a Criação, só o Redator acende, ela volta corrigida (Texto ✓) e recebe o selo "Revisado". |
| Rigor também no carrossel e no horizontal | Carrossel: fundo liso, texto maior para celular, L5 com duas saídas a partir do Revisor ("Passou" → você; "Não passou em 2 rodadas? Você decide." → você), L7 recomposta, PDF com texto vivo. Horizontal: pergunta e resposta lado a lado, progresso das fases no anel, especialistas nomeados, revisão com ida e volta à Criação, zoom no final. |
| Excluir as versões antigas e manter só a última | Feito em 2026-12-10. Ficam só os finais abaixo; o resto pode ser recuperado pelo histórico do git. |

## Materiais produzidos (versão final)

| Peça | Canal | Formato | Arquivo final | Fonte editável |
|---|---|---|---|---|
| Carrossel "Como funciona o estúdio criativo da Movix" (8 lâminas) v05 | LinkedIn | PDF 4:5 1080×1350 com texto vivo + PNG por lâmina | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v05.pdf` e `slide-01…08.png` | `producao/arquivos-fonte/design/carrossel-linkedin-v05/` (`node montar.mjs`; PDF com `node exportar-pdf-vivo.mjs`) |
| Motion horizontal "Do pedido à aprovação" v05 (61,3 s, sem áudio) | LinkedIn | MP4 16:9 1920×1080, 30 fps | `entrega/finais/motion-horizontal/motion-horizontal-v05.mp4` | `producao/arquivos-fonte/motion/motion-horizontal/` (HyperFrames + GSAP local) |
| Motion horizontal sem CTA v05 | YouTube, site, apresentações | MP4 16:9 | `entrega/finais/motion-horizontal/motion-horizontal-v05-sem-cta.mp4` | Mesma fonte, variável `cta` vazia |
| Capa do horizontal v05 | LinkedIn, YouTube | PNG 1920×1080 | `entrega/finais/motion-horizontal/motion-horizontal-capa-v05.png` | — |
| Motion vertical v04 (74,0 s, sem áudio) | LinkedIn | MP4 9:16 1080×1920, 30 fps | `entrega/finais/motion-vertical/motion-vertical-v04.mp4` | `producao/arquivos-fonte/motion/motion-vertical/` (editar `gerar.mjs` e rodar `node gerar.mjs`) |
| Motion vertical sem CTA v04 | Reels, TikTok, Facebook, site | MP4 9:16 | `entrega/finais/motion-vertical/motion-vertical-v04-sem-cta.mp4` | Mesma fonte, variável `cta` vazia |
| Capa do vertical v04 | Reels, TikTok, LinkedIn | PNG 1080×1920 | `entrega/finais/motion-vertical/motion-vertical-capa-v04.png` | — |

**Roteiros e storyboards:** `criacao/roteiro-motion.md`, `criacao/roteiro-motion-vertical.md`, `criacao/storyboard-motion-horizontal.md` e `criacao/storyboard-motion-vertical.md`. Telas estáticas aprovadas: `criacao/comps-vertical-v02/` e `criacao/comps-carrossel-v04/`.

## Legendas

| Peça | Arquivo | Status |
|---|---|---|
| Carrossel | `entrega/legendas/carrossel-linkedin.txt` | Mantém a pergunta para comentários, sem link e com 2 hashtags opcionais |
| Motion (horizontal ou vertical no LinkedIn) | `entrega/legendas/motion-linkedin.txt` | Serve para os dois formatos. O primeiro comentário traz o link do carrossel: `[LINK PENDENTE]` |
| Motion vertical em Reels, TikTok ou Facebook | — | **Não produzida** (não foi pedida). Posso criar se você for publicar lá. |

Não há `.srt`: os vídeos não têm fala, e o texto na tela conta tudo.

## Formatos validados (`ferramentas/validar-midia.mjs`)

| Arquivo | Formato |
|---|---|
| Carrossel PDF v05 | `linkedin-documento-retrato` ✅ |
| Lâminas PNG v05 | `linkedin-imagem-retrato` ✅ |
| Motion horizontal v05 (com e sem CTA) | `video-horizontal-1080p` ✅ |
| Capa horizontal v05 | `capa-video-horizontal` ✅ |
| Motion vertical v04 (com e sem CTA) | `linkedin-video-vertical` ✅ · `instagram-reels` ✅ · `tiktok-video` ✅ |
| Capa vertical v04 | `tiktok-capa` ✅ |

## Relatório de QA

- **QA final (2026-12-10):** carrossel **93**, horizontal **90**, vertical **87**; pacote **89/100**. **REPROVADO** por uma falha crítica (CF-1) no vertical para Reels/TikTok/Facebook.
- **CF-1:** no vertical, parte do texto essencial fica fora da zona segura conservadora do estúdio (y ≤ 1248; x ≤ 780 abaixo de y 840): "Diretor · agente de IA", selos "EXEMPLO ILUSTRATIVO", "Pedir ajuste", funções dos cartões, indicador de etapas, checklist. Tudo fica dentro das margens 150/930 e acima de y 1460, mas esse limite maior é hipótese não conferida nos gabaritos oficiais. Na versão para o LinkedIn não há zona segura especificada: risco pendente, não falha.
- O vertical já passou pelos 2 ciclos automáticos de correção; a decisão é humana.
- **Relatório completo:** `qualidade/qa-report.md`, seção "QA final — pacote v05/v05/v04 — 2026-12-10".

## Decisão necessária

1. **Usar o vertical só no LinkedIn** por enquanto (libera o pacote sem refazer nada).
2. **Aceitar a exceção** para Reels/TikTok depois de conferir os gabaritos oficiais atuais, atualizando `ferramentas/formatos.json` e `documentacao/formatos-redes-sociais.md`.
3. **Recompor o vertical** dentro da zona segura conservadora (novo ciclo, só com autorização).

## Pendências

| Pendência | Quem resolve |
|---|---|
| Decisão sobre o vertical em Reels/TikTok (acima) | Usuário |
| As peças falam do **estúdio**, mas são assinadas com o logo da **Movix Track**, o único disponível | Usuário |
| Aprovar a voz: o tom de voz da marca está provisório e a copy é recomendação. Inclui "Tom premium", "o Movix Track" no exemplo e o rótulo novo da L5 | Usuário |
| Quem publica: a página da Movix (hipótese) ou um perfil pessoal (a legenda tem variação pronta) | Usuário |
| Link do carrossel para o comentário do motion | Usuário (depois de publicar o carrossel) |
| Arquivos e licença da **Lufga** (hoje: Inter Display); licença do **Iconsax** (hoje: ícones próprios); logo em SVG | Usuário |
| Achados de severidade média e baixa do QA final, cada um com o agente responsável em `qa-report.md`. Os mais visíveis: no vertical, o rótulo "Redator" encosta na peça em 51,6–52,6 s; no horizontal, o selo "EXEMPLO ILUSTRATIVO" dos mini-balões fica sob o rótulo do diretor; o ícone do revisor cobre o nó 4 por um instante | Agentes indicados, se você pedir |

## Próximos passos (após aprovação)

- Publicação e agendamento **somente** mediante pedido explícito do usuário.
- Quando chegarem a Lufga, o logo "Movix" ou a licença do Iconsax, as fontes editáveis permitem trocar e renderizar de novo.
