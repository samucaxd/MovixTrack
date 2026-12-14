# Relatório de entrega — Teste tokens B3 — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]** — rodada de linha de base da medição de economia de tokens (briefing B3).
> Projeto: `2026-002-teste-tokens-b3-reels` · Data: 2026-12-14 · Status: **AGUARDANDO APROVAÇÃO HUMANA**
> Nada foi publicado ou agendado.

## Resumo da campanha

Peça única de alcance para Instagram Reels: 15 s de motion graphics, sem filmagem e sem locução, para proprietários de veículo. Gancho "Onde está o seu carro agora?" → com o Movix Track, a resposta está na palma da mão → CTA "Conheça o Movix Track". Tom de controle e tranquilidade, sem medo; sem funcionamento técnico, números ou o termo "rastreador".

## Conceito escolhido

**"O ponto"** (território do art-director, RECOMENDAÇÃO não aprovada): fundo azul-noite; o ponto teal do "?" se solta, pousa num mapa abstrato e vira o carro; a câmera recua e revela que o mapa está na tela de um celular genérico — "na palma da mão" sem desenhar mão. Fecha com a tagline "Seu carro. Seu controle. Sempre." e logo + CTA, com quadro final que faz loop.

## Materiais produzidos

| Peça | Canal | Formato | Arquivo final | Arquivo-fonte editável |
|---|---|---|---|---|
| Reels 15 s | Instagram Reels | MP4 1080×1920, 30 fps, H.264/AAC, −14,1 LUFS | `entrega/finais/reels-onde-esta/reels-onde-esta-v01.mp4` | `producao/arquivos-fonte/motion/reels-onde-esta/` (HyperFrames + GSAP 3.15.0) |
| Capa | Instagram Reels | PNG 1080×1920 | `entrega/finais/reels-onde-esta/capa-reels-onde-esta-v01.png` | `producao/arquivos-fonte/motion/reels-onde-esta/capa.html` |

Storyboard: `criacao/storyboard-reels-onde-esta.md` · Licenças: `producao/recursos/LICENCAS.md` (som sintetizado localmente; fontes OFL; logo próprio).

## Legendas

| Peça | Arquivo |
|---|---|
| Reels (legenda + alt text vídeo e capa) | `entrega/legendas/reels-onde-esta-v01.md` |

## Formatos disponíveis

- `instagram-reels` (MP4) — `validar-midia.mjs`: **APROVADO** (avisos: limites de tamanho/duração não cadastrados).
- `instagram-stories` (PNG 9:16, capa) — `validar-midia.mjs`: **APROVADO** (aviso: limite de tamanho não cadastrado).

## Relatório de QA

- Nota final: **89/100** · Ciclos: **1** · Decisão: **APROVADO** (nenhuma falha crítica)
- Relatório: `qualidade/qa-report.md`
- Correção #2 (alt text) aplicada pelo copywriter após o ciclo 1. Correções BAIXA/MÉDIA do vídeo (#1 tempo de leitura de "Bateu a dúvida?"/"A resposta"; #3 rótulo "Seu carro" junto da tagline; #4 sobreposição no quadro ~9,23 s; #5 respiro logo/CTA) ficam para uma v02 se o usuário pedir — exigem novo ciclo de QA.

## Pendências

| Pendência | Quem resolve |
|---|---|
| Regra de uso da tagline principal | Usuário |
| Site / @ oficial para CTA da legenda | Usuário |
| Trilha ou assinatura sonora licenciada (substituir som sintetizado) | Usuário |
| Telas reais do app (interface atual é genérica) | Usuário |
| Área de proteção e tamanho mínimo do logo | Usuário / art-director |
| v02 com as correções #1, #3, #4, #5 do QA (opcional) | motion-director → creative-qa |

## Próximos passos (após aprovação)

- Publicação/agendamento **somente** mediante pedido explícito do usuário.
