# Conceito criativo — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Agente: art-director (copy em paralelo com o copywriter) · Skill: `direcao-de-arte` + `impeccable` (modo *Persuade*, crítica da direção) · Data: 2026-12-08
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`
> Base: `briefing/briefing.md`, `estrategia/strategy.md`, `estrategia/research.md`, `estado.md` (Histórico), `marca/brandbook/02-identidade-visual.md`, `marca/brandbook/04-motion-e-3d.md`, `marca/logotipos/LEIAME.md`.
> **Todo este documento é `RECOMENDAÇÃO (não aprovada)`** até o usuário aprovar. As cores, as famílias tipográficas e os logos usados são `CONFIRMADO` (dados do usuário); o modo de usá-los é proposta.
> Os textos citados aqui são **marcadores de posição** para mostrar hierarquia. A copy final é do copywriter (`criacao/copy.md`); onde este documento sugere uma frase, ela vai ao Creative Director como sugestão, não como texto aprovado.

## Histórico de versões

| Versão | Data | O que mudou | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Conceito "O circuito" e desdobramento em carrossel + motion 16:9 | Etapa 3 |
| v03 | 2026-12-08 | Nova peça 3 no desdobramento: **motion vertical 9:16** (mesmo conceito, recomposto em telas empilhadas; o anel abre e fecha o filme). Coerência entre peças passa a valer para as três. Conceito, territórios e crítica sem mudança. Ajustes de layout do carrossel (lâminas 5, 6, 8) e do horizontal em `art-direction.md` §14 | Pedido do usuário (rodada v03) |
| v04 | 2026-12-09 | Conceito sem mudança. No **vertical v02** o anel sai: trilho vertical com "Você" ancorado no topo, estação que troca de conteúdo e indicador de 4 etapas (decisão do CD na crítica Impeccable). O anel continua sendo a imagem do horizontal e do carrossel. As três peças passam a usar um único sistema de componentes (`art-direction.md` §15) e fundo liso, sem brilho | Crítica Impeccable 2026-12-09 [CR] |

## Territórios avaliados

Critérios usados (da estratégia e do briefing): (1) um leigo entende sozinho quem é quem e em que ordem; (2) a pessoa aparece no início e no fim, no comando; (3) fica claro que o diretor também é agente de IA; (4) premium, minimalista, tecnológico; (5) zero leitura de "empresa de rastreamento"; (6) executável em HTML/CSS e HyperFrames + GSAP, sem 3D.

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A · **Elenco da agência** | Cada agente vira um personagem geométrico (um "elenco"), e o pedido passa de mão em mão até voltar para você | Caloroso, narrativo, ilustrado | Ilustração editorial *flat* de livro infantil e de vídeo explicativo; quadro de equipe na parede de uma agência | **Descartado.** Personagens humanizam os agentes. Isso esbarra na regra "não antropomorfizar" (research, "O que NÃO afirmar" 11) e apaga a diferença entre a única pessoa (você) e os agentes. Ilustração de personagem também puxa para o lúdico, longe de Apple/Tesla/Linear, e é a parte mais cara de manter consistente em HTML |
| B · **O circuito** | O pedido sai de você, dá uma volta completa por uma equipe coordenada por um diretor no centro, ganha forma a cada parada e **volta para as suas mãos** para você decidir | Preciso, calmo, legível | Diagramas de sistema e sinalização de transporte suíça (linha única, estações numeradas, nada decorativo); telas escuras de produto premium; a peça como objeto de papel que ganha forma | **Escolhido** (justificativa abaixo) |
| C · **Painel do projeto** | O processo mostrado como a tela de um software: colunas de status, cartões de tarefa, selos "Em revisão" e "Aprovado" | Funcional, denso, nativo-digital | Ferramentas de gestão de projeto (quadros kanban), a precisão de interface do Linear | **Descartado.** Para leigos, interface de software comunica "preciso aprender a usar isso" e é cheia de texto pequeno, ilegível no celular e no vídeo. "Painel de monitoramento" é justamente o imaginário de plataforma de rastreamento que a marca quer evitar. E é a estética genérica de SaaS, intercambiável com qualquer produto |

### Por que o território B

1. **O desenho é a explicação** (método de vídeo explicativo da `hyperframes`, `types/explainer.md`): um anel só, com a pessoa no ponto de partida e de chegada, mostra sem legenda que **começa e termina em você**. Isso é a mensagem de apoio 3 da estratégia ("nada sai sem você") transformada em forma.
2. **O diretor no centro** do anel, ligado a cada etapa, mostra a mensagem de apoio 1 ("um único contato que distribui o trabalho") sem precisar de organograma.
3. **Uma gramática de forma separa pessoa de agente** (ver `art-direction.md`, "Componentes"): só a pessoa tem silhueta humana e a cor teal; todo agente, **inclusive o diretor**, é o mesmo bloco quadrado azul. O leigo vê que o diretor "é um deles", e não um humano.
4. **A peça que ganha forma** (um cartão de papel que viaja pelo anel e muda a cada etapa) é o "exemplo trabalhado" que dá concretude para leigos, e substitui o "ponto que anda no mapa", que seria a imagem clássica de rastreamento.
5. **Premium por subtração:** fundo azul-noite, uma linha, poucos objetos, muito espaço, movimento lento. É Apple/Tesla/Linear no **método** (restrição, precisão, luz controlada), não na aparência.
6. **Controle, a essência Movix, fica no tom e na cor:** o teal da marca é reservado para você e para a sua decisão. A ponte com a marca é visual, sem citar o produto.

Risco do território B e como o sistema evita: linha + objeto em movimento pode lembrar rota e GPS. Por isso: (a) **sem mapa, sem pino, sem radar, sem textura de rua**; (b) o caminho é um anel geométrico fechado, não uma estrada; (c) o que viaja é **um cartão de papel** (a peça), nunca um ponto ou um veículo; (d) não há ondas concêntricas nem "pulsos" de localização.

## Conceito escolhido

- **Nome do conceito:** **O circuito: começa em você, termina em você.** (nome interno de trabalho; não é headline)
- **Ideia:** um anel fechado é o caminho de todo pedido. Você está no topo, onde ele começa e termina. No centro está o Diretor Criativo, agente de IA, que distribui o trabalho para as 4 etapas ao redor. O pedido viaja como um cartão de papel que ganha forma a cada etapa e volta para você aprovar.
- **Headline-mãe:** **do copywriter.** Sugestão de direção, para o Creative Director avaliar, sem valor de copy aprovada: a headline deve nomear o trajeto e o controle (ex. de *registro*, não de texto: "do seu pedido à sua aprovação"). O par "Começa em você. Termina em você." pode servir de frase de fechamento, se o copywriter aprovar. Ele **não** repete o padrão sintático das taglines da Movix ("Seu ___. Seu controle."), proibido pela estratégia.
- **Narrativa:**
  - **Início:** você e um pedido em linguagem comum. Só você em tela, em teal.
  - **Tensão:** "e aí, o que acontece lá dentro?". O pedido entra no circuito: o diretor (agente) o recebe, faz poucas perguntas, e a equipe trabalha etapa por etapa (texto e visual em paralelo). A revisão faz o cartão dar uma volta curta de correção.
  - **Resolução:** o cartão, agora uma peça pronta, volta ao topo do anel, para você. Você aprova. O botão "Publicar" continua apagado, porque publicar é outro pedido seu.
- **Como imagem e texto trabalham juntos:** o diagrama carrega a estrutura (quem, ordem, onde você entra). O texto nomeia **cada parte em cima da própria parte** (rótulo encostado no objeto, sem legenda separada) e uma frase curta por tela diz o sentido. A imagem nunca ilustra o texto; ela **é** a explicação, e o texto a lê junto com a pessoa.
- **Por que é da marca e memorável:** o anel com a pessoa no ponto de partida e de chegada é uma imagem única e fácil de lembrar. Funciona como "a figura do estúdio Movix" e se repete igual nas duas peças. A paleta Movix ganha papéis com sentido: azul = a equipe de IA, teal = você e a sua decisão. O resultado é premium e silencioso, sem efeitos de "IA".
- **CTA:** da estratégia (carrossel: comentar uma dúvida, secundário: salvar; motion no LinkedIn: indicar o carrossel). Visualmente, o CTA do carrossel é uma linha de texto na lâmina final, **sem botão falso**. O único "botão" do sistema é a pílula "Publicar", que aparece **apagada** de propósito.

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| 1 · Carrossel PDF LinkedIn (8 lâminas, compressível para 6) | O anel é montado aos poucos, uma ideia por lâmina: capa (o anel vazio com você no topo) → a ideia (você ↔ diretor-agente) → a equipe (diretor + 4 camadas) → o caminho (o anel completo com as 4 etapas) → a revisão (zoom na etapa 4) → sua parte (a sua linha teal, 5 passos) → regras da casa → fechamento (o anel completo, você aprovando, "Publicar" apagado). Planta de cada lâmina em `art-direction.md`, "Carrossel" | PDF 1080×1350, 4:5 (`linkedin-documento-retrato`), fundo azul-noite, texto vivo em HTML | HTML/CSS + exportação Playwright (skill `design-grafico`). Estático, com texto vetorial nítido no PDF; não precisa de motion nem de 3D |
| 2 · Motion 16:9 (~45 s, sem áudio) | O mesmo anel em movimento: a câmera começa em você, acompanha o cartão até o diretor, o anel "nasce" do diretor, a câmera percorre as etapas, a revisão gera uma volta curta, o cartão volta ao topo e você aprova. Assinatura com o logo. Linguagem detalhada em `art-direction.md`, "Motion" | MP4 1920×1080 (`video-horizontal-1080p`), 30 fps | HyperFrames + GSAP (skill `motion-design`). É motion 2D vetorial (SVG + HTML), que é o ponto forte da ferramenta. **Blender não se aplica**: nada aqui pede volume, material ou luz física, e 3D encareceria sem ganho de clareza |
| 3 · Motion vertical 9:16 (~45 s, sem áudio) **(novo, v03)** | A mesma história recomposta para a tela em pé: o anel é o **mapa** que abre (capa no quadro 0) e fecha o filme (o pedido volta para você); no meio, a câmera "entra" no mapa e mostra cada parte em tela própria, uma ideia por tela: a equipe (em árvore, sem linhas cruzadas), texto e visual lado a lado, a revisão com a alça de correção. Frase em cima, objeto grande embaixo, tudo na zona segura das redes. Detalhe em `criacao/storyboard-motion-vertical.md` | MP4 1080×1920 (`linkedin-video-vertical`, `instagram-reels`; serve a `tiktok-video`), 30 fps + capa 1080×1920 | HyperFrames + GSAP, mesmos tokens, glifos e logo do horizontal |

Coerência entre as peças (v03: vale também para o vertical, que usa o mesmo anel na abertura e no fechamento): mesmo anel, mesma geometria (as 5 posições a cada 72°), mesmos glifos, mesmos nomes de etapas e camadas, mesma regra de cor (azul = agentes, teal = você). Quem viu o motion reconhece o carrossel como "o mesmo mapa, parado e detalhado".

## Conceito de movimento (vídeo)

- **Ritmo (3 palavras):** sereno, preciso, contínuo.
- **Linguagem de movimento:** **um plano contínuo dentro de um mundo só.** Não há cortes entre "slides": a câmera viaja pelo anel e cada cena nasce de um objeto da cena anterior (o balão vira cartão, o diretor faz o anel crescer, a etapa se abre na equipe). Chegadas lentas e com cauda longa, saídas curtas e limpas; títulos entram, param e ficam **imóveis** até sair. A linha se desenha na velocidade de quem lê. Nada flutua, pulsa ou "respira" em loop. As cinco transições do filme têm causa visível (ver `art-direction.md`, "Motion").
- **Som:** **sem áudio** (HIPÓTESE do briefing: não há trilha licenciada). Toda a informação está na tela; o filme é desenhado para ser entendido no mudo, no celular e em apresentação. Se o usuário quiser trilha depois, ela entra só com licença registrada, e o motion não depende dela.

## Crítica da direção (Impeccable, modo *Persuade*)

Revisão feita **sobre a direção** (não há peça renderizada ainda). A crítica da peça renderizada fica para a produção e para o QA.

| Achado | Risco | Correção já aplicada no sistema |
|---|---|---|
| Diagrama de processo tende a virar "4 cartões iguais em linha" ou "ícones em círculos" (marcas de peça gerada) | Genérico, intercambiável | As etapas são **estações em um anel**, não cartões; os agentes são blocos quadrados com glifo próprio; nada de ícone dentro de círculo como padrão |
| Teal é o acento da marca e tenderia a ser espalhado como "cor bonita" | Acento sem sentido | Teal tem **um papel só**: você e a sua decisão. Proibido em decoração |
| "Tecnológico" costuma virar brilho, gradiente roxo, partículas, circuito impresso | Estética genérica de IA | Proibidos no Faça/Não faça. Luz só como **um** brilho radial azul atrás do diretor |
| Monoespaçada como fantasia de "técnico" | Tipografia de costume | JetBrains Mono só para **número de etapa, rótulos de sistema e marcações** ("agente de IA", "exemplo ilustrativo") |
| Rótulo pequeno acima de título (*kicker*) | Proibido pela Impeccable | Não há *kicker*. O título fala sozinho; rótulos ficam **nos objetos** |
| Excesso de elementos na lâmina da equipe (9 agentes) | Carga cognitiva | 4 grupos (camadas) com no máximo 3 itens cada; diretor separado acima. Nenhuma tela do motion mostra mais de 4 grupos nomeados |
| Vídeo 16:9 visto no celular dentro do feed (~390 px de largura) | Texto ilegível | No motion, rótulo essencial ≥ 48 px a 1920 (≈ 10 px no celular), marcação mono ≥ 40 px, frase principal ≥ 72 px; até 10 palavras por tela |
| Pessoa daltônica (azul × teal) | Cor como único código | Pessoa e agente diferem **por forma** (silhueta × bloco quadrado) e por **rótulo**, não só por cor |
