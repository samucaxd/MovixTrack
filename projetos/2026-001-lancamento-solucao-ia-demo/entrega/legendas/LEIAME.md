# Legendas prontas para colar [DADOS DE DEMONSTRAÇÃO]

> **[DADOS DE DEMONSTRAÇÃO]**: DemoTech Soluções e Pulso IA são fictícios. Nenhum arquivo desta pasta pode ser publicado.
> Projeto: `2026-001-lancamento-solucao-ia-demo` · Agente: copywriter · Data: 2026-12-08 · Versão: v01
> Origem: correções #2 e #3 do `qualidade/qa-report.md` (ciclo 1). Fontes: `criacao/copy.md` v01, `criacao/roteiro-motion.md` v01, `criacao/storyboard-motion-vertical.md` v01, `estrategia/strategy.md`.
> Tom de voz: `marca/tom-de-voz.md` está **PENDENTE**. Todos os textos usam a voz provisória de `copy.md`, seção 1: `RECOMENDAÇÃO (voz não aprovada)`.

## Regras (valem para todos os arquivos)

1. **[DADOS DE DEMONSTRAÇÃO].** Empresa e produto são fictícios. Cada `.txt` termina com a linha `[DADOS DE DEMONSTRAÇÃO — peça fictícia, não publicar]`. Num uso real, essa linha sai antes de colar. No `.srt`, a marcação está na segunda linha da legenda 1 (o formato SRT não aceita comentários). Ela equivale ao aviso "Peça de demonstração · dados fictícios" que já aparece na tela.
2. **Não publicar nem agendar sem autorização explícita do usuário.** Os arquivos são texto para colar. Nenhum foi enviado a rede social, agendador ou API.
3. **Link PENDENTE.** Não existe URL de agendamento. Nos arquivos do LinkedIn, o primeiro comentário traz `[LINK DA DEMONSTRAÇÃO — PENDENTE]`. No Instagram e no TikTok, o CTA aponta para o link da bio/perfil, que também está PENDENTE. As UTMs por peça e canal (strategy.md) também estão PENDENTES.
4. O CTA é único em todas as peças: **agendar uma demonstração**. As rotas "link na bio", "link do perfil" e "link no primeiro comentário" são `RECOMENDAÇÃO (não aprovada)`.
5. Não há números, clientes, depoimentos, resultados, concorrentes, dados da Gartner nem promessas absolutas. Também não aparece a afirmação "nada é enviado sem revisão humana", que segue PENDENTE.

## Arquivos

| Arquivo | Canal | Peça | Origem | Observações |
|---|---|---|---|---|
| `post-instagram.txt` | Instagram, feed | 1 · Post de lançamento | **Reaproveitado**, cópia literal da legenda de `copy.md` (peça 1) | 4 hashtags. "Lança hoje" pressupõe publicação no D0: trocar se a data mudar |
| `carrossel-linkedin.txt` | LinkedIn, post com documento PDF | 2 · Carrossel "como funciona" | **Reaproveitado**, cópia literal do post e do primeiro comentário de `copy.md` (peça 2) | Única alteração: o marcador `[URL PENDENTE]` do comentário virou `[LINK DA DEMONSTRAÇÃO — PENDENTE]`, a pedido do Creative Director. "Hoje" pressupõe o D0 |
| `motion-instagram-reels.txt` | Instagram, Reels | 3 · Motion "fila em ordem" | **Reaproveitado**, cópia literal da legenda do Reels de `copy.md` (peça 3) | Texto de capa sugerido para a grade: "Chamado urgente no fim da fila." (QA #13, escolha do CD) |
| `motion-linkedin.txt` | LinkedIn, post com vídeo vertical | 3 · Motion "fila em ordem" | **Novo**: `RECOMENDAÇÃO (não aprovada)` | Ver "Adaptações" abaixo. Traz o primeiro comentário com o link PENDENTE |
| `motion-tiktok.txt` | TikTok | 3 · Motion "fila em ordem" | **Novo**: `RECOMENDAÇÃO (não aprovada)` | Ver "Adaptações" abaixo |
| `motion-vertical-v02.srt` (vale para `motion-vertical-v02.mp4`) · `motion-vertical-v01.srt` (preservado, para a v01) | Closed captions do motion (uso em qualquer canal que aceite arquivo SRT) | 3 · Motion "fila em ordem" | **Reaproveitado**: o texto é o da tela, literal de `roteiro-motion.md`. Os tempos vêm do storyboard | Ver "Legendas de tela (SRT)" abaixo |

Os arquivos de legenda são `.txt` porque o pedido do Creative Director foi esse. O `production-plan.md` (linha "Legendas") previa `entrega/legendas/*.md`, e o CD pode atualizar o plano se quiser.

## Adaptações para LinkedIn e TikTok (correção #3)

`RECOMENDAÇÃO (não aprovada)`. São textos novos e precisam de aprovação do usuário antes de qualquer uso.

Elas mantêm a mensagem-chave de `strategy.md` (a IA lê, resume, classifica a urgência e sugere; o humano revisa e decide) e o mesmo CTA (agendar demonstração). Não acrescentam funções, números, clientes, depoimentos ou claims. Todo o vocabulário vem das legendas já aprovadas.

**`motion-linkedin.txt`**
- Gancho: o próprio gancho do vídeo ("Chamado urgente no fim da fila.") e o convite para ver o que vem depois. O vídeo paga a promessa na cena 3. No feed do LinkedIn o vídeo começa sem som, e a primeira linha repete o que está na tela.
- Precisa ser diferente do post do carrossel, que sai no mesmo canal no mesmo D0. Por isso não usa a lista 1-2-3, a pergunta aos líderes nem a palavra "hoje". O texto é mais curto, para não competir com o vídeo.
- Link no primeiro comentário, como no carrossel (RECOMENDAÇÃO). 3 hashtags (teto do estúdio para o LinkedIn). "CX" só aparece em hashtag.

**`motion-tiktok.txt`**
- Primeira linha começa com a palavra-chave "Atendimento ao cliente", para a busca do TikTok (`documentacao/formatos-redes-sociais.md`). Em seguida vem uma pergunta curta que o vídeo responde.
- Não diz "lançamento": no TikTok o motion é sustentação (D+1 a D+14, strategy.md). É a legenda mais curta do pacote.
- CTA: "link do perfil". HIPÓTESE: o link clicável no perfil do TikTok depende do tipo e dos requisitos da conta. Conferir no app. Se a conta não tiver link no perfil, o CD decide a rota (não inventar URL).
- 4 hashtags (faixa de 3 a 5 do estúdio). #IA entrou no lugar de #CX, termo de nicho que provavelmente não tem busca no TikTok (HIPÓTESE). Conferir o volume das tags no app.

## Legendas de tela (SRT)

- **Atualização (Creative Director, 2026-12-08):** a v02 do motion (16,2 s) só mudou o encerramento. `motion-vertical-v02.srt` tem o CTA de 13,0 a 16,2 s e "Pulso IA, da DemoTech." sozinho de 12,7 a 13,0 s; as legendas 1–5 são idênticas às da v01. O texto abaixo descreve o arquivo original (v01).
- **Os tempos são da v01** (`motion-vertical-v01.mp4`, 15,7 s, `criacao/storyboard-motion-vertical.md`). **Devem ser conferidos se a duração ou o tempo das cenas mudar**, por exemplo na correção #4 do QA (tempo do CTA), que pode antecipar o CTA ou alongar o quadro final.
- Tempos aproximados, pelos limites de cena do storyboard: 0,0–2,5 · 2,5–5,8 · 5,8–8,2 · 8,2–10,2 · 10,2–12,7 · 12,7–15,7 s. No encerramento a legenda segue as entradas do storyboard: "Pulso IA, da DemoTech." a partir de 12,7 s e o CTA somado a partir de 13,15 s.
- Só entram os títulos de cena do roteiro. O texto ilustrativo da interface (tiras, resumos, rascunho) fica fora. A correção #1 do QA (rascunho do motion) não afeta o SRT.
- O vídeo já tem o texto queimado na tela. Antes de subir o SRT, conferir no preview de cada plataforma se a legenda cobre o texto da peça ou o duplica. Se cobrir, avaliar não usar o SRT ou usá-lo só como recurso de acessibilidade onde a plataforma permitir ocultar a legenda. O suporte a upload de SRT varia por plataforma e deve ser conferido no app (HIPÓTESE, não verificado nesta data).
- Codificação UTF-8, uma ou duas linhas por legenda, no máximo 36 caracteres por linha.
