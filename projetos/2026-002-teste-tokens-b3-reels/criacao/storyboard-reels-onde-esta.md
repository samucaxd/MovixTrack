# Storyboard — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: motion-director · Data: 2026-12-14 · Versão: v01
> Duração total: 15,0 s (450 quadros) · Formato: `instagram-reels` 1080×1920 9:16 · FPS: 30 · Trilha: nenhuma licenciada. Som sintetizado localmente com FFmpeg (pad grave + 2 toques suaves), sem BPM, -14 LUFS.
> Fontes: roteiro `criacao/roteiro-reels-onde-esta.md`, conceito "O ponto" (`criacao/creative-concept.md`), direção `criacao/art-direction.md` §7–§10, tokens `criacao/tokens.css`.
> Decisões do Creative Director aplicadas: território "O ponto"; **sem mão desenhada** (a "palma da mão" é mostrada pela câmera que recua e revela o celular); tagline completa na cartela 5; CTA "Conheça o Movix Track" + logo no quadro final, que fecha o loop.
> Fonte editável: `producao/arquivos-fonte/motion/reels-onde-esta/` (HyperFrames 0.10.23 + GSAP 3.15.0 local).

## Objetos persistentes

| Objeto | Papel | Tamanho por papel |
|---|---|---|
| **O ponto** (teal `#2DD4BF`, único teal do quadro) | pontuação do `?` → o carro no mapa → último brilho antes do logo | Ø 15 px no `?` · Ø 28 px pousado · Ø 18 px na tela do celular a 0,66 |
| **O celular** (placa genérica, sem marca, notch nem botões) | começa com a tela cobrindo o quadro (escala 3,2: o "mapa de fundo" já é a tela) e recua até 0,66 | 3,2 nas cenas 1–3 · 0,66 (277×568, centro 540, 950) nas cenas 3–5 |
| **Mapa abstrato** (SVG procedural, semente fixa, sem texto) | conteúdo da tela; espessura dos traços compensada durante o recuo | ruas 2 px / avenidas 6 px aparentes no plano cheio |

## Cenas

| Cena | Início–fim (s) | Duração | Descrição visual | Câmera | Elementos animados | Técnica | Transição de saída | Áudio | Texto na tela |
|---|---|---|---|---|---|---|---|---|---|
| 1 · Pergunta | 0,0–2,8 | 2,8 | Gancho de 104 px em 3 linhas centradas (y 441–759) sobre o mapa azul-noite; o ponto do `?` é teal | Respiração: escala do mapa de 1,00 a 1,04 em torno do ponto de pouso (sine.inOut); a malha distante deriva (paralaxe) | gancho legível no quadro 0 (opacidade 0,85→1, assenta 12 px, expo.out 0,5 s); mapa sobe de 0,35 a 1 de opacidade (0–0,9 s; ajuda o loop) | kinetic type por linha; glifo `?` com o ponto recortado (clip-path) e substituído pelo objeto "ponto" | o ponto se solta **antes** de a pergunta sair (2,6 s) | pad grave entra com fade de 0,6 s | **Onde está o seu carro agora?** |
| 2 · Dúvida leve | 2,6–4,6 | 2,0 | O ponto cai em arco até (540, 1000) e cresce de 15 para 28 px; a pergunta sai; "Bateu a dúvida?" entra (88 px, y ≈ 470) só depois que a pergunta saiu | tilt de 0° a 6° em X acompanhando a queda | ponto: solta (power2.in, 0,35 s), pousa (expo.out, 0,75 s), x em power2.inOut; gancho sai 2,8–3,15 s (power3.in); cartela entra 3,2 s | queda em 2 etapas sem quique | pouso do ponto (3,7 s) = a resposta | **toque suave** (Mi 5 + harmônico, decaimento de 1,2 s) em 3,7 s | **Bateu a dúvida?** |
| 3 · Virada + recuo | 4,6–6,2 (recuo 5,0–7,0) | 1,6 | Halo teal abre no ponto; "A resposta" entra; a câmera recua e revela que o mapa estava na tela de um celular | **recuo 2,0 s (power3.inOut)**: escala 3,2→0,66, centro 1000→950, rotX 6°→0°, rotY 0→-10°→0 e roll 0→-1,5°→0 (gira de leve "na mão" e para de frente) | halo 0,6→1 (expo.out, 0,9 s); traços do mapa engrossam no mesmo ritmo do recuo; o ponto acompanha o centro da tela e diminui para 18 px | câmera 2.5D CSS (perspective 1800 px) | cartela 3 sai e a 4 entra na mesma posição (lê como frase contínua) | pad | **A resposta** |
| 4 · Payoff | 6,2–9,0 | 2,8 | Celular de frente, abaixo da cartela; o painel do app sobe com anel neutro, rótulo "Seu carro" e 2 barras-esqueleto (sem dados) | celular parado com respiração de 6 px (sine.inOut) | cartela entra 6,45 s; painel sobe 6,9–7,8 s (expo.out) | UI genérica vetorial | cartela sai 8,95 s | pad | **na palma da mão.** |
| 5 · Tagline | 9,0–11,6 | 2,6 | 3 linhas de 88 px (y 300–580) acima do celular, uma frase por batida | celular parado (respiração) | linhas entram em 9,2 / 9,65 / 10,1 s (subida de 24 px + máscara, expo.out 0,6 s); saem juntas 11,65 s | kinetic type por linha | o celular recua: a marca assina | pad | **Seu carro. / Seu controle. / Sempre.** |
| 6 · CTA + assinatura | 11,6–15,0 | 3,4 | O celular recua no eixo Z (-400) e some; o ponto é o último a apagar (12,2–12,6 s); logo oficial de 520 px (y 470–560) e CTA de 60 px (y 628–694) | — | celular z -400 + opacidade (power3.in, 0,6 s); logo entra 12,3 s (16 px, expo.out); CTA entra 12,6 s; ficam até o último quadro | assinatura sem efeitos no logo (só opacidade/posição) | **loop**: último quadro limpo (logo + CTA) corta para o quadro 0, onde o mapa sobe de 0,35 de opacidade, o que suaviza o corte | **toque grave** (Lá 4) em 12,0 s; pad sai com fade 13,6–15 s | **Conheça o Movix Track** + logo |

## Marcas de sincronia

| Tempo (s) | Evento sonoro | Ação visual |
|---|---|---|
| 0,0 | pad grave entra (fade 0,6 s) | gancho legível, mapa acende |
| 3,7 | toque suave (Mi 5) | o ponto pousa no mapa |
| 12,0 | toque grave (Lá 4) | o celular termina de sair; a assinatura começa |
| 13,6–15,0 | pad sai (fade) | logo + CTA parados até o último quadro (loop) |

## Leitura (com a frase completa na tela)

| Cartela | Palavras | Mínimo (0,5 s + 0,3 s/palavra) | Tempo parado e completo |
|---|---|---|---|
| Gancho | 6 | 2,3 s | 0,5–2,8 s = 2,3 s (legível desde o quadro 0) |
| Bateu a dúvida? | 3 | 1,4 s | 3,8–4,55 s = 0,75 s parado (1,35 s visível); RECOMENDAÇÃO para o QA: avaliar se basta (frase curta e já antecipada pelo ponto caindo) |
| A resposta | 2 | 1,1 s | 5,45–6,2 s = 0,75 s parado (1,35 s visível); lida como início da frase da cartela 4 |
| na palma da mão. | 4 | 1,7 s | 7,05–8,95 s = 1,9 s |
| Tagline | 5 | 2,0 s | linha a linha a partir de 9,2 s; completa e parada 10,7–11,65 s |
| CTA | 4 | 1,7 s | 13,2–15,0 s = 1,8 s parado (2,4 s visível) + logo desde 12,3 s |

## Zona segura (`ferramentas/formatos.json` → `zona_segura_vertical`)

- Textos: coluna x 192–888, todos entre y 300 e 694 (faixa superior), centrados em x 540.
- Celular/ponto/painel: x 401–679, y 666–1234 (≤ 780 abaixo de y 840, ≤ 1248). O rótulo do painel fica fora da zona só enquanto o celular está em escala 3,2 e o painel ainda não subiu (não é visível). `hyperframes check`: 0 problemas de layout.
- Fora da zona: só mapa, brilho e vinheta (decorativos).

## Capa (1080×1920)

- `capa.html` na pasta da peça (mesmos tokens e mesmo mapa): pergunta de 112 px em y 452–788 com o ponto do `?` teal, ponto pousado com halo em (540, 1010) e logo de 360 px em y 1150–1212 sobre uma área limpa. Tudo dentro do miolo y 420–1248 (recorte 1:1 do grid ∩ zona segura). Sem CTA na capa.
- Export: Chrome headless `--screenshot --window-size=1080,1920` → `producao/renderizacoes/reels-onde-esta/capa-reels-onde-esta-v01.png`.

## Notas de produção

- Ferramenta: HyperFrames 0.10.23 + GSAP 3.15.0 (local, `node_modules/`) para todas as cenas; FFmpeg para o som (síntese) e a finalização (AAC 192 kbps 48 kHz, loudnorm -14 LUFS / pico ≤ -1,5 dBTP, faststart). Blender não foi usado (art-direction §11).
- Estrutura: `index.html` (raiz: cena + `<audio id="som">`) → `compositions/cena.html` (uma cena contínua; os objetos persistentes não se remontam). Mapa: `node gerar-mapa.mjs` reinjeta o SVG em `cena.html` e `capa.html` (semente fixa, determinístico).
- Assets: fontes Inter Display / Inter (OFL 1.1) em `assets/fontes/` com as licenças, declaradas **sem `local()`**; `assets/logo/logo-preto.png` (versão oficial para fundo escuro, sem alteração); `assets/audio/som-reels-onde-esta-v01.wav` (produção própria). Registro: `producao/recursos/LICENCAS.md`.
- Desvios conscientes da direção de arte: (1) o mini-ponto do painel é um **anel neutro** (`--cor-texto-2`), não teal, para manter a regra "um único teal por quadro"; (2) o rótulo do painel usa 42 px locais (≈ 28 px no quadro), e não 34, para respeitar o piso de leitura de 28 px do `hyperframes check`; (3) a tagline foi para y 300–580 (e não 360–640), para manter ≥ 64 px de respiro até o celular; (4) a avenida curva do mapa foi deslocada para cima, para não cruzar a primeira linha do gancho nem a da capa.
- Interface e mapa genéricos: sem dígitos, endereços, placas, nomes, bússola ou escala. Sem pins, radar, anéis pulsando, vermelho ou alarme.
