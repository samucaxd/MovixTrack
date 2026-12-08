# Storyboard — Motion "Do pedido à aprovação"

> Projeto: `2026-001-demo-agents-movix` · Agente: motion-director · Skills: `motion-design`, `hyperframes`, `hyperframes-cli`, `producao-de-video` · Data: 2026-12-08 · Versão: v01
> Duração total: **46,0 s** · Formato: `video-horizontal-1080p` (1920×1080, 16:9) · FPS: 30 · Trilha: **nenhuma** (sem áudio, decisão do briefing; sem BPM)
> Base: `criacao/roteiro-motion.md` (texto literal e tempos), `criacao/copy.md`, `criacao/creative-concept.md` (conceito "O circuito"), `criacao/art-direction.md` §2, §3, §4, §5, §6, §8, `criacao/tokens.css`, `production-plan.md`.
> Fonte editável: `producao/arquivos-fonte/motion/motion-horizontal/` (HyperFrames 0.10.23 + GSAP 3.15.0 local, MotionPathPlugin do mesmo pacote).
> Status: **RECOMENDAÇÃO (não aprovada)** até a aprovação do usuário. O texto na tela é o do roteiro (voz PROVISÓRIA).

## Ideia de movimento

Um plano contínuo dentro de um mundo só: o anel sobre azul-noite. A câmera (o `transform` do contêiner `#c-mundo`) começa perto de você, desce até o diretor, abre para o anel inteiro, aproxima a revisão e volta para você. Cada cena nasce de um objeto da anterior: o balão vira o cartão, o diretor faz o anel nascer, o cartão se divide em Texto e Visual e volta a ser uma peça, a peça volta para a pessoa. Ritmo: **sereno, preciso, contínuo**. Títulos pousam e ficam imóveis; nada flutua, pulsa ou gira em loop.

## Geometria (mundo 1920×1080, câmera em escala 1)

| Elemento | Posição / medida |
|---|---|
| Anel | centro (1240, 540), raio 260, traço 5 px; interrompido ±11° em volta dos nós e ±22° em volta da pessoa |
| Você (0°) | figura `voce` 132 px em (1240, 280), teal; rótulos "Você" (48 px) e `PESSOA` (mono 40 px) à direita |
| Nós 1–4 (72°, 144°, 216°, 288°) | (1487, 460) · (1393, 750) · (1087, 750) · (993, 460); círculo 64 px, número mono 40 px |
| Diretor | bloco 168 px (raio 44) no centro + anel externo a 10 px + brilho radial 600 px; `AGENTE DE IA` mono 48 px abaixo |
| Grupos (sem nomes de cargo) | Qualidade (acima à esquerda do nó 4) · Produção e Criação (abaixo do nó 3) · Estratégia (abaixo do nó 2). Nome 48 px + blocos de 72 px com glifo 44 px |
| Coluna de texto (tela) | x 192–892, centrada em y 540; cartelas em Inter Display 600 72 px (abertura 88 px) |
| Indicador de fases (tela) | nó 64 px + nome 48 px em x 160, y 108 |

Câmeras: **C1** abertura (escala 1,333, pessoa em ~1300, 470) · **C2** você + diretor (1,15) · **C3** anel inteiro (1,0) · **C4** revisão (1,06) · **C5** a decisão (1,15, foco no alto do anel). Movimentos de câmera: 1,2–1,4 s, `power2.inOut`.

## Plano de cenas

| Cena | Início–fim (s) | Duração | Descrição visual | Câmera | Elementos animados | Técnica | Transição de saída | Áudio | Texto na tela (literal) |
|---|---|---|---|---|---|---|---|---|---|
| 1 · Abertura | 0,0–5,0 | 5,0 | Fundo azul-noite, muito respiro. Só a pessoa (teal) à direita; a pergunta à esquerda. Primeiro quadro já mostra a figura (desfocada), para a miniatura não ficar vazia | C1 parada; 4,6–5,8 desce para C2 | Figura: desfoque 10→0 e opacidade 0,3→1 (0,9 s `expo.out`). Rótulos junto com a figura | Kinetic type palavra a palavra (desfoque 6→0, 0,13 s, 67 ms entre palavras); a linha de contexto entra inteira (variação permitida) | Troca com desfoque no mesmo palco (texto sai em 0,2 s) + câmera desce | — | Linha de contexto (0,5–5): "Estúdio criativo da Movix" · Cartela (1,0–5): "Do pedido / à peça pronta, / o que acontece?" |
| 2 · O pedido chega ao diretor | 5,0–14,0 | 9,0 | O balão de papel sai da pessoa com o pedido e a marcação ao lado. O balão viaja até o centro e vira um cartão pequeno; o diretor (bloco azul, o mesmo dos agentes, maior) acende com o brilho e o rótulo `AGENTE DE IA`. Duas pílulas de papel sobem do diretor para a pessoa (perguntas) e duas descem com ponto teal (respostas) | C2 parada | Balão: escala 0,35→1 a partir da pessoa (0,8 s `expo.out`). Viagem 8,45–9,3 s (`power2.inOut`, desfoque até 6 px no meio). Diretor 8,55 s (escala 0,88→1), anel externo 8,75 s, rótulo 8,6 s | Levar junto (carry across); pílulas em `power2.inOut` 0,6 s | Câmera abre para C3 (o objeto vira o mundo) | — | Indicador: "1 Entender" (5,2) · Balão (5,3–8,5): "Quero um post de boas-vindas." + `EXEMPLO ILUSTRATIVO` (mono 48 px na tela) · Cartela (8,75–11,4): "Um diretor / recebe o pedido" · Rótulo do diretor (8,6–33,0): `AGENTE DE IA` · Cartela (11,5–14,0): "e pergunta / o que falta." |
| 3 · A equipe entra em cena | 14,0–26,0 | 12,0 | O anel nasce do diretor, a partir do topo, sentido horário (o trecho que sai de você é teal). O cartão vai para o nó 1. Os quatro grupos aparecem apagados; raios tracejados saem do diretor para Estratégia, Criação e Produção, que acendem; Qualidade fica apagada, esperando. Fase 2: o cartão percorre o trecho até o nó 2 e ganha linhas de plano. Fase 3: o cartão chega ao nó 3, divide-se em dois cartões grandes ("Texto" e "Visual") que se montam ao mesmo tempo na coluna esquerda e depois voltam ao anel como uma peça 4:5 | C2→C3 (14,0–15,2) | Anel: 5 trechos de 0,5 s (`sine.inOut`, `stroke-dashoffset`). Nós entram com o traço (escala 0,6→1). Raios via máscara (0,5 s). Trechos percorridos acendem em azul em sincronia com o cartão (MotionPath no arco, `power2.inOut`, 1,6 s e 1,2 s) | O objeto vira o mundo; câmera pelo anel; carry across (o cartão se divide e se junta) | Câmera aproxima a revisão (C4) | — | Cartela (14,4–17,5): "Ele escolhe / quem participa." · Rótulos dos grupos (acendem 16,8–17,2): Estratégia · Criação · Produção (Qualidade apagada) · Cartela (17,85–21,8): "Especialistas de IA, / cada um com / uma função." · Indicador: "2 Planejar" (19,0) → "3 Criar" (22,0) · Rótulos dos cartões (23,75–25,5): Texto · Visual |
| 4 · A revisão | 26,0–33,0 | 7,0 | Qualidade acende (raio do diretor). O cartão vai do nó 3 ao nó 4; as cantoneiras do revisor se fecham sobre ele. Uma alça tracejada com o glifo `volta` leva o cartão até a equipe de Criação ("quem fez", blocos destacados) e de volta; as cantoneiras fecham de novo e o cartão recebe o check (teal escurecido sobre papel). Sem vermelho, sem ícone de erro, sem número de rodadas | C3→C4 (26,0–27,2) | Cantoneiras: escala 1,35→1 (0,6 s `expo.out`). Alça: traço via máscara (0,6 s). Viagem de ida e volta pela alça (1,0 s cada) | Câmera pelo anel; troca com desfoque no mesmo palco | Câmera sobe para C5 | — | Indicador: "4 Revisar" (26,0) · Rótulo do grupo (acende 26,4): Qualidade · Cartela (26,6–29,3): "Um revisor / confere tudo." · Cartela (29,6–32,9): "Se precisar, / quem fez corrige." |
| 5 · A decisão é sua | 33,0–41,0 | 8,0 | Todo o resto recua (grupos e rótulos somem; diretor, nós e trechos azuis a 28%). O cartão percorre o último trecho e chega à pessoa (mesma figura e posição da cena 1: o ciclo fecha); o trecho vira teal. "Aprovar" recebe o toque (preenche teal); o selo de aprovado encosta na figura. A pílula "Publicar" aparece apagada ao lado do cartão e continua apagada: nada sai da tela | C4→C5 (33,0–34,4); C5→C3 (38,7–39,9): a câmera recua e mostra o anel inteiro uma vez | Viagem final 1,5 s; cartão cresce para 1,3× ao chegar. Inundação de cor 0,4 s (`power2.inOut`). Toque: escala 0,96→1 + preenchimento 0,25 s. Selo: `back.out(1.2)` (única mola do filme) | Inundação de cor; troca com desfoque | O mundo sai com desfoque (40,9–41,25 s, 12 px, `power3.in`) | — | Cartela (33,4–36,45): "A única pessoa / nesta história / é **você**." (você em teal) · Cartela + botões (36,5–38,5): "E decide:" [Aprovar] [Pedir ajuste] · Cartela (38,65–40,95): "Publicar? / Só com sua / autorização." · Pílula apagada (38,9–41,0): "Publicar" |
| 6 · Assinatura | 41,3–46,0 | 4,7 | Palco limpo. A frase final no centro; depois o logo oficial (`logo-preto.png`, 640 px) e a linha do carrossel abaixo, com respiro de 0,5× a altura do logo. Imagem parada de 44,0 a 46,0 s | Fixa | Frase palavra a palavra; logo só com opacidade, desfoque 8→0 e escala uniforme 1,03→1 (0,5 s `expo.out`) | Troca com desfoque no mesmo palco | Fim (último quadro parado ≥ 2 s) | — | Cartela (41,3–43,45): "A palavra final é **sua**." (sua em teal) · Logo (43,5–46,0) · CTA (43,6–46,0): "Passo a passo completo no carrossel." |

Intervalo 41,25–41,3 s: só o fundo (2 quadros), entre a saída do mundo e a frase final; é a troca com desfoque, não um quadro preto.

## Leitura (teste de tempo por cartela)

Regra usada: 0,5 s + 0,3 s por palavra; última frase ≥ 2 s; ≤ 8 palavras por cartela.

| Cartela | Palavras | Mínimo | Em tela |
|---|---:|---:|---:|
| Do pedido à peça pronta, o que acontece? | 8 | 2,9 s | 4,0 s |
| Estúdio criativo da Movix | 4 | 1,7 s | 4,4 s |
| Quero um post de boas-vindas. + EXEMPLO ILUSTRATIVO | 5 + 2 | 2,6 s | 3,1 s |
| Um diretor recebe o pedido | 5 | 2,0 s | 2,6 s |
| e pergunta o que falta. | 5 | 2,0 s | 2,4 s |
| Ele escolhe quem participa. | 4 | 1,7 s | 3,1 s |
| Especialistas de IA, cada um com uma função. | 8 | 2,9 s | 3,9 s |
| Um revisor confere tudo. | 4 | 1,7 s | 2,7 s |
| Se precisar, quem fez corrige. | 5 | 2,0 s | 3,3 s |
| A única pessoa nesta história é você. | 7 | 2,6 s | 3,0 s |
| E decide: Aprovar · Pedir ajuste | 2 + 3 | 2,0 s | 2,0 s (no limite; é o tempo do roteiro) |
| Publicar? Só com sua autorização. | 5 | 2,0 s | 2,3 s |
| A palavra final é sua. | 5 | 2,0 s | 2,1 s |
| Logo + Passo a passo completo no carrossel. | 6 | 2,3 s | 2,4 s (parado 2,0 s) |

Total na tela: 91 palavras do roteiro + 5 rótulos de interface (ver abaixo) em 46 s.

## Textos criados na produção (fora do roteiro)

Sem claims; são rótulos de objeto previstos na direção de arte (§6) ou nomes já aprovados na copy:

- "Você" e `PESSOA` (rótulos da figura da pessoa, art-direction §6).
- "Publicar" (texto da pílula apagada, art-direction §6).
- Números 1–4 nos nós do anel e no indicador (ordem das fases, permitida pelo roteiro).
- Glifos sem texto nos blocos (Produção inclui o bloco do diretor de vídeo, sem rótulo, conforme "sem nomes individuais de cargos").

## Marcas de sincronia

Sem trilha. Os acentos visuais caem em: 1,0 (pergunta) · 5,3 (balão) · 8,55 (diretor) · 14,25 (anel nasce) · 16,8–17,2 (grupos acendem) · 19,0 / 22,0 / 26,0 (troca de fase) · 27,6 (cantoneiras) · 34,15 (inundação teal) · 37,85 (toque em Aprovar) · 38,0 (selo) · 43,5 (logo). Se entrar trilha licenciada depois, cortar nesses tempos.

## Notas de produção

- **Ferramenta:** HyperFrames 0.10.23 + GSAP 3.15.0 (local, `node_modules/gsap/dist/gsap.min.js` e `MotionPathPlugin.min.js`); FFmpeg só para quadros de inspeção e capa. Blender não se aplica (art-direction §9).
- **Estrutura:** `index.html` (fundo + 2 cenas) · `compositions/circuito.html` (0–41,3 s, o mundo contínuo e as cartelas) · `compositions/assinatura.html` (41,3–46 s). O `circuito` fica num arquivo só porque câmera e objetos atravessam todas as cenas 1–5 (o lint avisa "arquivo grande"; mantido de propósito).
- **Grão estático:** `assets/textura/grao-512.png` (ruído determinístico, semente fixa, ~2%, art-direction §8) cobre o circuito e fica **abaixo** da assinatura, para o H.264 não criar anéis concêntricos no brilho do diretor (o primeiro render mostrou as faixas). Não se move; o logo não recebe textura.
- **Assets:** fontes copiadas para `assets/fontes/` com os textos de licença, declaradas como "MX Display/Texto/Mono" sem `local()`; glifos em `assets/glifos/` (cópia exata de `producao/recursos/glifos/`, usados inline por `<symbol>` para herdar a cor); logo em `assets/logo/logo-preto.png` (arquivo oficial, sem alteração).
- **Desvios da direção de arte (com motivo):**
  1. Layout espelhado: anel à **direita** (centro 1240, 540; raio 260) e frases à **esquerda**, em vez de anel à esquerda (760, 560; raio 330). Motivo: abaixo e ao lado esquerdo do nó 3 (Criar) precisava caber Produção + Criação e, na fase 3, os dois cartões "Texto" e "Visual"; com o anel à esquerda isso caía fora da área de título.
  2. Blocos de agente com **72 px** (art-direction: 132 px) e diretor com 168 px. Motivo: a cena 3 mostra 8 blocos e 4 grupos ao mesmo tempo com o anel inteiro; 132 px não cabe. Os nomes dos grupos ficam em 48 px.
  3. Anel desenhado em 2,5 s (5 × 0,5 s) quando nasce; o ritmo de "1,4 s por trecho" vale para os trechos **percorridos** pelo cartão (1,0–1,6 s).
  4. "Estúdio criativo da Movix" (sobretítulo no roteiro) aparece **abaixo** da pergunta, em 48 px, para não virar *kicker* (proibido em art-direction §2). Texto e tempos literais.
  5. O diretor tem só o rótulo `AGENTE DE IA` (texto do roteiro), sem "Diretor Criativo": a cartela "Um diretor recebe o pedido" já o nomeia, e o roteiro não prevê outro rótulo.
  6. Raios saem do diretor para os **grupos** (roteiro: "linhas saem dele para os grupos"), não para os nós.
- **Versão sem CTA** (site, YouTube, apresentações): apagar `#a-cta` em `compositions/assinatura.html` e renderizar de novo; o tempo da cena 6 não muda.
