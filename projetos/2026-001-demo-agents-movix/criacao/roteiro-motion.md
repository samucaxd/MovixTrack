# Roteiro — Motion "Do pedido à aprovação"

## Histórico de versões

| Versão | Data | O que mudou | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Versão inicial (91 palavras; 85 na versão sem CTA) | — |
| v02 | 2026-12-08 | **Cena 2, cartela do diretor:** "Um diretor recebe o pedido" → "Um diretor de IA recebe o pedido" (5 → 7 palavras; o rótulo "Agente de IA" continua). Tempo pedido ao motion-director: mínimo de 2,6 s pela regra do storyboard (0,5 s + 0,3 s/palavra); o tempo da v01 (8,75–11,4 s = 2,65 s) atende só no limite. Recomendado: 8,6–11,6 s (3,0 s, ≈ 2,3 palavras/s) e a cartela seguinte, "e pergunta o que falta.", em 11,7–14,0 s (2,3 s; mínimo 2,0 s). | QA ciclo 1, item 4 |
| v02 | 2026-12-08 | **Cena 3, fase Criar: nova cartela** "Texto e visual, ao mesmo tempo." (6 palavras; mínimo 2,3 s). Entra no intervalo sem frase da v01 (21,8–26,6 s), depois de "3 Criar" (22,0 s), e precisa ficar na tela junto com os cartões "Texto" e "Visual" (23,75–25,5 s na v01). Recomendado: ≈ 22,3–25,9 s (3,6 s). Se o motion-director tirar tempo desse intervalo para a cena 5 (QA item 3), a cartela continua com pelo menos 2,3 s. Os rótulos "Texto" e "Visual" continuam. | QA ciclo 1, item 2 |
| v02 | 2026-12-08 | Contagens atualizadas: **99 palavras** (antes 91); **93** na versão sem CTA (antes 85); média ≈ 2,15 palavras/s em 46 s. Atualizados também "Regras de leitura", o bloco "Texto na tela, em sequência" e o "Passe de estilo". Nenhum número, claim ou termo técnico novo. | — |
| v03 | 2026-12-08 | **Cena 2, balão do pedido:** v02 era **"Quero um post de boas-vindas."** (5 palavras). Passa a ser **"Quero um carrossel do Movix Track no Instagram. Até sexta."** (10 palavras), versão curta do novo pedido da lâmina 6 do carrossel (`criacao/copy.md` v03). Selo "Exemplo ilustrativo" mantido. Leitura mínima (0,5 s + 0,3 s/palavra): **3,5 s** só o balão; **4,1 s** contando o selo, como o storyboard conta (v02 em tela: 5,3–8,5 s = 3,2 s, insuficiente). Recomendação de tempo ao motion-director: ver cena 2. Nenhuma outra cartela muda. | Pedido do usuário (rodada v03); decisão do CD ([ES]) |
| v03 | 2026-12-08 | Contagens: **104 palavras** (v02: 99); **98** sem CTA (v02: 93); cena 2 = 28 (v02: 23). "Regras de leitura" ganha a exceção do balão (até 10 palavras, por ser mensagem de exemplo). Atualizados também o bloco "Texto na tela, em sequência", a "Verificação de fatos" (v02: linha "'Quero um post de boas-vindas.' · Exemplo ilustrativo, identificado na tela · [ES]"), a lista de ausentes (v02: "produto Movix Track" sem ressalva), o "Passe de estilo" e a dúvida 1 (resolvida). | — |

> Projeto: `2026-001-demo-agents-movix` · Agente: copywriter · Skills: `redacao-publicitaria`, `hook-writer`, `short-form-video-script` (base de roteiro sem som) · Data: 2026-12-08 · Versão: **v03** (v01 e v02 registradas no histórico acima)
> Versão vertical 9:16: `criacao/roteiro-motion-vertical.md` (mesmo texto, quebras para coluna estreita)
> Formato: MP4 16:9, 1920×1080 (`video-horizontal-1080p`) · Duração-alvo: ~46 s · **Sem áudio** (sem locução, sem trilha): todo o entendimento vem do texto na tela.
> Tom de voz: **PROVISÓRIO** (`marca/tom-de-voz.md`). Texto = **RECOMENDAÇÃO (voz não aprovada)**.
> Fontes: [RS] `estrategia/research.md` · [ST] `estrategia/strategy.md` (arco de 6 cenas) · [ES] `estado.md` · Copy do carrossel e legendas: `criacao/copy.md`

## Ideia do vídeo em uma linha

Um pedido entra, um diretor de IA organiza a equipe, a revisão filtra, e a peça volta para a única pessoa da história, que decide.

## Abertura (hook) — 3 variações

| # | Mecanismo | Texto | Recomendado |
|---|---|---|---|
| A | Pergunta | Do pedido à peça pronta, o que acontece? | **Sim** |
| B | Contraste | Uma pessoa pede. Uma equipe de IA trabalha. | |
| C | Promessa | Como funciona um estúdio feito de agentes de IA | |

Justificativa: A abre o percurso que o vídeo inteiro responde, então o hook é verdadeiro e o vídeo é a resposta. É a pergunta prevista em [ST] (cena 1) e cabe em uma cartela de 8 palavras. B entrega cedo demais o contraste que deve fechar o vídeo ("a única pessoa nesta história é você"). C é mais genérica e já é o ângulo do carrossel.

## Regras de leitura usadas

- Teto de ~3 palavras por segundo (regra da skill `redacao-publicitaria`); aqui a média fica em ~2 palavras/s, porque o público é leigo e não há narração.
- No máximo 8 palavras por cartela; uma ideia por cartela. **Exceção (v03):** o balão do pedido, que é uma mensagem de exemplo e não uma frase do narrador, tem até 10 palavras e fica na tela pelo menos o mínimo calculado (0,5 s + 0,3 s/palavra, selo incluído = 4,1 s).
- Cada cartela fica na tela pelo menos 2 s; a última imagem (logo) fica parada pelo menos 2 s.
- O indicador de fases (1 Entender · 2 Planejar · 3 Criar · 4 Revisar) mostra só o rótulo da fase ativa, para não somar leitura. Os nomes são os mesmos do carrossel (`criacao/copy.md`).
- O diretor é dito "de IA" em texto grande na própria cartela em que aparece ("Um diretor de IA recebe o pedido") e no rótulo colado a ele ("Agente de IA"). A única pessoa é quem pede ([ES]).
- Números: só os da ordem das fases (1 a 4). Nenhum número de nota, prazo, tempo ou volume ([ST]).

## Roteiro cena a cena

Tempos são indicativos; o ajuste fino é do motion-director, desde que respeite os mínimos de leitura acima.

| Cena | Tempo | Texto na tela (na ordem em que aparece) | Palavras | Ação / ideia visual (alto nível) |
|---|---|---|---|---|
| 1 · Abertura | 0:00–0:05 | **Sobretítulo (0:00,5–0:05):** Estúdio criativo da Movix<br>**Cartela (0:01–0:05):** Do pedido à peça pronta, o que acontece? | 4 + 8 = **12** | Tela limpa, muito respiro. A pergunta sozinha. Sugestão: um ponto de partida (o pedido) e um ponto de chegada (a peça), com o espaço vazio entre eles, que o vídeo vai preencher. |
| 2 · O pedido chega ao diretor | 0:05–0:14 | **Indicador:** 1 Entender<br>**Balão de mensagem, junto a um ícone de pessoa (v03: mínimo 4,1 s; recomendado ≈ 0:05,2–0:09,3):** "Quero um carrossel do Movix Track no Instagram. Até sexta." + selo **Exemplo ilustrativo** *(v03; v02: "Quero um post de boas-vindas.")*<br>**Cartela (0:08,6–0:11,6; v03 recomendado ≈ 0:09,4–0:12,4):** Um diretor de IA recebe o pedido *(v02)*<br>**Rótulo colado ao diretor (0:08,5–0:14):** Agente de IA<br>**Cartela (0:11,7–0:14; v03 recomendado ≈ 0:12,5–0:14,8):** e pergunta o que falta. | 1 + 10 + 2 + 7 + 3 + 5 = **28** (v02: 23) | **Tempo (v03, recomendação ao motion-director):** o balão precisa de ~0,9 s a mais que na v02. Sugestão: empurrar as duas cartelas seguintes ~0,8 s e tirar esse tempo do começo da cena 3 ("Ele escolhe quem participa." tem 3,15 s em tela e mínimo de 2 s). Duração total não muda. Se não houver folga, usar o balão de 8 palavras "Carrossel do Movix Track no Instagram, até sexta." (mínimo 3,5 s com selo). A pessoa (único elemento "humano" do vídeo) envia o pedido; o balão viaja até o diretor. O rótulo "Agente de IA" não pode sair de cena antes de ser lido. Na última cartela, poucas perguntas voltam para a pessoa e ela responde (ideia de troca curta, sem números na tela). O selo "Exemplo ilustrativo" precisa ser legível, não microtexto de rodapé. |
| 3 · A equipe entra em cena | 0:14–0:26 | **Cartela (0:14–0:17):** Ele escolhe quem participa.<br>**Rótulos dos grupos (acendem 0:16–0:19):** Estratégia · Criação · Produção<br>**Cartela (0:18–0:22):** Especialistas de IA, cada um com uma função.<br>**Indicador:** 2 Planejar (≈0:19) → 3 Criar (≈0:22)<br>**Cartela (≈0:22,3–0:25,9, mínimo 2,3 s, junto com os cartões):** Texto e visual, ao mesmo tempo. *(v02)*<br>**Rótulos em dois cartões que se montam ao mesmo tempo (0:22–0:26):** Texto · Visual | 4 + 3 + 8 + 1 + 1 + 6 + 2 = **25** | O diretor distribui o trabalho: linhas saem dele para os grupos que ele escolheu. Um quarto grupo (Qualidade) aparece apagado, esperando a vez. Na fase "Criar", dois cartões ("Texto" e "Visual") se constroem lado a lado, ao mesmo tempo (paralelismo, [ST]). Sem nomes individuais de cargos ([ST]). |
| 4 · A revisão | 0:26–0:33 | **Indicador:** 4 Revisar<br>**Rótulo do grupo (acende 0:26):** Qualidade<br>**Cartela (0:26,5–0:29,5):** Um revisor confere tudo.<br>**Cartela (0:29,5–0:33):** Se precisar, quem fez corrige. | 1 + 1 + 4 + 5 = **11** | O grupo Qualidade, apagado na cena 3, acende. As peças passam por um ponto de conferência. Uma delas volta para quem a fez e retorna aprovada (vai e volta curto, sem drama, sem ícone de erro vermelho). Sem nota nem número de rodadas na tela ([ST]). |
| 5 · A decisão é sua | 0:33–0:41 | **Cartela (0:33–0:36,5):** A única pessoa nesta história é você.<br>**Cartela + dois botões (0:36,5–0:38,5):** E decide: [Aprovar] [Pedir ajuste]<br>**Cartela (0:38,5–0:41):** Publicar? Só com sua autorização. | 7 + 2 + 3 + 5 = **17** | A peça volta para a pessoa da cena 2 (mesmo ícone, mesma posição: o ciclo se fecha). Todos os outros elementos recuam; só a pessoa fica em destaque. Os botões parecem interface limpa; "Aprovar" recebe o toque. Na última cartela, nada sai da tela para "fora" (nenhuma rede, nenhum envio) sem o gesto da pessoa. |
| 6 · Assinatura | 0:41–0:46 | **Cartela (0:41–0:43,5):** A palavra final é sua.<br>**Logo oficial + CTA (0:43,5–0:46, imagem parada):** Passo a passo completo no carrossel. | 5 + 6 = **11** | Fecha na ideia central. Logo oficial da Movix Track (`marca/logotipos/movix-track/`, versão conforme a cor do fundo: `logo-branco.png` em fundo escuro, `logo-preto.png` em fundo claro), sem redesenhar nem recolorir ([BR] seção 5). Sem tagline ([ES]). Última imagem parada por pelo menos 2 s. |
| **Total** | **~46 s** | | **104 palavras** (v02: 99; v01: 91) | Média ≈ 2,26 palavras/s em 46 s (≈ 2,2 nos 47,2 s da v02 renderizada) |

## Versões de assinatura (cena 6)

| Destino | Texto na cena 6 | Palavras no vídeo |
|---|---|---|
| LinkedIn (post nativo) | A palavra final é sua. + logo + "Passo a passo completo no carrossel." | 104 (v02: 99; v01: 91) |
| Site, YouTube e apresentações | A palavra final é sua. + logo (sem CTA de ação, [ST]) | 98 (v02: 93; v01: 85) |

Na versão sem CTA, manter o tempo da cena 6 e deixar o logo mais tempo parado. Se o carrossel não tiver sido publicado quando o motion sair no LinkedIn, usar também a versão sem CTA.

## Texto na tela, em sequência (para revisão de leitura)

```
Estúdio criativo da Movix
Do pedido à peça pronta, o que acontece?

1 Entender
"Quero um carrossel do Movix Track no Instagram. Até sexta."  [Exemplo ilustrativo]
Um diretor de IA recebe o pedido  [Agente de IA]
e pergunta o que falta.

Ele escolhe quem participa.
Estratégia · Criação · Produção
Especialistas de IA, cada um com uma função.
2 Planejar
3 Criar
Texto e visual, ao mesmo tempo.
Texto · Visual

4 Revisar
Qualidade
Um revisor confere tudo.
Se precisar, quem fez corrige.

A única pessoa nesta história é você.
E decide: [Aprovar] [Pedir ajuste]
Publicar? Só com sua autorização.

A palavra final é sua.
[logo Movix Track]
Passo a passo completo no carrossel.
```

## Legendas (.srt)

O vídeo não tem fala. Todo o texto já está na tela, então um arquivo `.srt` repetiria o mesmo conteúdo por cima da imagem. Recomendação: **não gerar `.srt`** para este motion; se o Creative Director ou o QA exigirem por acessibilidade, o arquivo deve reproduzir exatamente o bloco acima, com os mesmos tempos. — RECOMENDAÇÃO (não aprovada)

## Verificação de fatos

| Afirmação | Etiqueta | Fonte |
|---|---|---|
| O diretor é um agente de IA e recebe o pedido | CONFIRMADO | [RS] F1 |
| O diretor pergunta o que falta | CONFIRMADO | [RS] F3 |
| O diretor escolhe quem participa | CONFIRMADO | [RS] F1, fatos complementares |
| Especialistas de IA com uma função cada, em grupos (Estratégia, Criação, Produção, Qualidade) | CONFIRMADO | [RS] F1 |
| Texto e visual feitos ao mesmo tempo | CONFIRMADO | [RS] F1, F2 |
| Um revisor confere tudo; quem fez corrige | CONFIRMADO | [RS] F4 |
| A única pessoa é quem pede; ela aprova ou pede ajuste | CONFIRMADO | [RS] F3; [ES] |
| Publicar só com autorização | CONFIRMADO (como regra) | [RS] F5 |
| (v03) "Quero um carrossel do Movix Track no Instagram. Até sexta." | Pedido: **Exemplo ilustrativo**, identificado na tela com selo · "Movix Track" (solução da Movix para o consumidor): CONFIRMADO · canal e prazo: fictícios, parte da ilustração · sem números, promessas, clientes ou "rastreador" | [BR] seção 4; [ES] 2026-12-08 (rodada v03); versão longa em `criacao/copy.md` (lâmina 6) |

Ausentes de propósito: tempo, custo, volume, nota mínima, número de rodadas, "autônomo", "sozinho", afirmações sobre o produto Movix Track (v03: o nome aparece só no pedido ilustrativo, sem dizer o que ele faz), fornecedor da tecnologia, taglines da Movix ([RS] "O que NÃO afirmar"; [ST]).

## Passe de estilo

- [x] Cartelas com no máximo 8 palavras; uma ideia por cartela (v02: a maior nova cartela tem 7). v03: o balão de exemplo tem 10, exceção registrada em "Regras de leitura"
- [x] Média de ~2 palavras/s, abaixo do teto de 3 (v02: ≈ 2,15; v03: ≈ 2,26)
- [x] v03: o pedido do balão é o mesmo da lâmina 6, encurtado; sem números, promessas ou "rastreador"
- [x] Sem jargão; "de IA" dito em texto grande para o diretor ("Um diretor de IA recebe o pedido") e para a equipe ("Especialistas de IA, cada um com uma função")
- [x] v02: a fase Criar tem frase própria ("Texto e visual, ao mesmo tempo."), o mesmo fato da lâmina 4 do carrossel
- [x] Ortografia e regência revisadas ("nesta história", "chega a você", "com sua autorização")
- [x] CTA único (versão LinkedIn) e nenhum CTA nas versões de site e apresentação
- [ ] Teste de leitura com o vídeo animado (motion-director / QA): conferir se cada cartela é lida inteira no tempo previsto

## Dúvidas abertas

1. ~~O exemplo do motion ("post de boas-vindas") é uma versão curta do exemplo do carrossel ("carrossel de boas-vindas para quem chega à equipe"). Os dois falam do mesmo tema; se o Creative Director preferir texto idêntico, usar "Quero um carrossel de boas-vindas." (5 palavras, mesmo tempo).~~ **Resolvida na v03:** o balão é a versão curta do novo pedido da lâmina 6 (decisão do CD: o mesmo exemplo nas três peças).
2. Logo da Movix Track num vídeo sobre o estúdio (ver dúvida 1 em `criacao/copy.md`).
3. Duração de ~46 s: 1 s acima dos ~45 s do briefing, para garantir o tempo de leitura da assinatura. Se 45 s for rígido, encurtar a cena 3 em 1 s (ela tem a menor densidade de texto).
