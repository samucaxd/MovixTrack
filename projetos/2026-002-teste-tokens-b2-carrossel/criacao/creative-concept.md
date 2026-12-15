# Conceito criativo — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste B2 (medição de tokens).
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agentes: art-director + copywriter · Data: 2026-12-15 · Modo expresso
> Identidade usada: cores e fontes `CONFIRMADO`; neutras, escala e sistema de módulos `RECOMENDAÇÃO (não aprovada)`. Escolha de território: `HIPÓTESE` (sem consulta ao usuário).

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A · Peças soltas | Cada sinal é um módulo de controle desencaixado (tracejado, inclinado); na última lâmina os cinco assentam numa única faixa. | preciso, silencioso, resolutivo | Componentes usinados sobre fundo escuro; linguagem de interface e de produto premium (inspiração Apple/Tesla/Linear, sem reproduzir) | **Escolhido** |
| B · Bilhetes de memória | Anotações, post-its e rabiscos mostram o controle que hoje vive na memória. | humano, editorial, caseiro | Papelaria, caderno, fundo claro | Descartado: puxa para o "improviso", menos premium e tecnológico do que a marca declara; exige textura/ilustração sem licença |

**Justificativa:** a copy já foi escrita como "peças isoladas que se juntam" (nota de progressão do copywriter) e a proposta confirmada é "em um único lugar". O território A transforma isso em mecânica visual de swipe e cumpre o item 6 do piso de carrossel sem nenhum pin, mapa ou radar.

## Conceito escolhido

- **Nome do conceito:** Um único lugar
- **Ideia:** o controle hoje está em pedaços. Cada lâmina mostra um pedaço solto; a última encaixa todos.
- **Headline-mãe:** "5 sinais de que você precisa de mais controle sobre o seu veículo" (literal de `copy.md`).
- **Narrativa:** capa com 5 módulos espalhados (tensão anunciada) → lâminas 2–5, um módulo por vez, tracejado e inclinado, com um "vazio" dentro do glifo (a dúvida da cena) → lâmina 6: os 5 módulos alinhados, sólidos, borda teal, e a virada Movix Track.
- **Como imagem e texto trabalham juntos:** o título nomeia a falta; o glifo mostra a falta (piso incerto, resposta vazia, trajeto interrompido, estado indefinido). O teal (cor do controle) quase não aparece até a lâmina 6.
- **Por que é da marca e memorável:** é um sistema geométrico próprio, desenhado em SVG, que funciona em qualquer peça futura (módulo solto → encaixado). Fala de controle e de "tudo em um lugar" sem mostrar rastreamento.
- **CTA:** "Comente 'controle' para receber mais informações" (literal, lâmina 6).

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Carrossel "5 sinais" (6 lâminas) | Módulos soltos → encaixados | `linkedin-documento-retrato` 1080×1350, PDF | HTML/CSS + SVG inline → Playwright → `exportar-design.mjs --pdf` |

## Conceito de movimento (se houver vídeo)

- Não há vídeo neste projeto. Para adaptação futura: ritmo "suspenso → assenta → respira"; módulos entram inclinados e encaixam com `--easing-encaixe` (600 ms). Sem som definido.
