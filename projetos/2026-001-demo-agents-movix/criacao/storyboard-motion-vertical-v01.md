# Storyboard — Motion vertical "Do pedido à aprovação" (9:16)

> Projeto: `2026-001-demo-agents-movix` · Agente: art-director (composição, escala e movimento) · Skills: `direcao-de-arte`, `hyperframes` (`references/types/vertical.md`), `impeccable` (crítica) · Data: 2026-12-08 · Versão: **v01**
> Formato: **1080×1920**, 30 fps, **sem áudio** (trilha licenciada PENDENTE) · Duração: **45,0 s** (roteiro vertical v01) · Validar em `linkedin-video-vertical` e `instagram-reels` (zona segura `zona_segura_vertical`); serve também a `tiktok-video`
> Base: **`criacao/roteiro-motion-vertical.md` v01 (texto literal, quebras de linha e tempos: ele manda)**, `criacao/creative-concept.md` (conceito "O circuito: começa em você, termina em você"), `criacao/art-direction.md` §1–§8 e §14.5, `criacao/tokens.css` (tokens `--v-*`, `--escala-v-*`, `--anel-v-*`), `criacao/storyboard-motion-horizontal.md` (v02 + adendo v03), `ferramentas/formatos.json`.
> Este documento define **composição, escala e movimento**; o texto e os tempos são os do roteiro (citados abaixo só para posicionar). Se o roteiro mudar, as posições continuam valendo enquanto o texto couber nas capacidades da tabela "Escala".
> Status: **RECOMENDAÇÃO (não aprovada)**. Produção: `motion-director` (HyperFrames + GSAP, mesmos glifos e tokens do horizontal).
> Prova: os quadros-chave (capa, balão, equipe, decisão) foram prototipados em HTML com os tokens e as fontes do projeto e renderizados a 1080×1920 (arquivos de teste fora do repositório). As medidas abaixo saíram desse protótipo.

## Ideia de composição

**Não é o horizontal encolhido.** No 16:9 o anel inteiro fica ao lado das frases e a câmera passeia por ele. No 9:16 a área que a interface das redes deixa livre é quase um retângulo 4:5 (768×960 px), então a história vira **uma sequência de telas empilhadas, uma ideia por tela** (as 14 telas do roteiro): **frase em cima, um objeto grande embaixo**. O anel é o **mapa** que abre o filme (a promessa, na capa) e reaparece inteiro quando a peça volta para você (a resposta). No meio, a câmera "entra" e mostra cada parte em tela própria: o diretor, a equipe em coluna, o texto e o visual, a revisão.

Mesma linguagem do horizontal: fundo azul-noite, teal só para a pessoa e a decisão dela, blocos azuis para todos os agentes (o diretor também), o cartão de papel que ganha forma, os mesmos glifos (`producao/recursos/glifos/`), as mesmas curvas e durações (`art-direction.md` §8). A pessoa ocupa **o mesmo lugar** no primeiro quadro, na volta da peça (5a) e na frase final (6a), o que fecha o ciclo e faz o laço do feed emendar (recomendação do roteiro).

## Zona segura e grade (1080×1920)

| Zona | Medida | Uso |
|---|---|---|
| **Zona segura** (`formatos.json` → `zona_segura_vertical`) | **x 120–888, y 288–1248; abaixo de y 840, x ≤ 780** (trilho de botões do TikTok) | **Tudo** o que é lido ou faz parte da história: texto, rótulos, pessoa, diretor, nós numerados, cartão, botões, logo |
| Faixa superior (y 0–288) | barra de status e busca | Só fundo e vinheta |
| Faixa inferior (y 1248–1920) | legenda do post, nome da conta, botões | Só fundo, vinheta e o brilho do diretor (decoração). Fica escura de propósito: é onde a plataforma escreve a legenda, e o escuro a deixa legível |
| Faixa direita (x > 888; x > 780 abaixo de y 840) | trilho de ações | Nada essencial |
| **Faixa de texto** | x 120–888, **y 288–640** | Indicador de fase em y 296–360 (nó 64 px centrado em (152, 328), número mono 34; nome Inter 600 48 px a partir de x 200). Cartela a partir de **y 384** (ou y 300 quando não há indicador), alinhada à esquerda em x 120 |
| **Faixa do circuito** | x 120–780 (888 acima de y 840), **y 664–1248** | O objeto da tela |
| Eixo dos objetos | **x 470** | Todo objeto centrado usa esse eixo (centro útil entre a margem de 120 e o limite de 780 + folga). O texto fica alinhado à esquerda em x 120 |

Espaços mínimos: rótulo ↔ o próprio objeto 16–24 px; rótulo ↔ qualquer outra linha ou objeto 32 px; faixa de texto ↔ circuito 24 px. Nada que é lido encosta na borda da zona segura.

## Escala (px reais no canvas 1080×1920)

O vídeo vertical ocupa a tela inteira do celular (~390 px de largura, fator ≈ 0,36): os valores são menores que os do horizontal em px de canvas, mas bem maiores na tela do telefone.

| Token | Uso | Família / peso | Tamanho | No celular | Capacidade |
|---|---|---|---:|---:|---|
| `--escala-v-destaque` | Pergunta de abertura (tela 1), frase final (6a) | Display 600, lh 1,02, -0,03em | **96 px** | ≈ 35 px | ≤ 3 linhas, ≤ 16 caracteres por linha ("à peça pronta," e "A palavra final" cabem) |
| `--escala-v-cartela` | Cartelas | Display 600, lh 1,06, -0,025em | **80 px** | ≈ 29 px | **≤ 3 linhas, ≤ 20 caracteres por linha** (medida 768 px). 3 linhas a partir de y 384 terminam em y ~640. As quebras do roteiro (≤ 18 caracteres) cabem |
| `--escala-v-indicador` | Nome da fase | Texto 600 | **48 px** | ≈ 17 px | 1 palavra |
| `--escala-v-voce` | "Você" | Texto 600, teal | **48 px** | ≈ 17 px | — |
| `--escala-v-balao` | Pedido no balão | Texto 500, lh 1,2, `--cor-papel-texto` | **48 px** | ≈ 17 px | 4 linhas curtas (≤ 18 caracteres), como no roteiro |
| `--escala-v-rotulo` | Grupos, "Texto"/"Visual", botões, "Publicar" | Texto 600 | **44 px** | ≈ 16 px | 1–2 palavras |
| `--escala-v-mono` | `PESSOA`, `AGENTE DE IA`, `EXEMPLO ILUSTRATIVO` | Mono 500, caixa alta, 0,04em | **32 px** | ≈ 11,5 px | 1 linha ("EXEMPLO ILUSTRATIVO" ≈ 390 px: cabe numa linha dentro do balão; não precisa quebrar) |
| Sobretítulo e CTA | "Estúdio criativo da Movix"; "Passo a passo completo no carrossel." | Texto 500, `--cor-texto-2` | **40 px** | ≈ 14 px | Sobretítulo: 1 linha (≈ 470 px; a quebra em 2 linhas do roteiro é opcional). CTA: 2 linhas, ≤ 620 px de largura |

Nada abaixo de 32 px (a referência do HyperFrames pede ≥ 28 px). Objetos: anel traço 5 px · nós 64 px · blocos de agente 80 px (glifo 48, raio 22) na tela da equipe e 96 px (glifo 56) na revisão · diretor 160 px (glifo 92) na tela 2b–2c, 112 px na equipe, 128 px no mapa · pessoa 96 px · cartão 72×90 no mapa, 96×120 na revisão · selo de aprovado 64 px.

## Geometria do mapa (o anel no 9:16)

| Elemento | Posição / medida |
|---|---|
| Anel | centro **(470, 1030)**, **raio 220**, traço 5; interrompido ±10° nos nós e ±24° na pessoa; chevron 16 px no meio de cada trecho |
| Você (0°) | figura 96 px em **(470, 810)** (y 762–858). Rótulo numa linha **acima** da figura, centrado em x 470: "Você" (48 px teal) + `PESSOA` (mono 32, alinhado pela linha de base, 20 px de espaço), y ~694–742 |
| Nós | 1 (679, 962) · 2 (599, 1208) · 3 (341, 1208) · 4 (261, 962). Base dos nós 2 e 3 em y 1240 (dentro da zona) |
| Diretor | bloco 128 em (470, 1030), anel externo a 10 px, brilho radial de 720 px (pode passar da zona: é decoração) |
| `AGENTE DE IA` | mono 32, `--cor-linha`, **acima** do diretor, centrado, y ~898–936 (40 px abaixo da figura, 30 px acima do bloco, dentro do anel) |
| Cartão no anel | 72×90; quando para num nó, estaciona do lado de fora, ≥ 16 px do nó, sempre com x ≤ 780 abaixo de y 840 |

## Plano de cenas (14 telas do roteiro)

| Tela | Tempo (roteiro) | Composição (posições aproximadas em px) | Texto (roteiro, resumido) | Tamanhos | Movimento e transição |
|---|---|---|---|---|---|
| **1 · Abertura / capa** | 0,0–4,5 | **Quadro 0 = capa** (ver "Capa"). Faixa de texto: pergunta em x 120, topo y 300, 3 linhas (y 300–594); sobretítulo abaixo dela, y 618–666 (abaixo, não acima, para não virar *kicker*, como no horizontal). Circuito: o **mapa apagado** (anel em `--cor-linha-inativa`, nós sem número, só os dois trechos que tocam a pessoa em teal; diretor sem rótulo); pessoa teal 96 px em (470, 810) com "Você · PESSOA" acima (y 694–742) | Estúdio criativo da Movix · Do pedido / à peça pronta, / o que acontece? · Você | 96 · 40 · 48/32 | Quadro 0 já montado (ver "Capa"). 0,3–4,0 s: aproximação lenta só da camada do circuito (escala 1,00 → 1,04, `power2.inOut`), para o quadro não ficar parado. 4,2–4,5 s: textos saem com desfoque (0,25 s); anel, nós e diretor saem (opacidade → 0, 0,35 s, `power3.in`). **A pessoa fica**, no mesmo lugar: é o fio do filme |
| **2a · O pedido** | 4,5–9,0 | Indicador "1 Entender". Pessoa (470, 810) com rótulo. **Balão** abaixo dela, centrado no eixo: largura ≤ 600 (x ~170–770), topo y 880, raio 28, padding 36/40, cauda no topo apontando para a pessoa; texto 48 px em 4 linhas (y ~916–1146); selo `EXEMPLO ILUSTRATIVO` **dentro** do balão, última linha, alinhado à direita, mono 32 `--cor-papel-texto-2` (6,98:1). Altura ≈ 346 px (y 880–1226) | 1 Entender · "Quero um carrossel / do Movix Track / no Instagram. / Até sexta." + EXEMPLO ILUSTRATIVO | 48 · 48 · 32 | Balão nasce da pessoa (escala 0,35 → 1 a partir da cauda, 0,8 s `expo.out`) e fica imóvel até a leitura terminar (mínimo do roteiro: 4,1 s) |
| **2b · O diretor recebe** | 9,0–12,0 | Pessoa e rótulo continuam no alto (470, 810), a 100% (ela é pequena perto do diretor, como pede o roteiro). **Diretor 160 px** (glifo 92) em (470, 1050), brilho atrás; `AGENTE DE IA` acima dele (y ~912–950). O balão vira o cartão 72×90 e desce até o diretor | Cartela: Um diretor de IA / recebe o pedido · Rótulo: AGENTE DE IA | 80 · 32 | **Levar junto:** o balão encolhe para cartão e desce (0,85 s `power2.inOut`, desfoque até 6 px no meio) enquanto o diretor acende (escala 0,88 → 1, `expo.out`) e o brilho cresce. Rótulo entra junto com o diretor |
| **2c · Perguntas** | 12,0–14,5 | Mesma tela. Pílulas de papel 96×40 sobem do diretor até a pessoa (x 430) e descem com ponto teal (x 510): a troca curta | e pergunta / o que falta. | 80 | 2 subidas e 2 descidas, 0,6 s `power2.inOut` cada, como no horizontal |
| **3a · Ele escolhe** | 14,5–17,0 | **Tela da equipe.** A pessoa sai para cima (opacidade → 0, 0,35 s). O diretor viaja e encolhe para **112 px em (176, 720)** (x 120–232); `AGENTE DE IA` à direita dele (x 256, y 701–739). Do diretor desce uma **linha-tronco** tracejada (x 176, y 792–1172, `3 12`, 3 px, `--cor-linha-inativa`) com 4 ramos curtos (x 176 → 216) para **4 linhas de grupo, em coluna, na ordem do processo**: centros em **y 872 · 972 · 1072 · 1172**. Cada linha: nome do grupo em x 232 (44 px) e blocos de 80 px a partir de **x 488**, 12 px entre eles. Estratégia (pesquisador, estrategista) · Criação (redator, diretor de arte) · Produção (designer, vídeo, 3D tracejado; termina em x 752) · Qualidade (revisor). É uma árvore: nenhuma linha cruza outra | Ele escolhe / quem participa. · Estratégia · Criação · Produção (Qualidade apagada) | 80 · 44 (aceso `--cor-linha`; apagado `--cor-linha-inativa`, texto grande) · blocos 80/48 | **A etapa se abre:** diretor viaja (0,8 s `power2.inOut`); tronco se desenha para baixo (0,5 s `sine.inOut`); linhas de grupo entram de cima para baixo (`expo.out` 0,7 s, 80 ms entre elas). 15,5–16,5: Estratégia, Criação e Produção acendem; Qualidade fica a 55% |
| **3b · Especialistas** | 17,0–20,5 | Mesma tela, parada. Indicador "2 Planejar" (17,0). A linha **Estratégia** fica ativa (nome em `--cor-texto`, blocos com borda 3 px); as outras descem a 55% | 2 Planejar · Especialistas / de IA, cada um / com uma função. | 48 · 80 (3 linhas, até y ~640) | Só a troca de cartela e de destaque (0,3 s). "A frase é a única coisa nova na tela" (roteiro) |
| **3c · Texto e visual** | 20,5–24,0 | Indicador "3 Criar". Criação e Produção ativas. ~20,8: **dois cartões saem dos blocos de Criação** e crescem até **290×362** cada, lado a lado: x 140–430 e 470–760, y 700–1062; a árvore recua para 15%. Rótulos "Texto" e "Visual" centrados sob cada cartão, y 1086–1144. O "Texto" ganha linhas; o "Visual", bloco de imagem e barra de título, **ao mesmo tempo** | 3 Criar · Texto e visual, / ao mesmo tempo. · Texto · Visual | 48 · 80 · 44 | **Levar junto** (os cartões saem dos blocos que os fazem). Montagem em paralelo ~21,3–23,0. ~23,3–24,0: os dois deslizam um para o outro e viram **uma peça** 96×120 em (470, 800) (`power2.inOut`); a árvore some (0,35 s) |
| **4a · Um revisor** | 24,0–26,5 | **Tela da revisão.** Indicador "4 Revisar". Bloco do revisor 104 px (glifo `revisor`) em (200, 800) (y 748–852) com "Qualidade" acima (x 148, y 676–728). A peça 96×120 em (470, 800) e as **cantoneiras** (caixa 200×236, traço 5, `--cor-linha`) em volta (x 370–570, y 682–918). Embaixo, "quem fez" = blocos de Criação (2 × 96, glifo 56) centrados em x 470, y 1100–1196, com "Criação" à esquerda (alinhado à direita em x 398) | 4 Revisar · Qualidade · Um revisor / confere tudo. | 48 · 44 · 80 | "Qualidade" acende ao entrar (~24,2). **Cantoneiras se fecham** sobre a peça (escala 1,35 → 1, 0,6 s `expo.out`) |
| **4b · Quem fez corrige** | 26,5–29,5 | Mesma tela. **Alça oval** tracejada (`8 8`, 4 px, `--cor-linha`) entre as cantoneiras e Criação, de y 934 a 1084: desce pela direita (x até ~600), sobe pela esquerda (x até ~340); glifo `volta` 48 px no meio (470, 1009). Sem vermelho, sem ícone de erro, sem número | Se precisar, / quem fez corrige. | 80 | Alça se desenha (0,6 s). A peça desce pela direita (1,0 s), Criação acende, a peça sobe pela esquerda (1,0 s), as cantoneiras fecham de novo e a peça recebe o check (teal escurecido sobre o papel, 40 px) |
| **5a · A única pessoa** | 29,5–32,9 | **A câmera sai para o mapa:** a tela da revisão recua (desfoque, 0,35 s) e o anel aparece inteiro (geometria do mapa), trechos 1→4 já azuis, nós e diretor a 28%; a pessoa volta **ao mesmo lugar da tela 1** (470, 810). A peça percorre o último trecho (nó 4 → você) e ele **vira teal**; ao chegar, a peça cresce 1,3× (≈ 94×117) e estaciona à esquerda da pessoa, centro ~(330, 830) (y ~772–888: 30 px abaixo do rótulo, 45 px da figura) | A única pessoa / nesta história / é **você**. ("você" em teal) | 80 | **O objeto vira o mundo** (o mapa volta) + viagem final 1,5 s + **inundação de cor** 0,4 s `power2.inOut`. Depois "todo o resto recua": o anel inteiro (inclusive os trechos teal, que já cumpriram o papel), os nós e o diretor descem a 0% (0,35 s); ficam a pessoa e a peça. O teal continua na pessoa, no selo e no "Aprovar" |
| **5b · E decide** | 32,9–36,1 | Pessoa e peça no alto, como em 5a. **Botões empilhados** abaixo da pessoa, centrados no eixo, mesma largura (~340 px, x ~300–640): "Aprovar" y 960–1048, "Pedir ajuste" y 1064–1152 (pílulas de 88 px, 16 px entre elas). Selo de aprovado 64 px no ombro direito da pessoa | E decide: · [Aprovar] · [Pedir ajuste] | 80 · 44 | Botões entram juntos (`expo.out`, 60 ms entre eles). Toque em "Aprovar" (~34,8): escala 0,96 → 1 + preenchimento teal 0,25 s; selo ~35,05 com `back.out(1.2)` (a única mola do filme) |
| **5c · Publicar?** | 36,1–38,7 | Os botões saem. No lugar deles, a pílula **"Publicar" apagada** (44 px, contorno `--cor-linha-inativa`, texto `--cor-texto-3`), centrada em (470, 1010). Nada sai da tela | Publicar? / Só com sua / autorização. · Publicar | 80 · 44 | Troca com desfoque no mesmo palco. A pílula entra e **não muda mais** (nunca acende, nunca é tocada) |
| **6a · A palavra final** | 38,7–41,4 | Palco limpo: só a pessoa (470, 810) com "Você · PESSOA", **no mesmo lugar do quadro 0**; peça, selo e pílula saem. Frase final em 96 px na faixa de texto (x 120, y 300–496, 2 linhas) | A palavra final / é **sua**. ("sua" em teal) | 96 | Frase palavra a palavra (desfoque 6 → 0). É a "rima" com a capa: mesma pessoa, mesmo lugar, a pergunta virou resposta |
| **6b · Assinatura** | 41,4–45,0 | Frase e pessoa saem (0,35 s). Logo `logo-preto.png` com **540 px** de largura (≈ 93 px de altura), centrado no eixo (x 200–740), y ~820–913. CTA (variável `cta`, só na versão LinkedIn) centrado no eixo, ≥ 47 px abaixo do logo (0,5 × a altura), 2 linhas, y ~960–1060. Parado a partir de ~43,0 s | Logo · Passo a passo completo / no carrossel. (só LinkedIn) | logo 540 · CTA 40 | Logo só com opacidade, desfoque 8 → 0 e escala uniforme 1,03 → 1 (0,5 s `expo.out`). Versão sem CTA (Reels, TikTok, Facebook, LinkedIn antes do carrossel): mesmo tempo, logo sozinho |

Transições usadas (todas com causa visível, as mesmas cinco do horizontal): **levar junto** (balão → cartão; cartões saem dos blocos de Criação), **o objeto vira o mundo** (o mapa volta em 5a), **a etapa se abre / a câmera entra e sai** (diretor → equipe; revisão → mapa), **troca com desfoque no mesmo palco** (todas as cartelas, sempre uma de cada vez: a anterior sai antes de a nova entrar), **inundação de cor** (último trecho vira teal). Sem corte seco, sem *whip*, sem *glitch*, nada em loop.

## Capa (quadro 0 e miniatura)

- O **quadro 0** é a miniatura e o gancho (referência de vídeo vertical: nunca preto, nunca logo, a pergunta já na tela).
- **Recomendação de tempo (para o copywriter e o CD):** o roteiro faz a pergunta entrar em 0,8 s e o sobretítulo em 0,3 s. Para a miniatura funcionar, os dois devem estar **compostos já no quadro 0** (sem entrada palavra a palavra nesta tela). Isso só aumenta o tempo de leitura da tela 1. Se o CD preferir manter a entrada, exportar a capa a partir de um quadro em ~1,5 s e subir como capa personalizada onde a plataforma deixar.
- Composição: pergunta em 96 px (x 120, y 300–594) + sobretítulo 40 px (y 618–666) + mapa apagado com a pessoa teal no topo, rotulada, e o diretor no centro (y 694–1240). É o mesmo desenho da capa do carrossel, o que liga as peças.
- Exportar `motion-vertical-capa-v01.png` (1080×1920, formato `tiktok-capa`) a partir do quadro 0.
- Teste: reduzir a capa a 390 px de largura e conferir o corte central que as grades de perfil usam (~1080×1440, y ~240–1680): pergunta e pessoa inteiras.
- **Laço:** como a pessoa está no mesmo lugar no quadro 0 e na tela 6a, quando o vídeo recomeça sozinho no feed a pergunta volta sobre a mesma figura.

## Leitura

Regra do estúdio (0,5 s + 0,3 s por palavra; última imagem ≥ 2 s) e as regras do roteiro (≤ 8 palavras por cartela, ≤ ~18–20 caracteres por linha, uma ideia por tela). As folgas menores, segundo o roteiro, são as telas 2a e 4a: conferir primeiro no teste com o vídeo animado. Se uma frase não couber nas capacidades da tabela "Escala", quebrar em duas telas, nunca diminuir a letra.

## Notas de produção

- **Ferramenta:** HyperFrames + GSAP no projeto (mesma versão do horizontal), em `producao/arquivos-fonte/motion/motion-vertical/`. Reutilizar fontes, glifos (cópia de `producao/recursos/glifos/`), logo e textura de grão do horizontal. O glifo novo `corrige` (carrossel v03) **não** é usado aqui: o "quem fez" é o grupo Criação, como no horizontal.
- **Estrutura sugerida:** `compositions/mapa.html` (telas 1, 5a–6a), `compositions/diretor-equipe.html` (2a–3c), `compositions/revisao.html` (4a–4b), `compositions/assinatura.html` (6b), com a pessoa e o cartão numa camada que atravessa as cenas (são o fio da história). As passagens entre composições são as transições descritas, não cortes.
- **Fundo:** `--cor-fundo` + vinheta radial `--cor-fundo-profundo` + brilho atrás do diretor + grão estático de 2% (o mesmo do horizontal, contra faixas no H.264). Nunca gradiente linear de tela inteira.
- **Validação:** `npx hyperframes check` sem `outside_safe_zone`; `node ferramentas/validar-midia.mjs <arquivo> --formato linkedin-video-vertical` e `--formato instagram-reels`; quadros de inspeção em cada uma das 14 telas, reduzidos a 390 px; conferir que nenhuma letra passa de x 888 (ou 780 abaixo de y 840) nem sai de y 288–1248.
- **Versões:** `entrega/finais/motion-vertical/motion-vertical-v01.mp4` (versão LinkedIn com CTA) + `motion-vertical-v01-sem-cta.mp4` (Reels, TikTok, Facebook) + `motion-vertical-capa-v01.png`.
- **Áudio:** nenhum. Se entrar trilha licenciada depois, cortar nas trocas de tela do roteiro.

## Crítica da composição (Impeccable, modo *Persuade*)

| Achado | Risco | Decisão |
|---|---|---|
| Encolher o 16:9 para 9:16 deixaria o anel com ~60% do tamanho e o texto minúsculo | Ilegível, "sobra" de vídeo horizontal | Recomposição em telas empilhadas; o anel aparece quando é o assunto (a promessa na capa e a volta para você) |
| Mostrar anel + 4 grupos + 8 blocos ao mesmo tempo em 768×960 | Amontoado (o problema do horizontal v02, pior) | A equipe vira uma tela própria, em coluna, como árvore: linhas que nunca se cruzam |
| Faixa inferior vazia (35% da altura) | Parecer composição errada | É a área da legenda da plataforma: fica escura e calma de propósito; o brilho do diretor passa por ela como atmosfera |
| 14 telas em 45 s | Parecer "slides" | Toda troca nasce de um objeto da tela anterior (pessoa, balão, diretor, cartões, peça); a pessoa atravessa o filme e volta ao mesmo lugar |
| Botões empilhados embaixo da pessoa | Lembrar tela de aplicativo genérica | Só dois botões, pílulas sem ícone, e o "Publicar" apagado ocupa depois o mesmo lugar: a interface diz "você decide", não "use o app" |

## Histórico

| Versão | Data | Mudança | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Storyboard inicial do motion vertical 1080×1920 (45,0 s, sem áudio), alinhado a `roteiro-motion-vertical.md` v01 (14 telas): zona segura de `formatos.json`, faixa de texto y 288–640 e faixa do circuito y 664–1248, eixo x 470; escala vertical (destaque 96, cartela 80, balão 48, rótulo 44, mono 32); mapa (anel centro 470, 1030, raio 220) na capa e na volta para você; equipe em coluna (árvore); texto e visual; revisão com alça oval; botões empilhados; pessoa no mesmo lugar no quadro 0 e na frase final (laço). Recomendação ao CD: pergunta composta já no quadro 0 | Pedido do usuário (rodada v03) |
