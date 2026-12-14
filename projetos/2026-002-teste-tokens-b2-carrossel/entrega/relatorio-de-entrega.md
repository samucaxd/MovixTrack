# Relatório de entrega — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — teste B2 (linha de base da medição de tokens).
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Data: 2026-12-14 · Status: **AGUARDANDO APROVAÇÃO HUMANA** (rodada de teste: aprovação dispensada pelo protocolo)
> Nada foi publicado ou agendado.

## Resumo da campanha

Carrossel LinkedIn (documento PDF 4:5, 6 lâminas) "5 sinais de que você precisa de mais controle sobre o seu veículo", objetivo consideração/educação, para proprietário de veículo com perfil profissional. Cinco situações cotidianas (sem estatísticas) e fechamento no Movix Track — "seu veículo na palma da mão … em um único lugar" — com o CTA literal: Comente "controle" para receber mais informações.

## Conceito escolhido

"Cinco peças, um lugar" — RECOMENDAÇÃO (não aprovada): fundo azul-noite; cada sinal é uma peça solta que acende em teal; na L6 as cinco se alinham no cartão do Movix Track.

## Materiais produzidos

| Peça | Canal | Formato | Arquivo final | Arquivo-fonte editável |
|---|---|---|---|---|
| Carrossel "5 sinais" (PDF 6 páginas) | LinkedIn | `linkedin-documento-retrato` 1080×1350 | `entrega/finais/carrossel-5-sinais-v01.pdf` | `producao/arquivos-fonte/design/carrossel-5-sinais/` |
| Lâminas 1–6 (PNG) | LinkedIn (apoio) | 1080×1350 | `entrega/finais/carrossel-5-sinais-slide-0N-v01.png` | idem |

## Legendas

| Peça | Arquivo |
|---|---|
| Carrossel "5 sinais" | `entrega/legendas/legenda-linkedin-v01.txt` |

## Formatos disponíveis

PDF multipágina (rasterizado, texto não selecionável) + 6 PNG.

## Validação de mídia (`validar-midia.mjs`)

| Arquivo | Formato | Resultado |
|---|---|---|
| `carrossel-5-sinais-v01.pdf` | `linkedin-documento-retrato` | APROVADO (6 págs., 0,483 MB) |
| `carrossel-5-sinais-slide-01..06-v01.png` | `instagram-feed-retrato` (mesmo canvas; o ID do LinkedIn só aceita PDF) | APROVADO ×6 (1080×1350) |

## Relatório de QA

- Nota final: **92/100** · Ciclos: **1** · Falhas críticas: **0** · Decisão: **APROVADO**
- Relatório: `qualidade/qa-report.md` (8 correções não bloqueantes registradas para eventual v02)

## Pendências

| Pendência | Quem resolve |
|---|---|
| Regra de uso da tagline | Usuário |
| Funcionamento de bloqueio/desbloqueio | Usuário |
| URL oficial / atendimento dos comentários "controle" | Usuário (bloqueia publicação real) |
| Aprovação da L4 (oficina/manobrista) ou troca por S7 | Usuário |
| Licenças Lufga e Iconsax | Usuário |
| v02 opcional com as correções não bloqueantes do QA (hierarquia da L6, paginação, token do apoio da L6) | art-director / graphic-designer |
| `linkedin-documento-retrato` não aceita PNG no validador | Manutenção do estúdio |

## Próximos passos (após aprovação)

- Publicação/agendamento **somente** mediante pedido explícito do usuário.
