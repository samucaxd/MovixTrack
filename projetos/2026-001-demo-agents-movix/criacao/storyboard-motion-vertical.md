# Storyboard — Motion vertical "Do pedido à aprovação" (9:16) · v02

> Projeto: `2026-001-demo-agents-movix` · Agente: art-director (composição, escala, componentes e movimento) · Skills: `direcao-de-arte`, `impeccable` (critique, layout, craft floor), `hyperframes` (referência de vídeo vertical) · Data: 2026-12-09 · Versão: **v02** (v01 preservada em `criacao/storyboard-motion-vertical-v01.md`)
> Formato: **1080×1920**, 30 fps, sem áudio · Validar em `linkedin-video-vertical` e `instagram-reels` (serve a `tiktok-video`).
> Base: `qualidade/critica-impeccable-2026-12-09.md` (decisões do CD: grade, escala, estrutura de motion, 12 cenas), **`criacao/roteiro-motion-vertical.md` v02 (texto e tempos)**, `criacao/art-direction.md` §15 (sistema de componentes), `criacao/tokens.css` (tokens `--v2-*`), `criacao/componentes.css` e `componentes.mjs` (implementação de referência).
> **Comps estáticos (aprovação do CD antes da produção):** `criacao/comps-vertical-v02/` — HTML + PNG limpo + PNG com grade de cada quadro-chave, `folha.png` e `folha-grade.png` (cada comp a 360 px). Gerados por `node criacao/comps-vertical-v02/montar.mjs`.
> Status: **RECOMENDAÇÃO (não aprovada)**. Produção: `motion-director` (HyperFrames + GSAP).

## Histórico

| Versão | Data | Mudança | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Storyboard inicial (14 telas, 45 s): zona segura usada como caixa, eixo x 470, texto à esquerda em x 120, anel como mapa. Texto integral em `storyboard-motion-vertical-v01.md` | Rodada v03 |
| v02 | 2026-12-09 | **Refeito do zero** a partir da crítica Impeccable: eixo único x 540, margens 150/150, cartela centrada ancorada pela base (y 580), palco y 640–1300, faixa suave 1300–1460 só com o indicador de 4 etapas; trilho vertical fixo com "Você" ancorado (topo y 664) e estação que troca de conteúdo; um objeto viajante (balão → peça); sistema de componentes único (§15 da direção de arte); equipe como versão motion da L3 (organograma de 2 colunas que acende grupo a grupo; conta de espaço abaixo); revisão com checklist, erro concreto, ida à Criação, volta e selo "Revisado"; 15 comps estáticos | Reprovação do v01 pelo usuário; [CR]; roteiro v02 |
| v02 (rodada 2) | 2026-12-09 | Ajustes do CD nos comps aprovados: **grade inteira +48 px** (centro óptico): faixa de texto 348–638 (base 628), palco 688–1348 (centro 540, 1018), indicador em y 1388 (nomes até 1457); **equipe com funções**: cartões de grupo 5b–5e no estilo da coluna da L3 (bloco P 112 + nome 44 + função 32 numa linha), um grupo por vez, palco até y 1440 sem indicador, Você 96 e diretor 112; 5f = organograma compacto parado, sem cartela, com o indicador de volta; tempos e cartela da equipe do roteiro v02 ("Ele escolhe os / especialistas de IA."). Comps refeitos (rodada 1 em `comps-vertical-v02/_rodada1/`) | Revisão do CD nos comps |

## 1. Por que o v01 falhou (resumo da causa raiz)

A zona segura `x 120–888` foi tratada como caixa e virou o eixo (x 470, 70 px à esquerda do centro). Texto à esquerda e objetos centrados criaram dois sistemas, e cinco eixos diferentes em 45 s. A faixa inferior ficou vazia por regra. **No v02 a zona segura é limite; o eixo é o centro do canvas.**

## 2. Grade (px do canvas)

| Zona | Medida | Regra |
|---|---|---|
| Eixo | **x 540** | Tudo centrado nele: cartelas, pessoa, estação, rótulos, botões, logo, CTA. Pares simétricos (cartões Texto/Visual, colunas do organograma, revisor ↔ checklist) se equilibram em torno dele |
| Área viva | **x 150–930** (margens 150/150) | Nenhuma letra fora. Livra o trilho de ações (x ≥ 940) |
| Interface (HIPÓTESE, conferir nos gabaritos) | topo y 0–250 · trilho x ≥ 940, y ≈ 860–1600 · legenda/conta y ≈ 1460–1800 · barra y 1800–1920 | Só fundo |
| Faixa de texto | **y 348–638** (rodada 2: +48) | Cartela centrada, **ancorada pela base em y 628** (a linha de cima sobe conforme o número de linhas). 88 px, até 3 linhas (3 linhas = y 348–628). Destaque 104 px: 2 linhas = y 416–628; 3 linhas = y 310–628 (capa; agora dentro da área livre) |
| Palco | **y 688–1348**, centro óptico (540, 1018) | Pessoa e estação. Primeiro objeto em y 712 (84 px abaixo da base da cartela). **Exceção:** nos cartões de grupo (5b–5e) o indicador sai e o palco vai até **y 1440** |
| Faixa suave | **y 1348–1460** | Só o indicador de 4 etapas: centro dos nós em **y 1388**, nomes y 1414–1457. (O CD sugeriu ~1404; com nomes de 36 px eles terminariam em 1473, acima do limite de 1460 para texto lido) |
| Ritmo | base 8: 16 / 24 / 40 / 80 / 120 | Rótulo a 20 px do objeto; 40 px entre grupos; conector termina a 8 px do objeto |

**Como ler as coordenadas deste documento:** as tabelas do §4 e do §6 foram medidas na grade da rodada 1. **Some 48 a todo y** (os comps fazem isso com um contêiner `translateY(48px)`, e a produção pode fazer igual). Exceções, já na grade nova: indicador (y 1388) e cartões de grupo (§5).

Desenhada por cima de cada comp em `*-grade.png` (eixo magenta, margens ciano, faixa de texto amarela, palco e faixa suave verdes, interface em vermelho).

## 3. Estrutura de movimento

- **Trilho fixo no eixo 540.** "Você" ancorado pelo **topo em y 712** (rodada 2; 664 na grade antiga) o filme inteiro: 160 px (herói, com o rótulo "Você" 52 px teal abaixo, y 844–901) nas telas 1, 2 e 11; **112 px (coadjuvante, sem rótulo, y 664–776)** nas telas 3–10. A troca 160 ↔ 112 escala a partir do topo (`transform-origin: 50% 0`), 0,5 s `power2.inOut`, e o rótulo sai/entra junto (0,25 s). Nunca sai, nunca é substituído.
- **Estação** abaixo da pessoa, que troca de conteúdo: diretor (telas 1, 3, 4) → equipe (5) → cartões (6) → revisão (7) → peça com você (8–10).
- **Regra de direção:** o pedido **desce** (você → estação); a peça **sobe** (estação → você). A correção repete a regra em escala menor (desce até a Criação e sobe).
- **Um objeto viajante:** o balão vira a peça (tela 3), entra no diretor, sai dele em fatias para os grupos (5), renasce como os cartões Texto/Visual (6), vira **uma** peça 320×400 (7) e sobe até você (8). Sem desfoque em objeto que se desloca.
- **Uma novidade por vez:** o objeto chega, depois o rótulo, depois a cartela; degraus de 0,25–0,35 s; stagger total ≤ 0,5 s.
- **Curvas:** entradas `expo.out` 0,5–0,8 s · saídas `power3.in` ≤ 0,35 s · deslocamentos `power2.inOut` 0,55–0,9 s · desenho de linha `sine.inOut` · a única mola é a escala do check de aprovação (`back.out(1.2)`).
- **Texto:** cartela entra por linha (stagger 0,1 s, 0,35 s, `power2.out`, desfoque ≤ 4 px só na entrada); sai em 0,25 s. Quebras de linha = as do roteiro (`/`).
- **Indicador de 4 etapas** (Entender · Planejar · Criar · Revisar) da tela 3 à 10, parado na faixa suave; só o estado muda (0,3 s). Sai na 11.
- **Fundo liso** `--fundo-cena` + grão estático 2% neutro (contra faixas no H.264). Sem brilho radial, sem vinheta colorida.

## 4. As 12 telas

**Tempos: valem os da tabela do roteiro v02 (72,6 s);** a coluna abaixo é da primeira proposta e fica só como ordem dos eventos. Coordenadas y: grade da rodada 1, somar 48. Posições = comps (`comps-vertical-v02/`). "Entende em < 3 s" = o que o espectador precisa captar ao bater o olho.

| Tela (comp) | Tempo | Composição (px) | Entradas e saídas | Entende em < 3 s |
|---|---|---|---|---|
| **1 · Capa** (`01-capa`) | 0,0–5,0 | Cartela destaque 104 px "Do pedido / à peça pronta, / o que acontece?" (y 262–580). Você 160 (y 664–824) + "Você" (844–901). Trilho **tracejado inativo** 909–969. Diretor **240** inativo (fundo, borda e glifo `#4C67A3`), y 977–1217, **sem rótulo** | Quadro 0 já montado (é a capa). 4,7–5,0: cartela sai por linha; o diretor sai (0,3 s `power3.in`); você fica | Uma pergunta e uma pessoa; embaixo dela, alguém esperando |
| **2 · O pedido** (`02-pedido`) | 4,9–9,6 | Você 160 + rótulo. Balão 680 px (x 200–880), topo y 941, cauda no eixo apontando para você (tip y 919); texto 48 px em 4 linhas do roteiro; selo `EXEMPLO ILUSTRATIVO` (mono 32) dentro, à direita; base ≈ y 1288. Sem cartela, sem indicador | Balão nasce da cauda (escala 0,35 → 1, origem no topo central, 0,7 s `expo.out`). Fica parado | "Essa pessoa pediu isto" |
| **3 · O diretor recebe** (`03-diretor`) | 9,6–16,2 | Você → 112 (rótulo sai). Conector **sólido azul** 784–969. Peça mínima 160×200 descendo pelo trilho, entrando por trás do diretor. Diretor **240** ativo (preenchimento azul principal), y 977–1217; rótulo "Diretor · agente de IA" 44 px (y 1237–1285). Cartela 88 px "Um diretor de IA / recebe o pedido". Indicador: Entender | 9,6–10,1 indicador; 9,6–10,4 balão encolhe para a peça (0,4 s) e desce (0,55 s `power2.inOut`) enquanto você vai a 112; 10,4–10,7 diretor acende no contato (inativo → ativo, cor sólida 0,3 s); 10,7 rótulo; 11,0 cartela | "O pedido desceu para um diretor, que é IA" |
| **4 · Perguntas** (`04-perguntas`) | 16,2–21,3 | Diretor passa a **160** (y 1057–1217), rótulo parado no mesmo lugar: abre o corredor 776–1057. Mini-balão do diretor (azul de agente, borda 3) "Para qual público?" + selo, y 800–931; mini-balão seu (papel) "Quem tem carro.", y 949–1029. Conector sólido 784–1049. Cartela "e pergunta / o que falta." | 16,2–16,6 diretor 240 → 160 (escala a partir da base) + cartela; 16,9 pergunta **sai do diretor e sobe** até y 800 (0,5 s); 18,0 resposta **sai de você e desce** até y 949. Os dois ficam | "Ele pergunta; você responde" (cor = quem fala, movimento = direção) |
| **5 · Equipe** (`05b`–`05e`, `05f`) | 19,3–41,9 (roteiro) | Cartões de grupo um por vez (5b–5e) e organograma compacto parado (5f). Medidas já na grade nova: ver §5. Cartela "Ele escolhe os / especialistas de IA." de 5a a 5e; 5f sem cartela. Indicador: Planejar (fora de cena em 5b–5e) | Ver §5 | "Um diretor distribui o trabalho para quatro grupos de especialistas" |
| **6 · Texto e visual** (`06-texto-visual`) | ≈37–43 | Dois cartões 320×400 (x 200–520 e 560–880, y 816–1216), rótulos "Texto" e "Visual" 44 px (y 1236–1284). Conector 784–808. Cartela "Texto e visual, / ao mesmo tempo." Indicador: Criar | O organograma sai (0,3 s), menos Redator e Diretor de arte, que viram blocos 112 nos centros dos cartões e **crescem até os cartões** ao mesmo tempo (0,7 s `expo.out`, mesmo instante). Os dois se montam em paralelo (linhas e imagem, 1,2 s) | "Texto e imagem nascem juntos" |
| **7 · Revisão** (`07a`, `07b`, `07c`) | ≈43–51,5 | Ver §6 | Ver §6 | "Alguém confere, acha um problema, quem fez corrige, e a peça sai revisada" |
| **8 · Volta para você** (`08-volta`) | ≈51,5–55,5 | Peça 160×200 logo abaixo de você (y 800–1000) com o selo "Revisado" no canto inferior direito; **fio teal** do eixo de 784 a 1240, atrás da peça. Cartela "A única pessoa / nesta história / é **você**." Indicador: Revisar | Revisor e checklist saem (0,3 s); a peça encolhe 320 → 160 e **sobe em linha reta** (0,8 s `power2.inOut`) enquanto o fio teal se desenha de baixo para cima atrás dela | "A peça voltou para você — a única pessoa" |
| **9 · Você decide** (`09-decisao`) | ≈55,5–61 | Peça igual à 8. Botões 480×112 centrados: "Aprovar" (borda/ texto teal) y 1040–1152; "Pedir ajuste" (borda `#BFCBE2`) y 1176–1288. No toque: "Aprovar" preenche de teal, **anel de toque** 504×136 se abre e some, e o **check teal 64 px** (com anel `--cor-fundo` de 6 px) pousa no centro da peça (540, 900). Fio teal sai. Cartela "E decide:" | Botões entram juntos (`expo.out`, 60 ms); toque 0,25 s; check `back.out(1.2)` 0,4 s | "A decisão é um botão seu; você aprovou" |
| **10 · Publicar** (`10-publicar`) | ≈61–66,5 | Peça + selo + check iguais. No lugar dos botões, **pílula bloqueada** 480×112 (borda e texto `#4C67A3`, cadeado 48 px) y 1040–1152; linha "aguardando você" 36 px `--cor-texto-2` (y 1172–1212). Cartela "Publicar? / Só com sua / autorização." | Botões saem (0,25 s); a pílula entra no mesmo ponto e **não muda mais** | "Nada é publicado sem você" |
| **11 · Final** (`11-final`) | ≈66,5–69,5 | Só você 160 + "Você", **igual à capa**. Cartela destaque 104 "A palavra final / é **sua**." (y 368–580) | Peça, pílula e indicador saem (0,3 s); você 112 → 160 a partir do topo; cartela por linha | "A resposta da pergunta da capa" (laço) |
| **12 · Assinatura** (`12-assinatura`) | ≈69,5–73 | Logo `logo-preto.png` 540 px (x 270–810, y 924–1017). CTA 44 px `--cor-texto-2` "Passo a passo completo / no carrossel." (y 1064–1170), só na versão LinkedIn | Você e cartela saem; logo com opacidade, desfoque 8 → 0 e escala 1,03 → 1 (0,5 s); parado ≥ 2 s | Quem assina |

## 5. Equipe = versão motion da L3 (solução e conta de espaço)

### A conta

Espaço para a equipe com você ancorado (112, y 664–776) e o diretor no topo da estação (112, y 816–928, mais 32 px de conector): **x 150–930 (780 px) × y 960–1296 (336 px)**. Com o rótulo "Diretor · agente de IA" embaixo do diretor (+68 px), sobram **268 px**.

Larguras medidas no navegador com as fontes do projeto (Inter 600 nos nomes, Inter 400 nas funções):

| Texto | 44 px | 40 px | | Função | 34 px | 32 px |
|---|---:|---:|---|---|---:|---:|
| Diretor de vídeo | 338 | 308 | | cria cenas em 3D, quando a peça pede | 628 | 591 |
| Diretor de arte | 305 | 278 | | escreve títulos, legendas e roteiros | 561 | 528 |
| Pesquisador | 265 | 241 | | define mensagem, público e canal | 551 | 518 |
| Estrategista | 254 | 231 | | define como a peça vai parecer | 508 | 478 |
| Artista 3D | 213 | 194 | | monta posts e carrosséis | 404 | 380 |
| Designer | 191 | 174 | | faz vídeos e animações | 379 | 356 |

1. **Os 8 com nome ≥ 40 e função ≥ 32 ao mesmo tempo:** no arranjo da L3 (2 colunas de 370 px), 6 das 8 funções quebram em 2 linhas; cada coluna mede **≈ 650 px** de altura (título 52 + 4 especialistas × (nome 48 + função 41–82) + espaços). **Precisa de 650, há 336: não cabe** (1,9×). Nenhum outro arranjo resolve: em 4 colunas de 180 px nem os nomes cabem (Pesquisador 241 px a 40).
2. **Grupo a grupo, com função, um grupo de cada vez na estação:** o maior grupo (Produção, 3 pessoas) mede **375–428 px** com blocos de 112 (em 3 colunas de 244 px "Diretor de vídeo" quebra em 2 linhas e "cria cenas em 3D…" em 3; em linhas, 3 × 112 + título = 428). Só com texto, sem blocos, dá 329–359 px. **Não cabe com folga** (no melhor caso sobram 7 px, sem os blocos que fazem do especialista um agente).
3. **Visão compacta só com nomes (organograma da L3):** cada coluna mede **324 px** (título 48 + 8 + nomes 44 × n + 4 entre nomes; 28 entre grupos). **Cabe, com 12 px de folga**, desde que o rótulo do diretor e o de "Você" não fiquem embaixo deles nesta cena.

### Rodada 2 (decisão do CD): cartões de grupo com função

O CD decidiu que a cena precisa das funções, como a L3. **Coordenadas desta seção já estão na grade nova (+48).**

**Cartão de grupo** (um grupo por vez, no estilo da coluna da L3), comps `05b`–`05e`:

| Elemento | Medida / posição |
|---|---|
| Você | **96** (P), topo y 712, sem rótulo |
| Diretor | bloco **112**, y 832–944 (24 px abaixo de você; conector 816–824). Sem rótulo nesta fase |
| Ramo | linha ativa 4 px: desce do diretor pelo eixo (y 952) até o centro do título e entra nele pela direita, 16 px antes do texto |
| Título do grupo | Inter Display 500 **56 px** `#4A7FF3`, x 176, y 992–1054. Degrau 56 → 44 → 32 (1,27× e 1,38×) |
| Linha de especialista | bloco **P 112** em x 176–288 + 24 px + texto em x 312: nome Inter 600 **44 px** (lh 1,1) e, 4 px abaixo, função Inter 400 **32 px** `#BFCBE2` (lh 1,25) **numa linha só**; texto centrado no bloco na vertical. 12 px entre linhas. Linhas a partir de y 1078 |
| Margem esquerda fixa | x 176 em todos os cartões: a linha mais larga ("Artista 3D" + "cria cenas em 3D, quando a peça pede", 112 + 24 + 591 = 727 px) fica centrada no eixo (x 176–903). Os cartões trocam de lugar sem pular |
| Inativos (Produção) | Diretor de vídeo e Artista 3D com bloco, nome e função em `#4C67A3` sólido (3,28:1; função a 32 px conta como texto grande); Artista 3D com borda tracejada `4 12` |

**Pior caso, Produção (medido no navegador com as fontes do projeto):**

| Item | y |
|---|---|
| Título "Produção" | 992–1054 (x 176–408) |
| Designer / monta posts e carrosséis | bloco 1078–1190 · texto 1088–1180 (x 312–692) |
| Diretor de vídeo / faz vídeos e animações | bloco 1202–1314 · texto 1212–1304 (x 312–668) |
| Artista 3D / cria cenas em 3D, quando a peça pede | bloco 1326–1438 · texto 1336–1428 (x 312–903) |

Altura do cartão: 62 + 24 + 3 × 112 + 2 × 12 = **446 px** (y 992–1438). Cabe até y 1440 com Você 96 e diretor 112; com Você 112 terminaria em 1454 (não cabe). Largura: x 176–903, dentro de 150–930.

**Sequência (tempos do roteiro v02):**

| Momento | Tempo | O que acontece |
|---|---|---|
| 5a · Estrutura | 19,3–23,0 | O diretor (160 → 112) sobe para o topo da estação; o organograma compacto entra em cor inativa (nomes dos 4 grupos legíveis). Cartela "Ele escolhe os / especialistas de IA." |
| Passagem para os cartões | 23,0–23,4 | O organograma sai (0,3 s `power3.in`); o indicador sai; você 112 → 96 a partir do topo; o diretor sobe para y 832 (`power2.inOut` 0,4 s) |
| 5b · Estratégia | 23,0–28,4 | O ramo se desenha (0,3 s `sine.inOut`); a **fatia** 40×50 sai do diretor, desce pelo eixo e corre o ramo até o título (0,5 s `power2.inOut`); ao tocar, o título acende e as linhas entram de cima para baixo (`expo.out` 0,5 s, 0,12 s entre linhas). Comp `05b` |
| 5c · Criação | 28,4–33,5 | O cartão anterior sai (0,3 s, desce 24 px + opacidade); o próximo entra com o mesmo gesto, no mesmo lugar |
| 5d · Produção | 33,5–36,4 | A fatia vai **só ao Designer** (a linha dele acende); Diretor de vídeo e Artista 3D entram já inativos, sem fatia |
| 5e · Qualidade | 36,4–39,4 | Última fatia |
| 5f · Equipe completa | 39,4–41,9 | A cartela sai (39,4–39,7); você volta a 112, o diretor a y 816; o organograma compacto volta **todo aceso** (Diretor de vídeo e Artista 3D inativos) e o indicador volta (Planejar). Nada se mexe por ≥ 2,5 s. Comp `05f` |

**05f com glifos ao lado dos nomes: não coube.** Para rimar com a L3, o glifo precisa vir dentro do bloco (≥ 72 px, regra do glifo ≥ 40 px). Com blocos de 72 a coluna da direita (Produção + Qualidade) mede ≈ 444 px; o espaço entre o diretor (y 976) e o indicador (topo dos nós em 1374) é de 398, menos as folgas ≈ 340. Ficou só com nomes (324 px, como na rodada 1). A rima com a L3 vem dos cartões 5b–5e, que mostram blocos, nomes e funções.

**Rótulos nesta cena:** sem "Você" (96/112) e sem "Diretor · agente de IA" (o roteiro pede o rótulo do diretor até a 5f): com o rótulo (+68 px) o cartão da Produção terminaria em y ≈ 1506. O diretor já foi nomeado nas telas 3–4 e é o "Ele" da cartela.

### Conta da rodada 1 (registro)

Mantida acima ("A conta") para referência: com o indicador na tela e você 112, o espaço era de 336 px, por isso a rodada 1 tinha só os nomes. A rodada 2 ganha altura tirando o indicador durante os cartões (+92 px até y 1440), passando você a 96 e pondo as funções numa linha só (cabe: a maior mede 591 px e o texto tem 591 + 24 + 112 = 727 de 780).

## 6. Revisão (tela 7, uma tela, ≈ 8,5 s)

Você 112 (y 664–776); conector 784–808.

| Elemento | Medida / posição |
|---|---|
| Peça herói | 320×400, x 380–700, y 816–1216, raio 26. Conteúdo: barra de título (28 px), imagem, 2 linhas |
| Revisor | bloco **160** ativo, **encostado** à esquerda (x 196–356, 24 px da peça), centro y 872 (altura do título da peça); rótulo "Revisor" 44 px (y 972–1020) |
| Checklist | à direita (x 724–928, 24 px da peça), topo y 896 (abaixo do título que vaza); itens 40 px, glifo 36 px, 16 px entre itens: **Marca ✓ · Formato ✓ · Texto / ajustar** (✓ azul `#4A7FF3`; "ajustar" com o glifo `volta`, em azul, 36 px na 2ª linha) |
| Erro ilustrativo | a barra de título **vaza 10% da margem direita** do cartão (texto cortado) e ganha **contorno tracejado azul** (`4 12`, 4 px, 10 px de afastamento) |
| Selo de exemplo | `EXEMPLO ILUSTRATIVO`, mono 32 `--cor-texto-3`, centrado no eixo, y 1240 (abaixo da peça) |
| Ida até a Criação (`07b`) | a peça encolhe a 160×200 e **desce pelo eixo** até y 1020–1220, entre **Redator** (112, x 324–436, aceso) e **Diretor de arte** (112, x 644–756, inativo); o trilho azul se desenha de 784 a 1012 atrás dela |
| Correção visível | só o Redator acende; a barra que vazava encolhe e vira **duas linhas mais curtas dentro da margem** (80% e 52% da largura útil), 0,6 s |
| Volta e selo (`07c`) | a peça sobe e volta a 320×400 no mesmo lugar; "ajustar" vira **Texto ✓**; o selo azul **"Revisado"** (56 px de altura, texto 36 px `--cor-fundo` sobre `#4A7FF3`) pousa no canto inferior direito da peça (x 664, y 1132; entra 36 px na peça) |

Sequência (tempos relativos ao início da tela): 0,0–0,8 os cartões se juntam numa peça; 0,8–1,2 o revisor encosta (`expo.out`); 1,7 cartela completa; 1,9–2,5 **linha de leitura** (4 px azul, da borda direita do revisor até 16 px além da peça) desce sobre a peça; 2,0 / 2,3 / 2,6 os três itens entram; com o 3º, o contorno "ajustar" e o selo de exemplo; 3,4–4,0 a peça desce até a Criação; 4,0–4,8 correção; 4,8–5,4 a peça sobe; 5,5 Texto ✓; 5,9–6,3 selo Revisado; parado até 8,5.

## 7. Componentes usados (medidas 9:16; sistema completo em `art-direction.md` §15)

Você 160/112 · bloco de agente 240/160/112 (raio 0,27 × lado, borda 3, glifo 0,55 × lado com traço renderizado de 4 px) · peça 320×400 / 220×275 / 160×200 (raio 0,08 × largura) · fatia 40×50 · balão 680 (texto 48) · mini-balão ≥ 360×88 (texto 40) · botão 480×112 (texto 52, gap 24) · pílula bloqueada 480×112 + cadeado 48 + linha 36 · rótulo 44 (+ sub 36), "Você" 52, nome em grupo 40 · linhas 4 px, tracejado `4 12` · check teal 64 só na aprovação e na peça · selo azul "Revisado" 56 · checklist 40 · indicador (nós 20/28, nomes 36).

## 8. Comps gerados (`criacao/comps-vertical-v02/`)

**Rodada 2 (grade +48):** `01-capa` · `02-pedido` · `03-diretor` · `04-perguntas` · `05b-cartao-estrategia` · `05c-cartao-criacao` · `05d-cartao-producao` · `05e-cartao-qualidade` · `05f-equipe-organograma` · `06-texto-visual` · `07a-revisao-ajustar` · `07b-revisao-correcao` (extra) · `07c-revisao-revisado` · `08-volta` · `09-decisao` · `10-publicar` · `11-final` · `12-assinatura` — cada um em `.html`, `.png` e `-grade.png`; `folha.png` e `folha-grade.png` (360 px por comp). `_verificacao.json` registra as fontes carregadas e a checagem automática de caixas de texto (nada fora de x 150–930; nada abaixo de y 1348, ou 1440 nos cartões; indicador até 1460; nada acima de y 298): **0 ocorrências** nos 18 quadros. A rodada 1 (15 quadros, grade antiga) fica em `_rodada1/`. Fontes: só "MX Display / MX Texto / MX Mono" dos arquivos do projeto (`@font-face` sem `local()`), conferidas via `document.fonts`.

Detector Impeccable (`impeccable detect --json criacao/comps-vertical-v02`): 1 aviso na primeira passada (`monotonous-spacing` no organograma: 4 px em 71% dos espaços) — real; resolvido com um degrau a mais entre o título do grupo e os nomes (margem de 8 px somada ao entrelinha, contra 4 px entre nomes), que separa título e lista. Segunda passada: **0 achados**. Rodada 2: **0 achados**.

## 9. Notas de produção

- Reaproveitar `criacao/componentes.css` (classes) e as fórmulas de `componentes.mjs` (medidas). Glifo novo: `cadeado` (desenho em `componentes.mjs`; o `graphic-designer` cria `producao/recursos/glifos/cadeado.svg`). O glifo `corrige` não é usado no vertical.
- Glifos com `vector-effect: non-scaling-stroke` e `stroke-width: 4` no SVG: traço de 4 px em qualquer tamanho.
- Estado inativo = cor sólida `#4C67A3` (borda, glifo e texto ≥ 40 px) com preenchimento `--cor-fundo`. Nunca opacidade para dizer "inativo"; opacidade só em entrada/saída.
- Validação: `npx hyperframes check`; quadros de inspeção em cada tela reduzidos a 360 px e comparados com os comps; `node ferramentas/validar-midia.mjs <arquivo> --formato linkedin-video-vertical` e `--formato instagram-reels`.
- Versões: `motion-vertical-v02.mp4` (+ `-sem-cta`) e `motion-vertical-capa-v02.png` (quadro 0); v01 preservada.

## 10. Desvios em relação à crítica e ao roteiro (para o CD)

| # | Ponto | Pedido | Feito | Motivo |
|---|---|---|---|---|
| 1 | Funções dos especialistas na equipe | Cartões de grupo com bloco + nome + função (CD, rodada 2) | **Feito** (5b–5e). Funções numa linha a 32 px (o roteiro quebra em 2 linhas a 34 px, medida da L3) e 05f sem glifos | Uma linha cabe (máx. 591 px) e é o que faz a Produção caber até y 1440; glifos no 05f: ver §5 |
| 2 | Rótulos de "Você" (112) e do diretor na equipe | Rótulo sempre abaixo | Sem rótulo nas telas 3–10 para "Você" 112 (regra do componente: rótulo só com a pessoa herói) e sem rótulo do diretor na tela 5 (o roteiro pede até a 5f); Você 96 só nos cartões | Altura do palco (com o rótulo, a Produção chegaria a y ≈ 1506); os dois já foram nomeados; o diretor é o "Ele" da cartela |
| 3 | Diretor na tela 4 | 240 | 160 (rótulo parado no lugar) | Os dois mini-balões ficam na tela juntos (roteiro) e precisam de 281 px de corredor; com 240 sobram 201 |
| 4 | Você na tela 8 | "Você volta a 160" (roteiro) | Fica 112 até a 10; volta a 160 na 11 | Com 160 + rótulo, peça + 2 botões passam de y 1300 na tela 9; crescer na 8 e encolher na 9 seria um vai e vem sem motivo |
| 5 | Destaque de 3 linhas na capa | Faixa de texto | **Resolvido na rodada 2:** com a grade +48 a pergunta fica em y 310–628 (60 px abaixo da interface) | — |
| 8 | Indicador | y ≈ 1404 (CD) | y 1388 | Com 1404 os nomes (36 px) terminariam em 1473, passando do limite de 1460 para texto lido |
| 6 | Mini-balões | Cauda no eixo | Sem cauda; quem fala = cor (azul de agente × papel) + movimento | Com os dois empilhados, a cauda da pergunta atravessaria a resposta |
| 7 | Cadeado na pílula "Publicar" | Pedido do CD | Feito | Conflita com a nota antiga da L7 ("sem cadeado") e com o Faça/Não faça §11 (cadeado = imaginário de rastreamento). Desenho calmo, cor inativa, sem alerta |
