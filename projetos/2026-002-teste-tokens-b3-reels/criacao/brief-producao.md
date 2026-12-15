# Brief de produção — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste de medição de tokens.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: art-director · Data: 2026-12-15 · Conceito: "O ponto da pergunta" · Status: RECOMENDAÇÃO (não aprovada)
> Decisões do CD (2026-12-15, HIPÓTESE até aprovação do usuário): tagline na cena 5a; **sem** selo "Interface ilustrativa"; sem trilha, com faixa AAC de silêncio; ajuste de `--ponto` com o motion-director.

## Peça 1 — Reels "Onde está o seu carro agora?" (`instagram-reels`, 1080×1920, 15 s)

**Ideia:** o ponto teal do "?" se solta, desce e pousa na tela do celular, onde vira o marcador do carro.

**Textos finais (literais de `copy.md`; quebras de linha sugeridas com " / "):**

| Cena · tempo (s) | Texto | Estilo |
|---|---|---|
| 1 · 0,0–3,0 | Onde está / o seu carro / agora? | `--escala-gancho` 104 px |
| 2 · 3,0–5,5 | A resposta / está com você. | `--escala-cartela` 88 px |
| 3 · 5,5–8,0 | Na palma da mão. | 88 px |
| 4 · 8,0–11,0 | Sem adivinhar. / Sem complicação. | 88 px |
| 5a · 11,0–13,0 | Seu carro. / Seu controle. / Sempre. | 88 px |
| 5b · 13,0–15,0 | Conheça o Movix Track | `--escala-cta` 56 px, sem ponto final |

Se uma linha passar de 696 px (ex.: "Sem complicação."), reduza **só essa cartela** para 80 px. Nunca mude palavras.

**Visual:** só `criacao/tokens.css`. Fundo liso `--cor-fundo` + grão `--fundo-grao`; display `--fonte-display` 600; CTA `--fonte-texto` 600; cor de texto `--cor-texto`; teal `--cor-resposta` **apenas** no ponto do "?" e no marcador.

**Grade e zona segura:** eixo x 540. Texto em x 192–888, y 300–800, cartela ancorada pela base em y 760; nada de texto abaixo de y 840. Celular `--cel-*` (400×820, x 340, topo 880); marcador em (540, 1080); tudo o que importa na tela em y ≤ 1240. Zona segura `formatos.json` → `zona_segura_vertical`.

**Âncora visual por cena:**

| Cena | Âncora | Área |
|---|---|---|
| 1 | Pergunta branca; ponto do "?" em teal desde o quadro 0 | Faixa de texto |
| 2 | Pergunta sai para cima (`--easing-saida`); o ponto fica, se solta e cai (3,6–5,9 s, `--easing-queda`) | Do texto até (540, 1080) |
| 3 | Celular sobe da base (5,5 s, `--dur-celular`, `--easing-chegada`); o ponto pousa por volta de 5,9–6,0 s e cresce até o marcador 120 px com glifo do carro | Celular |
| 4 | Ruas se desenham (`--dur-ruas`, `--easing-traco`); cartão branco sem texto sobe na tela; aproximação lenta até `--aproximacao` (`--easing-movimento`) | Tela |
| 5a | Celular parado e resolvido | Base |
| 5b | Logo `logo-preto.png` 600 px, topo y 600; CTA topo y 752; celular parado | Faixa de texto |

**Motion:** quadro 0 já mostra "Onde está", com a pergunta inteira até 0,6 s. Texto entra palavra a palavra (`--dur-palavra`, `--dur-intervalo-palavra`; opacidade + y 24 px + blur 6→0). Entram com `--dur-chegada`, saem com `--dur-saida`. Uma ação por vez. A transição é a continuidade do ponto. Últimos `--fecho-parado` (1,5 s) parados.

**Ajuste do ponto (motion-director):** meça o ponto real do "?" na Inter Display 600 a 104 px e ajuste `--ponto` (hoje 22 px). O ponto que cai substitui o do glifo sem salto de posição ou tamanho.

**Export:** MP4 H.264, yuv420p, 30 fps, 1080×1920, 15,0 s; faixa **AAC de silêncio digital** (o formato exige AAC). Saída `entrega/finais/reels-v01.mp4`; validar com `validar-midia.mjs --formato instagram-reels`.

**Assets** (registrar em `producao/recursos/LICENCAS.md`): `InterDisplay-SemiBold.otf`, `Inter-SemiBold.otf` + `LICENCA-OFL-1.1-Inter.txt` (copiar de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/`); `marca/logotipos/movix-track/logo-preto.png` (marca, sem alterar); glifo do carro, ruas e celular (produção própria); GSAP (Standard, instalado no projeto); grão (script); áudio: nenhum de terceiros (silêncio gerado). A JetBrains Mono não é usada.

**Não fazer:** selo ou qualquer texto fora da tabela; dados na tela (hora, km, endereço, bateria, "ao vivo", GPS); radar, mira, círculos concêntricos, varredura, pulso, pin vermelho, sirene, vermelho ou âmbar; teal em texto ou em fundo; quique, flash, glitch, whip pan, máquina de escrever; gradiente de tela inteira, partículas ou brilho além de `--sombra-tela`; celular com cara de modelo real; recolorir, recortar ou redesenhar o logo; `local()` em `@font-face`.

**Consultar só se precisar:** `art-direction.md §1` (contraste), `§4` (interface), `§5` (curvas), `creative-concept.md` (narrativa).

## Peça 2 — Capa (`instagram-reels` capa, PNG 1080×1920)

**Textos (literais de `copy.md`):** "Onde está o seu carro agora?" (quebra: Onde está / o seu carro / agora?). Apoio: o logo Movix Track (imagem, não texto digitado).

**Composição:** fundo `--cor-fundo` + grão; pergunta `--escala-capa` 120 px, centrada em y 640–1000; o ponto teal já solto, 80 px abaixo do "?"; `logo-preto.png` `--logo-capa` 360 px, topo y 1300, centrado. Tudo o que importa dentro do recorte 3:4 (`--capa-crop-y0/y1`, y 240–1680), de preferência em y 400–1520. Sem celular.

**Ferramenta e export:** HTML/CSS com os mesmos tokens → Playwright → `entrega/finais/capa-v01.png`, 1080×1920. Confira o recorte 3:4 com uma prévia recortada.

**Não fazer:** os mesmos itens da Peça 1; nenhum segundo texto além da pergunta.
