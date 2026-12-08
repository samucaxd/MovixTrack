# Conceito criativo: lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> **[DADOS DE DEMONSTRAÇÃO]**: DemoTech Soluções e Pulso IA são fictícios. Nenhuma peça deste projeto pode ser publicada.
> Projeto: `2026-001-lancamento-solucao-ia-demo` · Agente: art-director (copy em paralelo com o copywriter) · Data: 2026-12-08
> Status: **RECOMENDAÇÃO (não aprovada)**. A marca não tem identidade visual (`marca/brandbook/02-identidade-visual.md` = PENDENTE), então isto é uma **direção de campanha**, não a identidade oficial da DemoTech.
> Base: `briefing/briefing.md`, `estrategia/strategy.md` (ideia central e 3 pilares), `estrategia/research.md`, `criacao/copy.md` e `criacao/roteiro-motion.md` (copywriter, v01, lidos após a primeira versão deste documento e já incorporados). Sistema visual detalhado: `criacao/art-direction.md` · tokens: `criacao/tokens.css`.

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| **A · Ordem de urgência** | A IA não aparece; aparece o trabalho dela: a fila de chamados se reordena por urgência, e a **única cor viva da campanha pertence à decisão humana**. | preciso, calmo, legível | Design de informação: painéis de embarque e de estação, fichas de triagem, quadros de tarefas, tipografia suíça. Material: papel claro e tinta; era: documental contemporânea | **Escolhido** |
| B · Senha e carimbo | A fila como senha de papel térmico, que a IA reorganiza, e a decisão humana como um carimbo sobre o chamado. | tátil, cotidiano, humano | Senha de atendimento de banco e cartório, papel térmico, carimbo de borracha, prancheta | Descartado |

**Por que A:**

- **Traduz os três pilares em regras visuais, não em enfeite.**
  - *Urgência primeiro*: urgência é **posição** (quanto mais urgente, mais alto na fila), reforçada por um marcador de 3 segmentos e um rótulo em texto. Nunca só cor.
  - *Humano no comando*: o laranja-sinal é reservado à ação humana. A IA trabalha em tinta e papel, de forma neutra.
  - *Ver para crer*: as peças mostram o funcionamento (lê → resume → classifica → sugere → humano decide) com uma interface ilustrativa, sem números.
- **Foge da estética genérica de IA.** Sem cérebro, robô, brilho ou gradiente roxo: o "produto" é uma lista ordenada. Isso também contrasta com a categoria, que vende autonomia (research.md); aqui a IA é discreta e o humano é protagonista.
- **É executável com um único conjunto de componentes** (a "tira de chamado") em HTML/CSS e em HyperFrames, o que garante coerência entre post, carrossel e motion.

**Por que não B:** a senha de papel remete à fila do **cliente final** (banco, varejo), não ao trabalho do time de CX que é o público. Puxa para B2C e para a nostalgia. O carimbo "aprovado" sugere burocracia, o contrário de agilidade. E o território depende de fotografia ou textura de papel que não temos licenciada.

## Conceito escolhido

- **Nome do conceito:** **Fila em ordem.**
- **Ideia:** a fila de suporte, que chega por ordem de chegada, se reorganiza diante dos olhos do público em ordem de urgência. O chamado urgente que estava enterrado sobe para o topo. A IA deixa um **rastro tracejado** (sugestão) e o humano fecha com uma **linha sólida laranja** (decisão).
- **Headline-mãe:** "A IA organiza a fila. Seu time decide." É a headline recomendada pelo copywriter para o post (`criacao/copy.md`, peça 1, variação B), adotada como mãe da campanha. Ainda é RECOMENDAÇÃO (não aprovada). A segunda frase, "Seu time decide.", é a única parte de headline que pode ir em laranja-sinal, porque nomeia a decisão humana.
- **Narrativa:**
  - **Início:** fila por ordem de chegada; um chamado marcado URGENTE aparece perdido perto do fim.
  - **Tensão:** o líder de CX reconhece a cena, porque o urgente está esperando atrás do que pode esperar.
  - **Resolução:** as tiras se reordenam (o urgente sobe), a IA resume e sugere uma resposta em tracejado, e o humano decide: o tracejado vira laranja sólido. CTA: agendar demonstração.
- **Como imagem e texto trabalham juntos:** a imagem prova o que o texto diz. A headline fala de ordem e de decisão humana; a fila ordenada (posição) e o laranja (decisão) mostram isso sem precisar de número ou adjetivo. O texto nunca descreve o que a imagem já mostra: ele nomeia a consequência ("o que importa primeiro", "você decide").
- **Gramática visual (as 3 regras do conceito):**
  1. **Posição = urgência.** De cima para baixo, do mais para o menos urgente. A fila "bagunçada" é a única exceção, e é sempre a cena de antes.
  2. **Tracejado = sugestão da IA.** Tudo o que a IA propõe (resumo, rascunho, nova posição) tem contorno tracejado em tinta.
  3. **Laranja sólido = decisão humana.** O laranja-sinal só aparece onde uma pessoa age: o contorno da tira escolhida, o selo "Seu time decide" e o fundo do encerramento. Nenhum outro uso.
- **Por que é da marca e memorável:** a regra "o laranja é do humano" é simples de repetir e vira assinatura de campanha (e, se aprovada, semente de identidade). A cena "o urgente sobe" é reconhecível em 1 segundo por qualquer pessoa que já gerenciou uma fila, inclusive com o som desligado.
- **CTA:** agendar demonstração (único, conforme a estratégia). Sempre em texto, nunca só em ícone.

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| **1 · Post de lançamento** (Instagram feed) | Fundo **papel**. Headline no terço superior. Embaixo, 5 tiras já em ordem de urgência. A primeira tem contorno laranja sólido e o selo "Seu time decide". No lugar de onde ela veio (4ª posição) fica o **rastro**: contorno tracejado vazio ligado ao topo por uma seta vertical desenhada. É o "antes e depois" num quadro estático. Rodapé: "DemoTech · Pulso IA" + CTA para o link da bio + "Interface ilustrativa". | `instagram-feed-retrato` 1080×1350, PNG | HTML/CSS → Playwright (skill `design-grafico`) |
| **2 · Carrossel "como funciona"** (LinkedIn) | Fundo **papel**, uma etapa por lâmina, sempre com a mesma tira de chamado como personagem. 6 lâminas, conforme a copy: **1 · capa** ("Três passos da IA. Uma decisão sua.": fila por ordem de chegada com o urgente perdido; "Uma decisão sua." em laranja) → **2 · lê e resume** (tira aberta com o texto bruto do chamado, trechos com marca-texto neutro, e embaixo os campos de resumo) → **3 · ordem de urgência** (marcador de 3 segmentos + reordenação com rastro e eixo de urgência) → **4 · sugere** (rascunho em contorno tracejado) → **5 · seu time decide** (o mesmo rascunho, agora com contorno laranja sólido + selo; é a única lâmina de etapa com laranja) → **6 · CTA** (fundo laranja, texto tinta). | `linkedin-documento-retrato` 1080×1350, PDF + PNGs | HTML/CSS → Playwright (skill `design-grafico`) |
| **3 · Motion "fila em ordem"** (Reels / TikTok / LinkedIn) | Fundo **noite** (tela cheia no celular; a interface da plataforma fica mais legível sobre fundo escuro). Segue as 6 cenas de `roteiro-motion.md`: a fila por ordem de chegada já está visível no 1º quadro, com o urgente no fim → o texto bruto de cada tira vira resumo (lê e resume) → as tiras se reordenam e o **mesmo** chamado da cena 1 sobe ao topo → a tira do topo cresce e vira o cartão com a resposta sugerida tracejada → o time decide (o contorno fica laranja sólido) → o laranja **inunda a tela** e vira o encerramento com o CTA. Silencioso, legível sem som. | `instagram-reels` 1080×1920, MP4 ~15 s, 30 fps | HyperFrames + GSAP (skill `motion-design`) |

Elementos obrigatórios em todas as peças: "DemoTech" em texto (não há logo), nome "Pulso IA", CTA "agendar demonstração", rótulo "Interface ilustrativa" quando houver interface simulada (o produto é fictício e não há tela real), nenhum número, cliente ou depoimento.

## Conceito de movimento

- **Ritmo (3 palavras):** espera, ordem, decisão.
- **Linguagem de movimento:**
  - O único movimento contínuo do filme é **o trabalho da fila**: tiras que se reordenam na vertical com desfoque de movimento vertical, todas com a mesma curva de ida e volta (`power2.inOut`), em cascata.
  - Textos chegam (desfoque → nítido, palavra por palavra) e **ficam parados** até sair. Nada flutua, pulsa ou "respira".
  - A decisão humana é o **único momento autoral**: o contorno tracejado se fecha em laranja sólido (`power4.out`) e o laranja vira o mundo (inundação de cor, `power2.inOut`).
  - Transições com causa: reordenação (dentro da cena), objeto vira mundo (a tira cresce até virar o cartão), inundação de cor (a decisão vira o encerramento) e troca por desfoque para as linhas de texto. São 4 tipos e nenhum crossfade entre mundos.
- **Som:** nenhum. Não há trilha licenciada (briefing), e o filme foi pensado para som desligado: toda a mensagem está no texto da tela e no movimento. Se uma trilha licenciada aparecer depois, a reordenação é o ponto de sincronia natural (corte no compasso).
- **Roteiro de batidas (alinhado às cenas e tempos de `roteiro-motion.md`):** ver `criacao/art-direction.md` › Motion › Roteiro de batidas.
