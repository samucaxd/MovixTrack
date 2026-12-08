# Relatório de entrega — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Data: 2026-12-08 · Status: **AGUARDANDO APROVAÇÃO HUMANA**
> Nada foi publicado ou agendado.

## Resumo

Duas peças da Movix explicam a um público **não técnico** como funciona o estúdio criativo de agentes de IA deste repositório e qual é o passo a passo para usá-lo.

**Ideia central:** "Você fala com um diretor, uma equipe de especialistas faz o trabalho, e a palavra final é sempre sua."

O que as peças precisam deixar claro:
- o diretor **também é um agente de IA**;
- a única pessoa no processo é quem pede e aprova;
- nada é publicado sem autorização.

Todos os fatos vêm do próprio repositório. Não há números de tempo, custo ou produtividade.

## Conceito escolhido

**"O circuito: começa em você, termina em você."** A explicação usa um anel com três elementos:
- a pessoa no topo;
- o diretor de IA no centro;
- as quatro fases ao redor: **Entender · Planejar · Criar · Revisar**.

O pedido vira um cartão que percorre o anel, ganha forma a cada fase e volta para a pessoa aprovar. O botão "Publicar" aparece sempre apagado.

A identidade é Movix:
- **Cores:** azul-noite derivado de `#0E2D8C`, azul `#4A7FF3` e teal `#2DD4BF`. O teal fica reservado para "você e a sua decisão".
- **Tipografia:** Inter Display, Inter e JetBrains Mono.
- **Logo:** o oficial da Movix Track.

## Materiais produzidos

| Peça | Canal | Formato | Arquivo final | Fonte editável |
|---|---|---|---|---|
| Carrossel "Como funciona o estúdio criativo da Movix" (8 lâminas) | LinkedIn | PDF 4:5 1080×1350 + PNG por lâmina | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v02.pdf` e `slide-01…08.png` | `producao/arquivos-fonte/design/carrossel-linkedin-v02/` (editar `montar.mjs` e rodar `node montar.mjs`) |
| Motion "Do pedido à aprovação" (47,2 s, sem áudio) | LinkedIn | MP4 16:9 1920×1080, 30 fps | `entrega/finais/motion-horizontal/motion-horizontal-v02.mp4` | `producao/arquivos-fonte/motion/motion-horizontal/` (HyperFrames + GSAP local) |
| Motion sem CTA | YouTube, site, apresentações | MP4 16:9 | `entrega/finais/motion-horizontal/motion-horizontal-v02-sem-cta.mp4` | Mesma fonte, com a variável `cta` vazia (ver storyboard) |
| Capa do motion | LinkedIn, YouTube | PNG 1920×1080 | `entrega/finais/motion-horizontal/motion-horizontal-capa-v02.png` | — |

**Versões anteriores preservadas:**
- carrossel v01: `carrossel-linkedin-v01.pdf` e `v01/`;
- motion v01 e capa v01;
- fonte do motion v01 em `producao/arquivos-fonte/motion/_versoes/`.

**Storyboard:** `criacao/storyboard-motion-horizontal.md`.

## Legendas

| Peça | Arquivo | Status |
|---|---|---|
| Carrossel | `entrega/legendas/carrossel-linkedin.txt` | Copy v02, sem link, 2 hashtags opcionais |
| Motion | `entrega/legendas/motion-linkedin.txt` | Copy v02. O primeiro comentário traz o link do carrossel: `[LINK PENDENTE]` |

Não há `.srt`: o vídeo não tem fala, e o texto na tela conta tudo. Instruções em `entrega/legendas/LEIAME.md`.

## Formatos validados (`ferramentas/validar-midia.mjs`)

| Arquivo | Formato |
|---|---|
| Carrossel PDF v02 | `linkedin-documento-retrato` ✅ |
| Lâminas PNG v02 | `linkedin-imagem-retrato` ✅ |
| Motion v02 (com e sem CTA) | `video-horizontal-1080p` ✅ |
| Capa v02 | `capa-video-horizontal` ✅ |

## Relatório de QA

- **Nota final:** 92/100. Carrossel 93, motion 92.
- **Ciclos:** 2 (ciclo 1: 88).
- **Decisão:** APROVADO, sem falha crítica.
- **Relatório completo:** `qualidade/qa-report.md`.

## Pendências

| Pendência | Quem resolve |
|---|---|
| As peças falam do **estúdio**, mas são assinadas com o logo da **Movix Track** (o único disponível). Manter assim ou esperar um logo "Movix" sozinho? | Usuário |
| Aprovar a voz (o tom de voz da marca está provisório; a copy é recomendação) | Usuário |
| Quem publica: página da Movix (hipótese) ou perfil pessoal (a legenda tem variação pronta) | Usuário |
| Link do carrossel para o comentário do motion | Usuário (depois de publicar o carrossel) |
| Arquivos e licença da **Lufga** (hoje: Inter Display); licença do **Iconsax** (hoje: ícones próprios; troca mapeada em `criacao/art-direction.md` §5); logo em SVG | Usuário |
| Ajustes opcionais de baixa severidade (QA C2-1, C2-3 a C2-6), cada um com o agente responsável no `qa-report.md`. São eles: PDF em imagem, sem texto selecionável; a marcação "exemplo ilustrativo" sai 0,25 s antes do balão; duas incoerências de documentação no roteiro e na copy; glifo do "quem fez" na lâmina 5 | graphic-designer / motion-director / copywriter, se você pedir |

## Próximos passos (após aprovação)

- Publicação e agendamento **somente** mediante pedido explícito do usuário.
- Quando chegarem a Lufga, o logo "Movix" ou a licença do Iconsax, as fontes editáveis permitem trocar e renderizar de novo, como v03.
