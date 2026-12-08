# Storyboard — Motion "Do pedido à aprovação"

> Projeto: `2026-001-demo-agents-movix` · Agente: motion-director · Skills: `motion-design`, `hyperframes`, `hyperframes-cli`, `producao-de-video` · Data: 2026-12-08 · Versão: **v02** (v01 registrada no histórico, no fim do arquivo)
> Duração total: **47,2 s** (v01: 46,0 s) · Formato: `video-horizontal-1080p` (1920×1080, 16:9) · FPS: 30 · Trilha: **nenhuma** (sem áudio, decisão do briefing; sem BPM)
> Base: `criacao/roteiro-motion.md` **v02** (texto literal e tempos), `criacao/copy.md`, `criacao/creative-concept.md` (conceito "O circuito"), `criacao/art-direction.md` §2, §3, §4, §5, §6, §8, `criacao/tokens.css`, `production-plan.md`.
> Fonte editável: `producao/arquivos-fonte/motion/motion-horizontal/` (HyperFrames 0.10.23 + GSAP 3.15.0 local, MotionPathPlugin do mesmo pacote). Fonte da v01 preservada em `producao/arquivos-fonte/motion/_versoes/motion-horizontal-v01/`.
> Status: **RECOMENDAÇÃO (não aprovada)** até a aprovação do usuário. O texto na tela é o do roteiro (voz PROVISÓRIA).

## Ideia de movimento

Um plano contínuo dentro de um mundo só: o anel sobre azul-noite. A câmera (o `transform` do contêiner `#c-mundo`) começa perto de você, desce até o diretor, abre para o anel inteiro, aproxima a revisão e volta para você. Cada cena nasce de um objeto da anterior: o balão vira o cartão, o diretor faz o anel nascer, o cartão se divide em Texto e Visual e volta a ser uma peça, a peça volta para a pessoa. Ritmo: **sereno, preciso, contínuo**. Títulos pousam e ficam imóveis; nada flutua, pulsa ou gira em loop.

## Geometria (mundo 1920×1080, câmera em escala 1)

| Elemento | Posição / medida (v02) |
|---|---|
| Anel | centro (1240, 540), raio 260, traço 5 px; interrompido ±11° em volta dos nós e ±22° em volta da pessoa |
| Você (0°) | figura `voce` 132 px em (1240, 280), teal; rótulos "Você" (**56 px**) e `PESSOA` (mono **48 px**) à direita |
| Nós 1–4 (72°, 144°, 216°, 288°) | (1487, 460) · (1393, 750) · (1087, 750) · (993, 460); círculo 64 px, número mono 40 px |
| Diretor | bloco 168 px (raio 44) no centro + anel externo a 10 px + brilho radial 600 px; `AGENTE DE IA` mono **52 px** abaixo (espaçamento 0) |
| Grupos (sem nomes de cargo) | Qualidade (acima à esquerda do nó 4) · Produção e Criação (abaixo do nó 3) · Estratégia (abaixo do nó 2). Nome **56 px** + blocos de 72 px com glifo 44 px |
| Coluna de texto (tela) | x 192–892, centrada em y 540; cartelas em Inter Display 600 72 px (abertura 88 px). Exceção: "Texto e visual, ao mesmo tempo." ancorada no topo (y 330) |
| Cartões Texto/Visual (fase Criar) | **200×250** em (192, 530) e (424, 530); rótulos "Texto"/"Visual" **56 px** em y 792 |
| Indicador de fases (tela) | nó **72 px** (número 44 px) + nome **60 px** em x 160, y 108 |

Câmeras: **C1** abertura (escala 1,333, pessoa em ~1300, 470) · **C2** você + diretor (1,15) · **C3** anel inteiro (1,0) · **C4** revisão (1,06) · **C5** a decisão (1,15, foco no alto do anel). Movimentos de câmera: 1,2–1,4 s, `power2.inOut`.

## Plano de cenas

| Cena | Início–fim (s) | Duração | Descrição visual | Câmera | Elementos animados | Técnica | Transição de saída | Áudio | Texto na tela (literal) |
|---|---|---|---|---|---|---|---|---|---|
| 1 · Abertura | 0,0–5,0 | 5,0 | Fundo azul-noite, muito respiro. Só a pessoa (teal) à direita; a pergunta à esquerda. Primeiro quadro já mostra a figura (desfocada), para a miniatura não ficar vazia | C1 parada; 4,6–5,8 desce para C2 | Figura: desfoque 10→0 e opacidade 0,3→1 (0,9 s `expo.out`). Rótulos junto com a figura | Kinetic type palavra a palavra (desfoque 6→0, 0,13 s, 67 ms entre palavras); a linha de contexto entra inteira (variação permitida) | Troca com desfoque no mesmo palco (texto sai em 0,2 s) + câmera desce | — | Linha de contexto (0,5–5): "Estúdio criativo da Movix" · Cartela (1,0–5): "Do pedido / à peça pronta, / o que acontece?" |
| 2 · O pedido chega ao diretor | 5,0–14,0 | 9,0 | O balão de papel sai da pessoa com o pedido e a marcação ao lado. O balão viaja até o centro e vira um cartão pequeno; o diretor (bloco azul, o mesmo dos agentes, maior) acende com o brilho e o rótulo `AGENTE DE IA`. Duas pílulas de papel (76×32) sobem do diretor para a pessoa (perguntas, 11,9 e 12,2 s) e duas descem com ponto teal (respostas, 12,9 e 13,2 s) | C2 parada | Balão: escala 0,35→1 a partir da pessoa (0,8 s `expo.out`). Viagem 8,45–9,3 s (`power2.inOut`, desfoque até 6 px no meio). Diretor 8,55 s (escala 0,88→1), anel externo 8,75 s, rótulo 8,6 s | Levar junto (carry across); pílulas em `power2.inOut` 0,6 s | Câmera abre para C3 (o objeto vira o mundo) | — | Indicador: "1 Entender" (5,2) · Balão (5,3–8,5): "Quero um post de boas-vindas." + `EXEMPLO ILUSTRATIVO` (mono 48 px na tela) · Cartela (**8,6–11,6**): "Um diretor de IA / recebe o pedido" *(v02)* · Rótulo do diretor (8,6–33,0): `AGENTE DE IA` · Cartela (**11,7–14,0**): "e pergunta / o que falta." |
| 3 · A equipe entra em cena | 14,0–26,0 | 12,0 | O anel nasce do diretor, a partir do topo, sentido horário (o trecho que sai de você é teal). O cartão vai para o nó 1. Os quatro grupos aparecem apagados; raios tracejados saem do diretor para Estratégia, Criação e Produção, que acendem; Qualidade fica apagada, esperando. Fase 2: o cartão percorre o trecho até o nó 2 e ganha linhas de plano. Fase 3: o cartão chega ao nó 3 e se divide em dois cartões ("Texto" e "Visual") que se montam **ao mesmo tempo** na coluna esquerda, **abaixo** da nova cartela, e depois voltam ao anel como uma peça 4:5 | C2→C3 (14,0–15,2) | Anel: 5 trechos de 0,5 s (`sine.inOut`, `stroke-dashoffset`). Nós entram com o traço (escala 0,6→1). Raios via máscara (0,5 s). Trechos percorridos acendem em azul em sincronia com o cartão (MotionPath no arco, `power2.inOut`, 1,6 s e 1,2 s). Cartões: voo 23,2–23,95 s; montagem 23,95–25,4 s; voltam 25,4–26,05 s | O objeto vira o mundo; câmera pelo anel; carry across (o cartão se divide e se junta) | Câmera aproxima a revisão (C4) | — | Cartela (14,4–17,55): "Ele escolhe / quem participa." · Rótulos dos grupos (acendem 16,8–17,2): Estratégia · Criação · Produção (Qualidade apagada) · Cartela (17,8–21,85): "Especialistas de IA, / cada um com / uma função." · Indicador: "2 Planejar" (19,0) → "3 Criar" (22,0) · Cartela (**22,3–25,9**, nova na v02): "Texto e visual, / ao mesmo tempo." · Rótulos dos cartões (23,75–25,5): Texto · Visual |
| 4 · A revisão | 26,0–33,0 | 7,0 | Qualidade acende (raio do diretor). O cartão vai do nó 3 ao nó 4; as cantoneiras do revisor se fecham sobre ele. Uma alça tracejada com o glifo `volta` leva o cartão até a equipe de Criação ("quem fez", blocos destacados) e de volta; as cantoneiras fecham de novo e o cartão recebe o check (teal escurecido sobre papel). Sem vermelho, sem ícone de erro, sem número de rodadas | C3→C4 (26,0–27,2) | Cantoneiras: escala 1,35→1 (0,6 s `expo.out`). Alça: traço via máscara (0,6 s). Viagem de ida e volta pela alça (1,0 s cada) | Câmera pelo anel; troca com desfoque no mesmo palco | Câmera sobe para C5 | — | Indicador: "4 Revisar" (26,0) · Rótulo do grupo (acende 26,4): Qualidade · Cartela (26,6–29,4): "Um revisor / confere tudo." · Cartela (29,55–32,95): "Se precisar, / quem fez corrige." |
| 5 · A decisão é sua | 33,0–42,45 | 9,45 | Todo o resto recua (grupos e rótulos somem; diretor, nós e trechos azuis a 28%). O cartão percorre o último trecho e chega à pessoa (mesma figura e posição da cena 1: o ciclo fecha); o trecho vira teal. "Aprovar" recebe o toque (preenche teal); o selo de aprovado encosta na figura. A pílula "Publicar" aparece apagada ao lado do cartão e continua apagada: nada sai da tela | C4→C5 (33,0–34,4); C5→C3 (**39,9–41,1**): a câmera recua e mostra o anel inteiro uma vez | Viagem final 1,5 s; cartão cresce para 1,3× ao chegar. Inundação de cor 0,4 s (`power2.inOut`). Botões 36,7 s. Toque (**38,3–38,65**): escala 0,96→1 + preenchimento 0,25 s. Selo (**38,55**): `back.out(1.2)` (única mola do filme) | Inundação de cor; troca com desfoque | O mundo sai com desfoque (**42,1–42,45 s**, 12 px, `power3.in`) | — | Cartela (33,4–36,45): "A única pessoa / nesta história / é **você**." (você em teal) · Cartela + botões (**36,5–39,7**, +1,2 s): "E decide:" [Aprovar] [Pedir ajuste] · Cartela (**39,85–42,2**): "Publicar? / Só com sua / autorização." · Pílula apagada (**40,1–42,45**): "Publicar" |
| 6 · Assinatura | **42,5–47,2** | 4,7 | Palco limpo. A frase final no centro; depois o logo oficial (`logo-preto.png`, 640 px) e a linha do carrossel abaixo, com respiro de 0,5× a altura do logo. Imagem parada de **45,2 a 47,2 s** | Fixa | Frase palavra a palavra; logo só com opacidade, desfoque 8→0 e escala uniforme 1,03→1 (0,5 s `expo.out`) | Troca com desfoque no mesmo palco | Fim (último quadro parado ≥ 2 s) | — | Cartela (42,5–44,7): "A palavra final é **sua**." (sua em teal) · Logo (**44,7–47,2**) · CTA (**44,8–47,2**, variável `cta`): "Passo a passo completo no carrossel." |

Intervalo 42,45–42,5 s: só o fundo (1–2 quadros), entre a saída do mundo e a frase final; é a troca com desfoque, não um quadro preto.

## Leitura (teste de tempo por cartela)

Regra usada: 0,5 s + 0,3 s por palavra; última frase ≥ 2 s; ≤ 8 palavras por cartela.

| Cartela | Palavras | Mínimo | Em tela (v02) |
|---|---:|---:|---:|
| Do pedido à peça pronta, o que acontece? | 8 | 2,9 s | 4,0 s |
| Estúdio criativo da Movix | 4 | 1,7 s | 4,4 s |
| Quero um post de boas-vindas. + EXEMPLO ILUSTRATIVO | 5 + 2 | 2,6 s | 3,1 s |
| Um diretor de IA recebe o pedido | 7 | 2,6 s | 3,0 s (v01: 2,65 s com 5 palavras) |
| e pergunta o que falta. | 5 | 2,0 s | 2,3 s |
| Ele escolhe quem participa. | 4 | 1,7 s | 3,15 s |
| Especialistas de IA, cada um com uma função. | 8 | 2,9 s | 4,05 s |
| Texto e visual, ao mesmo tempo. *(nova)* | 6 | 2,3 s | 3,6 s |
| Um revisor confere tudo. | 4 | 1,7 s | 2,8 s |
| Se precisar, quem fez corrige. | 5 | 2,0 s | 3,4 s |
| A única pessoa nesta história é você. | 7 | 2,6 s | 3,05 s |
| E decide: Aprovar · Pedir ajuste | 2 + 3 | 2,0 s | **3,2 s** (v01: 2,0 s, no limite) |
| Publicar? Só com sua autorização. | 5 | 2,0 s | 2,35 s |
| A palavra final é sua. | 5 | 2,0 s | 2,2 s |
| Logo + Passo a passo completo no carrossel. | 6 | 2,3 s | 2,4 s (parado 2,0 s) |

Total na tela: **99 palavras** do roteiro (93 na versão sem CTA) + rótulos de interface (ver abaixo) em 47,2 s (≈ 2,1 palavras/s).

## Textos criados na produção (fora do roteiro)

Sem claims; são rótulos de objeto previstos na direção de arte (§6) ou nomes já aprovados na copy. Nenhum texto novo na v02 além do que veio do roteiro v02:

- "Você" e `PESSOA` (rótulos da figura da pessoa, art-direction §6).
- "Publicar" (texto da pílula apagada, art-direction §6).
- Números 1–4 nos nós do anel e no indicador (ordem das fases, permitida pelo roteiro).
- Glifos sem texto nos blocos (Produção inclui o bloco do diretor de vídeo, sem rótulo, conforme "sem nomes individuais de cargos").

## Marcas de sincronia

Sem trilha. Os acentos visuais caem em: 1,0 (pergunta) · 5,3 (balão) · 8,55 (diretor) · 14,25 (anel nasce) · 16,8–17,2 (grupos acendem) · 19,0 / 22,0 / 26,0 (troca de fase) · 23,2 (cartões Texto/Visual) · 27,6 (cantoneiras) · 34,15 (inundação teal) · 38,3 (toque em Aprovar) · 38,55 (selo) · 44,7 (logo). Se entrar trilha licenciada depois, cortar nesses tempos.

## Notas de produção

- **Ferramenta:** HyperFrames 0.10.23 + GSAP 3.15.0 (local, `node_modules/gsap/dist/gsap.min.js` e `MotionPathPlugin.min.js`); FFmpeg só para quadros de inspeção e capa. Blender não se aplica (art-direction §9).
- **Estrutura:** `index.html` (fundo, grão, 2 cenas e a linha de CTA) · `compositions/circuito.html` (0–42,5 s, o mundo contínuo e as cartelas) · `compositions/assinatura.html` (42,5–47,2 s, frase final e logo). O `circuito` fica num arquivo só porque câmera e objetos atravessam todas as cenas 1–5 (o lint avisa "arquivo grande" e "trilha densa"; mantido de propósito).
- **Grão estático:** `assets/textura/grao-512.png` (ruído determinístico, semente fixa, ~2%, art-direction §8) cobre o circuito e fica **abaixo** da assinatura e do CTA, para o H.264 não criar anéis concêntricos no brilho do diretor (o primeiro render mostrou as faixas). Não se move; o logo não recebe textura.
- **Assets:** fontes copiadas para `assets/fontes/` com os textos de licença, declaradas como "MX Display/Texto/Mono" sem `local()`; glifos em `assets/glifos/` (cópia exata de `producao/recursos/glifos/`, usados inline por `<symbol>` para herdar a cor); logo em `assets/logo/logo-preto.png` (arquivo oficial, sem alteração).
- **CTA como variável (v02):** a linha "Passo a passo completo no carrossel." saiu de `assinatura.html` e virou o elemento `#cta` em `index.html`, ligado à variável de composição `cta` (`data-var-text="cta"`; padrão = o texto do roteiro). Para gerar a **versão sem CTA** (site, YouTube, apresentações) sem editar a fonte:
  `npx hyperframes@0.10.23 render -q delivery --variables '{"cta":""}' --strict-variables -o <saida>.mp4`
  O tempo da cena 6 não muda; o logo fica sozinho no centro.
- **Desvios da direção de arte (com motivo):**
  1. Layout espelhado: anel à **direita** (centro 1240, 540; raio 260) e frases à **esquerda**, em vez de anel à esquerda (760, 560; raio 330). Motivo: abaixo e ao lado esquerdo do nó 3 (Criar) precisava caber Produção + Criação e, na fase 3, os dois cartões "Texto" e "Visual"; com o anel à esquerda isso caía fora da área de título.
  2. Blocos de agente com **72 px** (art-direction: 132 px) e diretor com 168 px. Motivo: a cena 3 mostra 8 blocos e 4 grupos ao mesmo tempo com o anel inteiro; 132 px não cabe. Os nomes dos grupos ficam em 56 px (v02).
  3. Anel desenhado em 2,5 s (5 × 0,5 s) quando nasce; o ritmo de "1,4 s por trecho" vale para os trechos **percorridos** pelo cartão (1,0–1,6 s).
  4. "Estúdio criativo da Movix" (sobretítulo no roteiro) aparece **abaixo** da pergunta, em 48 px, para não virar *kicker* (proibido em art-direction §2). Texto e tempos literais.
  5. O diretor tem só o rótulo `AGENTE DE IA` (texto do roteiro), sem "Diretor Criativo": a cartela "Um diretor de IA recebe o pedido" já o nomeia, e o roteiro não prevê outro rótulo.
  6. Raios saem do diretor para os **grupos** (roteiro: "linhas saem dele para os grupos"), não para os nós.
  7. (v02) Duração **47,2 s**, 1,2 s acima dos ~46 s do roteiro: é o tempo extra de "E decide" (QA item 3), dentro do limite de ~48 s autorizado pelo Creative Director. As cenas 1–4 não mudaram de duração; tudo a partir de 39,5 s foi deslocado em +1,2 s.

## Adendo v03 — escala, grade e espaçamento (art-director, 2026-12-08)

> Status: `RECOMENDAÇÃO (não aprovada)`. **Só layout e escala.** Narrativa, cenas, textos, tempos, curvas e tipos de animação seguem a v02 (tabela "Plano de cenas" acima). Onde este adendo diz uma posição, ela substitui a da tabela "Geometria" v02; o resto continua valendo. A v02 renderizada fica preservada em `entrega/finais/motion-horizontal/`.
> Base: frames da v02 extraídos em 2, 7, 12, 16, 20, 24,5, 28, 31, 35, 38,5, 41 e 46 s e protótipo do quadro mais denso (cena 4, anel + 4 grupos + cartela + indicador) renderizado com `tokens.css` a 1920×1080 e reduzido a 390 px de largura (vídeo 16:9 no feed do celular). Arquivos de teste fora do repositório.

### Diagnóstico da v02

1. O desenho (anel de raio 260 + grupos) ocupa ~35% da largura, encostado à direita; a coluna de frases (x 192–892) fica quase vazia na maior parte do tempo.
2. No feed do celular o vídeo aparece com ~390 px de largura (fator ≈ 0,2): blocos de 72 px viram 15 px e glifos de 44 px viram ~9 px; números dos nós (40 px) viram 8 px.
3. Elementos colados: "Qualidade" a ~20 px do anel; Produção, Criação e Estratégia em fila embaixo, com 30–40 px entre nomes; "AGENTE DE IA" encosta no cartão quando ele passa pelo nó 2; "PESSOA" fica sobre a linha do anel na cena 3.
4. O balão do pedido é pequeno (texto ~36 px na tela) e o selo fica solto embaixo.

### Grade v03

| Zona | Medida (tela 1920×1080) | Uso |
|---|---|---|
| Área de título (90%) | x 96–1824, y 60–1020 | **Todo texto** dentro dela (v02 usava x 160–1760, y 108–972: estreito demais) |
| Ação segura (93%) | x 67–1853, y 38–1042 | Linhas e objetos podem ir até aqui; nada além |
| Cantos do player | x < 300 ou x > 1620 com y > 960 | Livres de texto essencial (controles do LinkedIn aparecem ali na pausa) |
| Faixa do indicador | x 96–700, y 60–156 | Indicador de fase: nó 80 px em (136, 108), número mono 44 px; nome Inter 600 64 px a partir de x 196 |
| Coluna de texto | x 96–696 (600 px), y 200–760, frases centradas em y 480 | Cartelas. Exceção da v02 mantida: "Texto e visual, ao mesmo tempo." ancorada no topo (y 200) com os cartões embaixo |
| Diagrama | x 744–1824 | Anel, grupos, pessoa, balão. Folga de 48 px para a coluna de texto |
| Faixa inferior | y 800–1020, x 600–1824 | Produção e Criação (abaixo do nó 3). Não há cartela abaixo de y 760, por isso Produção pode passar por baixo da coluna de texto |

### Escala mínima v03 (valores em px na tela a 1920×1080, depois da câmera)

| Elemento | v02 | **v03** | No celular (×0,2) |
|---|---:|---:|---:|
| Cartela (frase principal) | 72 | **80** (Display 600, lh 1,06, ≤ 3 linhas na coluna de 600 px) | 16 |
| Pergunta de abertura | 88 | **96** | 19 |
| Frase final | 120 | 120 | 24 |
| "Estúdio criativo da Movix" | 48 | 48 (Texto 500, `--cor-texto-2`) | 10 |
| Nome da fase no indicador | 60 | **64** | 13 |
| Nó do indicador / número | 72 / 44 | **80 / 44** | 16 / 9 |
| Nós do anel / número | 64 / 40 | **80 / 44** | 16 / 9 |
| Nome de grupo | 56 | **52** (Texto 600; aceso `--cor-linha`, apagado `--cor-linha-inativa` a 3,28:1, permitido por ser texto grande) | 10,5 |
| Bloco de agente / glifo | 72 / 44 | **104 / 60** (raio 28, borda 3) | 21 / 12 |
| Diretor / glifo | 168 / 96 | 168 / 96 (com 104 nos agentes, a diferença de tamanho continua clara) | 34 / 19 |
| Pessoa no anel | 132 | **120** (mais o rótulo maior) | 24 |
| "Você" | 56 | **64** (Texto 600, teal) | 13 |
| `PESSOA`, `AGENTE DE IA`, `EXEMPLO ILUSTRATIVO` | 48–52 | **44** (mono 500, caixa alta; igual para os três) | 9 (caixa alta) |
| Texto do balão | 36 | **44** (Texto 500, lh 1,25) | 9 |
| Rótulos "Texto" / "Visual" | 56 | 56 | 11 |
| Botões "Aprovar" / "Pedir ajuste" | ~44 | **52** em pílula de 96 px de altura | 10,5 |
| Pílula "Publicar" (apagada) | ~44 | **52** em pílula de 88 px | 10,5 |
| Selo de aprovado | 64 | **72** | 14 |
| Cartão da peça no anel | ~72×92 | **96×120** (balão → cartão: 640×~285 → 96×120) | 19×24 |
| Pílulas de pergunta/resposta | 76×32 | **120×48** | 24×10 |
| Traço do anel / chevron | 5 / 12 | **6 / 20** | — |

Regra geral: **nenhum texto abaixo de 44 px; rótulo de leitura ≥ 52 px; cartela ≥ 80 px.** Câmeras só aproximam (escala ≥ 1), então quem cumpre o mínimo na escala 1 cumpre em todas.

### Geometria do mundo v03 (câmera C3, escala 1)

| Elemento | Posição / medida |
|---|---|
| Anel | centro **(1290, 500)**, **raio 280**, traço 6; interrompido ±10° em volta dos nós e ±24° em volta da pessoa |
| Você (0°) | figura 120 px em **(1290, 220)** (y 160–280). Rótulo em **uma linha acima da figura**, centrado em x 1290: "Você" (64 px teal) + `PESSOA` (mono 44, alinhado pela linha de base, 20 px de espaço), y ~64–136. Assim o rótulo nunca cai sobre o anel (problema da v02) |
| Nós | 1 (1556, 413) · 2 (1455, 727) · 3 (1125, 727) · 4 (1024, 413); círculo 80 px, borda 4 |
| Diretor | bloco 168 em (1290, 500) + anel externo a 12 px + brilho radial de 1200 px; `AGENTE DE IA` mono 44 `--cor-linha` **abaixo**, topo em y 600 (≥ 32 px acima dos nós 2 e 3; o cartão passa **por fora** do anel, então não encosta mais no rótulo) |
| **Estratégia** (nó 2) | à **direita** do nó 2: nome em x 1543, y 641–697; blocos (2 × 104, espaço 16) x 1543–1767, y 709–813. 48 px do nó |
| **Criação** (nó 3) | **abaixo** do nó 3, centrado em x 1125: nome y 815–871; blocos x 1013–1237, y 883–987 |
| **Produção** (nó 3) | à esquerda de Criação, **64 px** de distância: blocos (3 × 104) x 605–949, nome centrado sobre eles, mesma altura de Criação. Artista 3D com borda tracejada (sem mudança) |
| **Qualidade** (nó 4) | **acima e à esquerda** do nó 4, fora do anel: bloco x 816–920, y 361–465; nome centrado em x 868, y 293–349. ≥ 48 px do anel (v02: ~20 px) |
| Raios do diretor | tracejado `3 12`, 3 px, `--cor-linha-inativa`. **Mudança de traçado (mesma animação):** cada raio vai do diretor até o **nó** da fase (por dentro do anel) e continua num trecho curto de 48 px do nó até o grupo. Motivo: o raio direto do diretor até Produção cortava o nó 3. Nunca atravessa rótulo |
| Cartão no anel | 96×120, raio 16; viaja sobre o traço do anel (MotionPath, como na v02). Quando **para** num nó, estaciona do lado de **fora** do anel, a 24 px do nó, nunca do lado de dentro (na v02 ele encostava em `AGENTE DE IA`) |
| Cartões "Texto" e "Visual" (tela, cena 3) | 224×280 cada, x 96–320 e 352–576, y 396–676; rótulos 56 px em y 692–752. Cartela da fase em y 200 (2 linhas, até ~370) |

Espaços mínimos (verificar em todo quadro): rótulo ↔ o próprio objeto **16–24 px**; rótulo ↔ qualquer outra linha, nó ou rótulo **40 px**; grupo ↔ grupo **64 px**; grupo ↔ anel/nó **48 px**; coluna de texto ↔ diagrama **48 px**.

### Câmeras v03 (mesmos momentos e curvas da v02; só o enquadramento)

Os valores de escala podem mudar um pouco para cumprir os alvos abaixo. Alvos em **coordenadas de tela**:

| Câmera | Alvo de enquadramento |
|---|---|
| **C1** abertura (~1,33) | Pessoa com ~160 px de altura centrada em ~(1290, 520); rótulo "Você · PESSOA" acima (≈ 85 / 59 px). Pergunta de abertura (96 px, 3 linhas) na coluna de texto, centrada em y ~480; "Estúdio criativo da Movix" 32 px abaixo dela |
| **C2** você + diretor (~1,15) | Pessoa em ~(1580, 250), diretor em ~(1580, 572). **Balão** à esquerda da pessoa, dentro de x 760–1496, y 120–460 na tela (cauda apontando para a pessoa), sem invadir a coluna de texto |
| **C3** anel inteiro (1,0) | Geometria da tabela acima. Tudo dentro da área de título |
| **C4** revisão (~1,06) | Nó 4, Qualidade, o cartão nas cantoneiras e a alça até Criação inteiros na tela; a alça tracejada sai do nó 4 e desce **por fora** do anel, pelo lado esquerdo (corredor x ~960–990, ≥ 40 px do anel e do bloco de Qualidade), e termina no nome "Criação" pelo lado esquerdo (ponta em ~x 1010, y 843), sem entrar no vão entre Produção e Criação; volta pelo mesmo corredor; glifo `volta` 48 px no meio da alça. Não cruza raio nem rótulo |
| **C5** decisão (~1,15) | Pessoa em ~(1450, 300) com o selo; cartão à esquerda da pessoa; pílula "Publicar" entre o cartão e a coluna de texto, a ≥ 48 px de ambos. Botões "Aprovar" e "Pedir ajuste" na **coluna de texto**, abaixo de "E decide:" (x 96, espaço de 24 px entre eles) |

### Balão do pedido (cena 2, pedido de ~10–12 palavras)

- Papel `--cor-papel`, raio 28, largura **640 px** no mundo (≈ 736 na tela em C2), padding 32/36; texto Inter 500 **44 px**, lh 1,25, `--cor-papel-texto`, até **3 linhas** (~26 caracteres por linha; 12 palavras ≈ 70 caracteres).
- Selo `EXEMPLO ILUSTRATIVO` **dentro do balão**, última linha, alinhado à direita, mono 500 **40 px no mundo** (≈ 46 na tela), `--cor-papel-texto-2`, 12 px abaixo do texto (mesma solução da lâmina 6 do carrossel v03).
- Altura total ≈ 285 px no mundo. Animação igual à v02 (escala 0,35 → 1 a partir da pessoa; vira o cartão de 96×120 ao chegar no diretor).

### Assinatura (cena 6)

Frase final 120 px centrada em y ~420; logo `logo-preto.png` com **720 px** de largura (≈ 124 px de altura) centrado em x 960, y ~560–684; CTA (variável `cta`) Inter 500 **52 px** `--cor-texto-2`, ≥ 62 px abaixo do logo (0,5 × a altura). Versão sem CTA sem mudança de tempo.

### Checklist do motion-director para a v03

1. Renderizar quadros de inspeção em 2, 7, 12, 16, 20, 24,5, 28, 31, 35, 38,5, 41 e 46 s e reduzir para 390 px: todo texto legível, nada cortado.
2. Em cada quadro: nenhum texto fora de x 96–1824 / y 60–1020; nenhuma linha atravessando rótulo; espaços mínimos acima.
3. `hyperframes check` sem erros; `node ferramentas/validar-midia.mjs <arquivo> --formato video-horizontal-1080p`.
4. Glifo `corrige` não é usado no horizontal (o "quem fez" da cena 4 continua sendo o grupo Criação).
5. Versionar como `motion-horizontal-v03.mp4` (+ `-sem-cta`) e capa v03; não sobrescrever a v02.

## Histórico

| Versão | Data | Mudança | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Storyboard e produção iniciais, 46,0 s. Render `motion-horizontal-v01.mp4` + capa v01. Aprovado no QA com 86/100 e correções sugeridas. | Pedido inicial |
| v02 | 2026-12-08 | **#4 (média):** cartela da cena 2 passa a "Um diretor de IA recebe o pedido" (8,6–11,6 s); "e pergunta o que falta." em 11,7–14,0 s (roteiro v02). Pílulas de perguntas e respostas reposicionadas para 11,9–13,8 s. | QA ciclo 2 |
| v02 | 2026-12-08 | **#2 (média):** nova cartela "Texto e visual, ao mesmo tempo." (22,3–25,9 s), junto com os cartões Texto/Visual. A cartela fica no topo da coluna (y 330); os cartões foram reduzidos para 200×250 e descidos para y 530–780, com rótulos em y 792, sem sobreposição. | QA ciclo 2 |
| v02 | 2026-12-08 | **#3 (média):** "E decide: [Aprovar] [Pedir ajuste]" fica 3,2 s na tela (36,5–39,7; v01: 2,0 s); toque em Aprovar 38,3 s, selo 38,55 s. "Publicar?" passa a 39,85–42,2 s, a assinatura a 42,5–47,2 s. Duração total 46,0 → 47,2 s. | QA ciclo 2 |
| v02 | 2026-12-08 | **#5 (baixa):** textos maiores para celular: indicador de fase (nó 64→72 px, nome 48→60 px), "AGENTE DE IA" (48→52 px), nomes dos grupos (48→56 px), "Você" (48→56 px), `PESSOA` (40→48 px), rótulos Texto/Visual (48→56 px). | QA ciclo 2 |
| v02 | 2026-12-08 | **#6 (baixa):** CTA vira a variável `cta` em `index.html`; render extra `motion-horizontal-v02-sem-cta.mp4` com `--variables '{"cta":""}'`. Capa v02 gerada de novo (os rótulos da pessoa cresceram). Fonte da v01 preservada em `_versoes/motion-horizontal-v01/`. | QA ciclo 2 |
| v03 | 2026-12-08 | **Adendo v03 (art-director), só layout e escala:** área de título 90% (x 96–1824, y 60–1020); coluna de texto x 96–696; anel centro (1290, 500), raio 280, traço 6; nós 80 px; blocos 104 px com glifo 60; cartela 80 px, abertura 96, rótulos ≥ 52, mono 44; "Você · PESSOA" numa linha acima da figura; grupos redistribuídos (Estratégia à direita do nó 2, Criação e Produção abaixo do nó 3 com 64 px entre si, Qualidade acima e à esquerda do nó 4, ≥ 48 px do anel); raios passam pelo nó; balão 640 px com texto 44 e selo dentro; logo 720 px. Narrativa, tempos e animações da v02 mantidos. A produção da v03 é do motion-director | Pedido do usuário (rodada v03) |
