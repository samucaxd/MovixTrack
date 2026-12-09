# Relatório de entrega — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Atualizado em: 2026-12-09 (rodada v03) · Status: **AGUARDANDO APROVAÇÃO HUMANA**
> Nada foi publicado ou agendado.

## Resumo

As peças da Movix explicam a um público **não técnico** como funciona o estúdio criativo de agentes de IA deste repositório e qual é o passo a passo para usá-lo.

**Ideia central:** "Você fala com um diretor, uma equipe de especialistas faz o trabalho, e a palavra final é sempre sua."

O que as peças precisam deixar claro:
- o diretor **também é um agente de IA**;
- a única pessoa no processo é quem pede e aprova;
- nada é publicado sem autorização.

Todos os fatos vêm do próprio repositório. Não há números de tempo, custo ou produtividade.

## O que mudou na rodada v03 (pedido do usuário em 2026-12-08)

| Pedido | O que foi feito |
|---|---|
| Carrossel: remover a frase de comentário da lâmina 8 | A frase saiu da lâmina 8, que foi recomposta com anel maior e título em 104 px. A pergunta para comentários ficou só na legenda do post. |
| Carrossel: melhorar o desenho da lâmina 5 | O desenho virou um fluxograma de cima para baixo: peça → revisor → "Passou: 85 ou mais, sem erro grave" → você. Se não passar, entra no laço "quem fez corrige → confere de novo", com "até 2 rodadas", e no impasse "Ainda não passou? Você decide.". Toda seta tem rótulo e nenhuma cruza outra. Também ganhou um glifo novo, `corrige`. |
| Carrossel: exemplo mais realista na lâmina 6 | O balão agora diz: "Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta.". O selo "Exemplo ilustrativo" fica dentro do balão. O texto só cita funções confirmadas pelo usuário. |
| Motion horizontal: espaçamento e visibilidade | O motion ganhou nova escala e grade: anel maior, blocos de 104 px, rótulos de grupo de 52 px e frases de 76–80 px, com folgas mínimas de 40 px. O balão usa a versão curta do mesmo pedido. A duração continua em 47,2 s. |
| Novo motion vertical, didático e intuitivo | O motion vertical tem 1080×1920, 45 s, 14 telas e uma ideia por tela. O texto fica em cima e o desenho, grande, no centro. Tudo está dentro da zona segura de Reels/TikTok/LinkedIn. A pergunta já aparece no quadro 0, para servir de miniatura, e o fim emenda no começo. |

## Materiais produzidos (versão atual)

| Peça | Canal | Formato | Arquivo final | Fonte editável |
|---|---|---|---|---|
| Carrossel "Como funciona o estúdio criativo da Movix" (8 lâminas) v03 | LinkedIn | PDF 4:5 1080×1350 + PNG por lâmina | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v03.pdf` e `slide-01…08.png` | `producao/arquivos-fonte/design/carrossel-linkedin-v03/` (editar `montar.mjs` e rodar `node montar.mjs`) |
| Motion horizontal "Do pedido à aprovação" v03 (47,2 s, sem áudio) | LinkedIn | MP4 16:9 1920×1080, 30 fps | `entrega/finais/motion-horizontal/motion-horizontal-v03.mp4` | `producao/arquivos-fonte/motion/motion-horizontal/` (HyperFrames + GSAP local) |
| Motion horizontal sem CTA v03 | YouTube, site, apresentações | MP4 16:9 | `entrega/finais/motion-horizontal/motion-horizontal-v03-sem-cta.mp4` | Mesma fonte, variável `cta` vazia |
| Capa do horizontal v03 | LinkedIn, YouTube | PNG 1920×1080 | `entrega/finais/motion-horizontal/motion-horizontal-capa-v03.png` | — |
| Motion vertical v01 (45,0 s, sem áudio) | LinkedIn | MP4 9:16 1080×1920, 30 fps | `entrega/finais/motion-vertical/motion-vertical-v01.mp4` | `producao/arquivos-fonte/motion/motion-vertical/` |
| Motion vertical sem CTA v01 | Reels, TikTok, Facebook, site | MP4 9:16 | `entrega/finais/motion-vertical/motion-vertical-v01-sem-cta.mp4` | Mesma fonte, variável `cta` vazia |
| Capa do vertical v01 | Reels, TikTok, LinkedIn | PNG 1080×1920 | `entrega/finais/motion-vertical/motion-vertical-capa-v01.png` | — |

**Versões anteriores preservadas:**
- carrossel: v01 (`carrossel-linkedin-v01.pdf` e `v01/`) e v02 (`carrossel-linkedin-v02.pdf` e `v02/`), com as fontes em `carrossel-linkedin/` e `carrossel-linkedin-v02/`;
- motion horizontal: v01 e v02, com as capas, e as fontes em `producao/arquivos-fonte/motion/_versoes/`.

**Roteiros e storyboards:** `criacao/roteiro-motion.md`, `criacao/roteiro-motion-vertical.md`, `criacao/storyboard-motion-horizontal.md` e `criacao/storyboard-motion-vertical.md`.

## Legendas

| Peça | Arquivo | Status |
|---|---|---|
| Carrossel | `entrega/legendas/carrossel-linkedin.txt` | Sem mudança na v03; mantém a pergunta para comentários, sem link e com 2 hashtags opcionais |
| Motion (horizontal ou vertical no LinkedIn) | `entrega/legendas/motion-linkedin.txt` | Serve para os dois formatos. O primeiro comentário traz o link do carrossel: `[LINK PENDENTE]` |
| Motion vertical em Reels, TikTok ou Facebook | — | **Não produzida** (não foi pedida). Posso criar se você for publicar lá. |

Não há `.srt`: os vídeos não têm fala, e o texto na tela conta tudo.

## Formatos validados (`ferramentas/validar-midia.mjs`)

| Arquivo | Formato |
|---|---|
| Carrossel PDF v03 | `linkedin-documento-retrato` ✅ |
| Lâminas PNG v03 | `linkedin-imagem-retrato` ✅ |
| Motion horizontal v03 (com e sem CTA) | `video-horizontal-1080p` ✅ |
| Capa horizontal v03 | `capa-video-horizontal` ✅ |
| Motion vertical v01 (com CTA) | `linkedin-video-vertical` ✅ |
| Motion vertical v01 (sem CTA) | `instagram-reels` ✅ · `tiktok-video` ✅ |
| Capa vertical v01 | `tiktok-capa` ✅ |

## Relatório de QA

- **Rodada v03, ciclo 1:** **93/100** (carrossel 93, horizontal 93, vertical 94). **APROVADO**, sem falha crítica.
- **Rodada v02 (histórico):** 92/100 em 2 ciclos.
- **Relatório completo:** `qualidade/qa-report.md`, seção "Rodada v03 — ciclo 1".

## Pendências

| Pendência | Quem resolve |
|---|---|
| As peças falam do **estúdio**, mas são assinadas com o logo da **Movix Track**, o único disponível. Manter assim ou esperar um logo "Movix" sozinho? | Usuário |
| Aprovar a voz: o tom de voz da marca está provisório e a copy é recomendação. Inclui "Tom premium" e "o Movix Track" no exemplo | Usuário |
| Quem publica: a página da Movix (hipótese) ou um perfil pessoal (a legenda tem variação pronta) | Usuário |
| Link do carrossel para o comentário do motion | Usuário (depois de publicar o carrossel) |
| Arquivos e licença da **Lufga** (hoje: Inter Display); licença do **Iconsax** (hoje: ícones próprios); logo em SVG | Usuário |
| Ajustes opcionais de baixa severidade do QA v03, cada um com o agente responsável no `qa-report.md`. **Visuais (pedem um novo ciclo de QA):** V3-2, na L5 a seta do impasse sai de "quem fez" e não da segunda conferência; V3-5/V3-6, o ícone de "refazer" fica solto no horizontal e coberto no vertical; V3-7, as telas de revisão do vertical ocupam a metade esquerda; V3-11, o PDF é rasterizado. **Documentação:** V3-1/V3-3, os storyboards não registram a escala final; V3-9/V3-10, a copy e o roteiro com incoerências antigas; V3-12, a nota em `LICENCAS.md` | Agentes indicados, se você pedir |

## Próximos passos (após aprovação)

- Publicação e agendamento **somente** mediante pedido explícito do usuário.
- Quando chegarem a Lufga, o logo "Movix" ou a licença do Iconsax, as fontes editáveis permitem trocar e renderizar de novo, como nova versão.
