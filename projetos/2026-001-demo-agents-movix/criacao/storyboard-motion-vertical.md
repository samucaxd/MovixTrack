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

## 1. Por que o v01 falhou (resumo da causa raiz)

A zona segura `x 120–888` foi tratada como caixa e virou o eixo (x 470, 70 px à esquerda do centro). Texto à esquerda e objetos centrados criaram dois sistemas, e cinco eixos diferentes em 45 s. A faixa inferior ficou vazia por regra. **No v02 a zona segura é limite; o eixo é o centro do canvas.**

## 2. Grade (px do canvas)

| Zona | Medida | Regra |
|---|---|---|
| Eixo | **x 540** | Tudo centrado nele: cartelas, pessoa, estação, rótulos, botões, logo, CTA. Pares simétricos (cartões Texto/Visual, colunas do organograma, revisor ↔ checklist) se equilibram em torno dele |
| Área viva | **x 150–930** (margens 150/150) | Nenhuma letra fora. Livra o trilho de ações (x ≥ 940) |
| Interface (HIPÓTESE, conferir nos gabaritos) | topo y 0–250 · trilho x ≥ 940, y ≈ 860–1600 · legenda/conta y ≈ 1460–1800 · barra y 1800–1920 | Só fundo |
| Faixa de texto | **y 300–590** | Cartela centrada, **ancorada pela base em y 580** (a linha de cima sobe conforme o número de linhas). 88 px, até 3 linhas (3 linhas = y 300–580). Destaque 104 px: 2 linhas = y 368–580; **3 linhas = y 262–580** (só a capa; ver Desvios) |
| Palco | **y 640–1300**, centro óptico (540, 970) | Pessoa e estação. Primeiro objeto em y 664 (84 px abaixo da base da cartela) |
| Faixa suave | **y 1300–1460** | Só o indicador de 4 etapas (centro dos nós em y 1356, nomes y 1382–1425) |
| Ritmo | base 8: 16 / 24 / 40 / 80 / 120 | Rótulo a 20 px do objeto; 40 px entre grupos; conector termina a 8 px do objeto |

Desenhada por cima de cada comp em `*-grade.png` (eixo magenta, margens ciano, faixa de texto amarela, palco e faixa suave verdes, interface em vermelho).

## 3. Estrutura de movimento

- **Trilho fixo no eixo 540.** "Você" ancorado pelo **topo em y 664** o filme inteiro: 160 px (herói, com o rótulo "Você" 52 px teal abaixo, y 844–901) nas telas 1, 2 e 11; **112 px (coadjuvante, sem rótulo, y 664–776)** nas telas 3–10. A troca 160 ↔ 112 escala a partir do topo (`transform-origin: 50% 0`), 0,5 s `power2.inOut`, e o rótulo sai/entra junto (0,25 s). Nunca sai, nunca é substituído.
- **Estação** abaixo da pessoa, que troca de conteúdo: diretor (telas 1, 3, 4) → equipe (5) → cartões (6) → revisão (7) → peça com você (8–10).
- **Regra de direção:** o pedido **desce** (você → estação); a peça **sobe** (estação → você). A correção repete a regra em escala menor (desce até a Criação e sobe).
- **Um objeto viajante:** o balão vira a peça (tela 3), entra no diretor, sai dele em fatias para os grupos (5), renasce como os cartões Texto/Visual (6), vira **uma** peça 320×400 (7) e sobe até você (8). Sem desfoque em objeto que se desloca.
- **Uma novidade por vez:** o objeto chega, depois o rótulo, depois a cartela; degraus de 0,25–0,35 s; stagger total ≤ 0,5 s.
- **Curvas:** entradas `expo.out` 0,5–0,8 s · saídas `power3.in` ≤ 0,35 s · deslocamentos `power2.inOut` 0,55–0,9 s · desenho de linha `sine.inOut` · a única mola é a escala do check de aprovação (`back.out(1.2)`).
- **Texto:** cartela entra por linha (stagger 0,1 s, 0,35 s, `power2.out`, desfoque ≤ 4 px só na entrada); sai em 0,25 s. Quebras de linha = as do roteiro (`/`).
- **Indicador de 4 etapas** (Entender · Planejar · Criar · Revisar) da tela 3 à 10, parado na faixa suave; só o estado muda (0,3 s). Sai na 11.
- **Fundo liso** `--fundo-cena` + grão estático 2% neutro (contra faixas no H.264). Sem brilho radial, sem vinheta colorida.

## 4. As 12 telas

Tempos do roteiro v02 (exceto a equipe, ver §5). Posições = comps (`comps-vertical-v02/`). "Entende em < 3 s" = o que o espectador precisa captar ao bater o olho.

| Tela (comp) | Tempo | Composição (px) | Entradas e saídas | Entende em < 3 s |
|---|---|---|---|---|
| **1 · Capa** (`01-capa`) | 0,0–5,0 | Cartela destaque 104 px "Do pedido / à peça pronta, / o que acontece?" (y 262–580). Você 160 (y 664–824) + "Você" (844–901). Trilho **tracejado inativo** 909–969. Diretor **240** inativo (fundo, borda e glifo `#4C67A3`), y 977–1217, **sem rótulo** | Quadro 0 já montado (é a capa). 4,7–5,0: cartela sai por linha; o diretor sai (0,3 s `power3.in`); você fica | Uma pergunta e uma pessoa; embaixo dela, alguém esperando |
| **2 · O pedido** (`02-pedido`) | 4,9–9,6 | Você 160 + rótulo. Balão 680 px (x 200–880), topo y 941, cauda no eixo apontando para você (tip y 919); texto 48 px em 4 linhas do roteiro; selo `EXEMPLO ILUSTRATIVO` (mono 32) dentro, à direita; base ≈ y 1288. Sem cartela, sem indicador | Balão nasce da cauda (escala 0,35 → 1, origem no topo central, 0,7 s `expo.out`). Fica parado | "Essa pessoa pediu isto" |
| **3 · O diretor recebe** (`03-diretor`) | 9,6–16,2 | Você → 112 (rótulo sai). Conector **sólido azul** 784–969. Peça mínima 160×200 descendo pelo trilho, entrando por trás do diretor. Diretor **240** ativo (preenchimento azul principal), y 977–1217; rótulo "Diretor · agente de IA" 44 px (y 1237–1285). Cartela 88 px "Um diretor de IA / recebe o pedido". Indicador: Entender | 9,6–10,1 indicador; 9,6–10,4 balão encolhe para a peça (0,4 s) e desce (0,55 s `power2.inOut`) enquanto você vai a 112; 10,4–10,7 diretor acende no contato (inativo → ativo, cor sólida 0,3 s); 10,7 rótulo; 11,0 cartela | "O pedido desceu para um diretor, que é IA" |
| **4 · Perguntas** (`04-perguntas`) | 16,2–21,3 | Diretor passa a **160** (y 1057–1217), rótulo parado no mesmo lugar: abre o corredor 776–1057. Mini-balão do diretor (azul de agente, borda 3) "Para qual público?" + selo, y 800–931; mini-balão seu (papel) "Quem tem carro.", y 949–1029. Conector sólido 784–1049. Cartela "e pergunta / o que falta." | 16,2–16,6 diretor 240 → 160 (escala a partir da base) + cartela; 16,9 pergunta **sai do diretor e sobe** até y 800 (0,5 s); 18,0 resposta **sai de você e desce** até y 949. Os dois ficam | "Ele pergunta; você responde" (cor = quem fala, movimento = direção) |
| **5 · Equipe** (`05a`, `05b`) | 21,3–≈37 (proposta §5) | Diretor **112** no topo da estação (y 816–928), conector 784–808. Organograma da L3 em 2 colunas simétricas: centros x 335 (Estratégia, Criação) e 745 (Produção, Qualidade); grupos 44 px azul, nomes 40 px; espinha no eixo 540 (y 936–1204) com um ramo por grupo, 16 px antes do título. Estratégia/Produção y 960; Criação y 1132; Qualidade y 1180; base y 1284. Cartelas "Ele escolhe / quem participa." → "Especialistas / de IA, cada um / com uma função." Indicador: Planejar | Ver §5 | "Um diretor distribui o trabalho para quatro grupos de especialistas" |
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

### A sequência desenhada

**Uma estrutura só, parada, que acende grupo a grupo** — a L3 em movimento, sem trocar o desenho cinco vezes:

| Momento | Tempo (proposta) | O que acontece |
|---|---|---|
| 5a · Estrutura | 21,3–24,5 | Você 112 fica; o diretor 160 → 112 sobe para y 816 (0,6 s `power2.inOut`) e o rótulo dele sai (0,25 s). A espinha se desenha do diretor para baixo (0,5 s `sine.inOut`) e os quatro grupos entram de uma vez **em cor inativa sólida** (`#4C67A3`, 3,28:1, texto ≥ 40 px), com os nomes já legíveis. Cartela "Ele escolhe / quem participa." |
| 5b · Estratégia | 24,5–27,0 | O ramo de Estratégia acende (azul, 0,3 s); uma **fatia** (papel 40×50) sai do diretor e corre pela espinha e pelo ramo (0,6 s `power2.inOut`); ao tocar o título, o grupo acende (título azul `#4A7FF3`, nomes `#F4F7FC`, 0,3 s). Comp `05a` |
| 5c · Criação | 27,0–29,5 | Mesmo gesto, ramo de Criação |
| 5d · Produção | 29,5–32,3 | A fatia vai **só ao Designer** (roteiro: o pedido é um carrossel). Diretor de vídeo e Artista 3D **continuam inativos** (cor sólida), legíveis: "nem todo pedido usa a equipe toda", mostrado sem cartela |
| 5e · Qualidade | 32,3–34,5 | Última fatia |
| 5f · Equipe completa | 34,5–37,4 | Nada se mexe; troca a cartela para "Especialistas / de IA, cada um / com uma função." Organograma completo parado (comp `05b`) |

Duração da equipe: **≈ 16 s** (roteiro v02: 31,5 s). Cada grupo fica ≥ 0,5 s + 0,3 s × (nomes do grupo) depois de acender. **Total do filme com esta equipe: ≈ 73 s** (roteiro: 88,7 s).

**Funções por especialista:** saem do 9:16 (ficam na L3, que é a peça de consulta, e no roteiro como referência). Se o CD quiser a função na tela, a única forma que cabe sem quebrar a grade é **uma cartela por grupo no lugar de "Ele escolhe quem participa."** durante 5b–5e (ex.: o copywriter junta as duas funções de Estratégia numa frase de até 8 palavras a 88 px). Isso dá ao "o que faz" a letra maior do filme e mantém a estrutura parada. Decisão do CD + texto do copywriter.

**Rótulos nesta cena:** "Você" (112) e "Diretor · agente de IA" não aparecem embaixo dos objetos: a pessoa é a única silhueta teal desde a capa; o diretor é o mesmo bloco com o mesmo glifo das telas 3–4 e é o "Ele" da cartela.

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

`01-capa` · `02-pedido` · `03-diretor` · `04-perguntas` · `05a-equipe-grupo1` · `05b-equipe-organograma` · `06-texto-visual` · `07a-revisao-ajustar` · `07b-revisao-correcao` (extra) · `07c-revisao-revisado` · `08-volta` · `09-decisao` · `10-publicar` · `11-final` · `12-assinatura` — cada um em `.html`, `.png` e `-grade.png`; `folha.png` e `folha-grade.png` (360 px por comp). `_verificacao.json` registra as fontes carregadas e a checagem automática de caixas de texto (nada fora de x 150–930, nada abaixo de y 1300 além do indicador, nada acima de y 250): **0 ocorrências** nos 15 quadros. Fontes: só "MX Display / MX Texto / MX Mono" dos arquivos do projeto (`@font-face` sem `local()`), conferidas via `document.fonts`.

Detector Impeccable (`impeccable detect --json criacao/comps-vertical-v02`): 1 aviso na primeira passada (`monotonous-spacing` no organograma: 4 px em 71% dos espaços) — real; resolvido com um degrau a mais entre o título do grupo e os nomes (margem de 8 px somada ao entrelinha, contra 4 px entre nomes), que separa título e lista. Segunda passada: **0 achados**.

## 9. Notas de produção

- Reaproveitar `criacao/componentes.css` (classes) e as fórmulas de `componentes.mjs` (medidas). Glifo novo: `cadeado` (desenho em `componentes.mjs`; o `graphic-designer` cria `producao/recursos/glifos/cadeado.svg`). O glifo `corrige` não é usado no vertical.
- Glifos com `vector-effect: non-scaling-stroke` e `stroke-width: 4` no SVG: traço de 4 px em qualquer tamanho.
- Estado inativo = cor sólida `#4C67A3` (borda, glifo e texto ≥ 40 px) com preenchimento `--cor-fundo`. Nunca opacidade para dizer "inativo"; opacidade só em entrada/saída.
- Validação: `npx hyperframes check`; quadros de inspeção em cada tela reduzidos a 360 px e comparados com os comps; `node ferramentas/validar-midia.mjs <arquivo> --formato linkedin-video-vertical` e `--formato instagram-reels`.
- Versões: `motion-vertical-v02.mp4` (+ `-sem-cta`) e `motion-vertical-capa-v02.png` (quadro 0); v01 preservada.

## 10. Desvios em relação à crítica e ao roteiro (para o CD)

| # | Ponto | Pedido | Feito | Motivo |
|---|---|---|---|---|
| 1 | Funções dos especialistas na equipe | Nome + função da L3 para os 8 (roteiro: tudo junto no fim, 44/34 px) | Organograma só com nomes, aceso grupo a grupo; funções ficam na L3 (ou cartela por grupo, se o CD quiser) | Conta do §5: 650 px necessários × 336 disponíveis; nem grupo a grupo cabe com folga |
| 2 | Rótulos de "Você" (112) e do diretor na equipe | Rótulo sempre abaixo | Sem rótulo nas telas 3–10 para "Você" 112 (regra do componente: rótulo só com a pessoa herói) e sem rótulo do diretor na tela 5 | Altura do palco; os dois já foram nomeados; o diretor é o "Ele" da cartela |
| 3 | Diretor na tela 4 | 240 | 160 (rótulo parado no lugar) | Os dois mini-balões ficam na tela juntos (roteiro) e precisam de 281 px de corredor; com 240 sobram 201 |
| 4 | Você na tela 8 | "Você volta a 160" (roteiro) | Fica 112 até a 10; volta a 160 na 11 | Com 160 + rótulo, peça + 2 botões passam de y 1300 na tela 9; crescer na 8 e encolher na 9 seria um vai e vem sem motivo |
| 5 | Destaque de 3 linhas na capa | Faixa de texto y 300–590 | Pergunta 104 px em y 262–580 | 3 linhas de 104 px (lh 1,02) medem 318 px; a 104 a pergunta não fecha em 2 linhas (17 caracteres por linha). Fica 12 px abaixo da zona da interface (250). Alternativa sem desvio: 96 px |
| 6 | Mini-balões | Cauda no eixo | Sem cauda; quem fala = cor (azul de agente × papel) + movimento | Com os dois empilhados, a cauda da pergunta atravessaria a resposta |
| 7 | Cadeado na pílula "Publicar" | Pedido do CD | Feito | Conflita com a nota antiga da L7 ("sem cadeado") e com o Faça/Não faça §11 (cadeado = imaginário de rastreamento). Desenho calmo, cor inativa, sem alerta |
