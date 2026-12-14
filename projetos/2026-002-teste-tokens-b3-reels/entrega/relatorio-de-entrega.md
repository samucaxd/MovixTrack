# Relatório de entrega — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b3-reels` · Data: 2026-12-14 · Status: **AGUARDANDO APROVAÇÃO HUMANA**
> Nada foi publicado ou agendado.

## Resumo da campanha

Reels de 15 s para Instagram, com objetivo de alcance, para proprietário de veículo. Hook "Onde está o seu carro agora?" e resposta "a resposta cabe na palma da mão". Fecha com a tagline "Seu veículo, seu controle. Nossa tecnologia." (HIPÓTESE) e o CTA "Conheça o Movix Track". É motion graphics, sem filmagem, sem locução e sem trilha.

## Conceito escolhido

**"Concha de luz"**: a pergunta pousa num objeto abstrato, parecido com um celular, apoiado numa "palma" feita só de luz. O ponto teal é a assinatura: nasce no objeto, vira interruptor ("Você no comando.") e se estica em horizonte ("A calma de quem sabe."). Não há pin, radar, mapa nem telas reais do app. Detalhes em `criacao/creative-concept.md` e `criacao/art-direction.md`.

## Materiais produzidos

| Peça | Canal | Formato | Arquivo final | Arquivo-fonte editável |
|---|---|---|---|---|
| Reels 15 s | Instagram Reels | MP4 H.264 1080×1920 30 fps, sem áudio | `entrega/finais/reels-palma-da-mao/reels-palma-da-mao-v02.mp4` | `producao/arquivos-fonte/motion/reels-palma-da-mao/index.html` (HyperFrames + GSAP) |
| Capa | Instagram Reels (miniatura) | PNG 1080×1920 | `entrega/finais/reels-palma-da-mao/capa-reels-v02.png` | `producao/arquivos-fonte/motion/reels-palma-da-mao/capa.html` |

As versões v01, reprovadas no QA ciclo 1, continuam preservadas em `producao/renderizacoes/reels-palma-da-mao/`.

## Legendas

| Peça | Arquivo |
|---|---|
| Reels | `entrega/legendas/legenda-reels.txt` (remova a linha `[DADOS DE DEMONSTRAÇÃO]` antes de usar) |

## Formatos disponíveis

- `instagram-reels`: MP4 aprovado no `validar-midia.mjs`, com avisos de que o vídeo não tem áudio e de que os limites de tamanho e duração não foram verificados.
- `tiktok-capa` (capa de vídeo vertical TikTok/Reels): PNG aprovado no `validar-midia.mjs`.
- **Atenção:** o frame 0 do vídeo é vazio (o hook entra entre 0 e 0,3 s). Por isso a capa precisa ser enviada como miniatura personalizada.

## Relatório de QA

- Nota final: **96/100** · Ciclos: **2** · Decisão: **APROVADO**, sem falha crítica.
- Ciclo 1: 89, REPROVADO pela FC-4 (o hook passava 5 px do limite x 888). Corrigido na v02.
- Relatório: `qualidade/qa-report.md` · ciclo anterior: `qualidade/_ciclos/qa-ciclo-1.md`

## Pendências

| Pendência | Quem resolve |
|---|---|
| Regra de uso das taglines (tagline de fecho é HIPÓTESE) | usuário |
| @ ou link oficial para a legenda e o CTA | usuário |
| Licença e arquivos da Lufga (hoje é usada a Inter, OFL) | usuário |
| Aprovação das neutras `#061440` e `#C9D6F5` (RECOMENDAÇÃO) | usuário |
| Trilha com licença verificada (o vídeo está mudo) | usuário |
| B1: tamanho de 78 px da cena 3 virar token ou exceção registrada | art-director |

## Próximos passos (após aprovação)

- Publicação ou agendamento **somente** mediante pedido explícito do usuário.
