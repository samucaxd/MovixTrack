# Relatório de entrega — Lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> Projeto: `2026-001-lancamento-solucao-ia-demo` · Data: 2026-12-08 · Status: **AGUARDANDO APROVAÇÃO HUMANA**
> Nada foi publicado ou agendado. Empresa (**DemoTech**) e produto (**Pulso IA**) são fictícios: este é o teste ponta a ponta do estúdio.

## Resumo da campanha

Lançamento do Pulso IA, uma solução fictícia que lê os chamados de suporte, resume cada um, classifica a urgência e sugere uma resposta. O agente humano revisa e decide. A campanha é para líderes de atendimento e CX em empresas de tecnologia; o mercado-alvo Brasil é HIPÓTESE.

- **Mensagem-chave:** "O Pulso IA põe a fila de suporte em ordem de urgência, e o time humano decide o que fazer com cada chamado."
- **CTA único:** agendar uma demonstração.
- **Canal principal:** LinkedIn (carrossel); o Instagram dá alcance (post + Reels).
- **KPI:** demonstrações agendadas. As metas estão PENDENTE.

As peças não trazem números, clientes, depoimentos nem nomes de concorrentes.

## Conceito escolhido

**"Fila em ordem."** A fila de suporte, que chega por ordem de chegada, se reorganiza diante do público em ordem de urgência. O chamado urgente que estava enterrado sobe para o topo. A linguagem visual tem três regras:
- **Posição = urgência:** a ordem vertical da fila é a informação.
- **Tracejado = sugestão da IA:** o contorno pontilhado marca o que a IA propõe.
- **Laranja sólido = decisão humana:** o contorno fecha em laranja quando o time decide.

A paleta é papel/tinta/noite com laranja-sinal. A tipografia é Inter Display, Inter e JetBrains Mono, as três com licença verificada e arquivos locais. Detalhes em `criacao/creative-concept.md` e `criacao/art-direction.md`.

## Materiais produzidos

| Peça | Canal | Formato | Arquivo final | Arquivo-fonte editável |
|---|---|---|---|---|
| 1 · Post "A IA organiza a fila. Seu time decide." | Instagram (feed) | 1080×1350 PNG (`instagram-feed-retrato`) | `entrega/finais/post-instagram/post-instagram.png` | `producao/arquivos-fonte/design/post-instagram/` |
| 2 · Carrossel "Três passos da IA. Uma decisão sua." (6 lâminas) | LinkedIn (documento) | PDF 4:5, 6 páginas (`linkedin-documento-retrato`), mais os PNGs 1080×1350 de cada lâmina | `entrega/finais/carrossel-linkedin/carrossel-linkedin.pdf` e `slide-01…06.png` | `producao/arquivos-fonte/design/carrossel-linkedin/` |
| 3 · Motion "Fila em ordem" (16,2 s, sem áudio) | Instagram Reels, TikTok, LinkedIn vídeo | MP4 1080×1920, H.264, 30 fps | `entrega/finais/motion-vertical/motion-vertical-v02.mp4` (final) e capa `motion-vertical-capa-v01.png` | `producao/arquivos-fonte/motion/motion-vertical/` (HyperFrames + GSAP local) |

Versões preservadas:
- `motion-vertical-v01.mp4`, de 15,7 s, substituída pela v02 depois de três correções pedidas no ciclo 1 de QA.
- A fonte da v01, em `producao/arquivos-fonte/motion/_versoes/motion-vertical-v01/`.

Storyboard: `criacao/storyboard-motion-vertical.md`.

## Legendas

| Peça | Arquivo | Status |
|---|---|---|
| Post Instagram | `entrega/legendas/post-instagram.txt` | Copy v01, reaproveitada literalmente |
| Carrossel LinkedIn (post + primeiro comentário) | `entrega/legendas/carrossel-linkedin.txt` | Copy v01, reaproveitada; link PENDENTE |
| Motion — Instagram Reels | `entrega/legendas/motion-instagram-reels.txt` | Copy v01, reaproveitada |
| Motion — LinkedIn | `entrega/legendas/motion-linkedin.txt` | RECOMENDAÇÃO (não aprovada) |
| Motion — TikTok | `entrega/legendas/motion-tiktok.txt` | RECOMENDAÇÃO (não aprovada) |
| Motion — legendas de tela | `entrega/legendas/motion-vertical-v02.srt` (v01 preservada) | Texto do roteiro; tempos da v02 |

Instruções de uso: `entrega/legendas/LEIAME.md`.

## Formatos disponíveis

| Arquivo | Formatos validados (`ferramentas/validar-midia.mjs`) |
|---|---|
| Post PNG | `instagram-feed-retrato` ✅ |
| Carrossel PDF | `linkedin-documento-retrato` ✅ |
| Lâminas PNG | `linkedin-imagem-retrato` ✅ |
| Motion v02 MP4 | `instagram-reels` ✅ · `tiktok-video` ✅ · `linkedin-video-vertical` ✅ |
| Capa PNG | `tiktok-capa` ✅ |

Os avisos que restam vêm de limites de tamanho e duração que o validador não confirma nas fontes oficiais (`null` em `formatos.json`), e do vídeo sem áudio, que foi intencional.

## Relatório de QA

- Nota final: **94/100** · Ciclos: **2** (ciclo 1: 91, aprovado com correções; ciclo 2: 94) · Decisão: **APROVADO**, sem falha crítica.
- Por peça, no ciclo 2: post 94 · carrossel 93 · motion 93.
- Relatório: `qualidade/qa-report.md`

## Pendências

| Pendência | Quem resolve |
|---|---|
| URL da página de agendamento, link da bio e do perfil, UTMs | Usuário |
| Aprovar as legendas novas (motion LinkedIn e TikTok) e a voz provisória (Direta · Serena · Do lado do time) | Usuário |
| Metas numéricas da campanha (KPI: demonstrações agendadas) | Usuário + marketing-strategist |
| Conferir no app o suporte a upload de SRT e o link clicável no perfil do TikTok (HIPÓTESE) | Usuário |
| As legendas do post e do carrossel dizem "hoje", o que só vale se forem publicadas no dia do lançamento | Usuário (data) |
| Texto de interface ilustrativo (e-mail do cliente, rascunho de resposta, rótulos) escrito pelos produtores; o QA não achou claim indevido | copywriter (revisão opcional) |
| BAIXA, não corrigidas: #5 encerramento do motion concentrado no topo · #6 o bloco da lâmina 6 destaca o link em vez do CTA · #9 PDF rasterizado (texto não selecionável) · #10 "Seu time" repetido no motion · #11 rastro da lâmina 3 numa 5ª posição · #12 master de upload com bitrate maior · #13 escolha da capa | motion-director / graphic-designer / art-director, se você pedir |
| Trilha licenciada, se quiser o motion com áudio | Usuário (licença) + motion-director |

## Próximos passos (após aprovação)

- Publicação e agendamento **somente** mediante pedido explícito do usuário. O estúdio não publica sozinho.
- Para usar com uma marca real: substituir DemoTech e Pulso IA pelos dados confirmados em `marca/`, remover o aviso de demonstração e a linha `[DADOS DE DEMONSTRAÇÃO]` das legendas, e refazer o QA.
