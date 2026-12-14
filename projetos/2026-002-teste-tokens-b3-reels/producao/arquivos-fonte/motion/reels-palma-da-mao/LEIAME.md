# reels-palma-da-mao (motion)

> **[DADOS DE DEMONSTRAÇÃO]** — projeto 2026-002-teste-tokens-b3-reels. Reels 15 s, 1080x1920, 30 fps, sem áudio.

- Fonte: `index.html` (HyperFrames 0.10.23 + GSAP 3.15.0 local em `node_modules/`). Capa: `capa.html` (still, mesmos tokens).
- Tokens: `assets/tokens.css` é cópia de `criacao/tokens.css` com o caminho das fontes ajustado para `fonts/`.
- Fontes: `assets/fonts/` (Inter OFL, texto da licença incluso). Logo: `assets/logo-preto.png` (cópia sem alteração).
- Reabrir: `npm install` e `npx -y hyperframes@0.10.23 check` / `render --output <arquivo>`.
- Capa: Playwright (Chromium) sobre `capa.html`, viewport 1080x1920.
- Avisos conhecidos do check: `first_frame_empty` (o brief pede hook de 0,0 a 0,3 s; use a capa como miniatura) e, no v01, `outside_safe_zone` do hook. A afirmação anterior ("761 px, dentro da zona") estava errada: a zona útil de um bloco centrado em x 540 é 696 px (2 x (888 - 540)) e o hook a 96 px chegava a x 893.
- v02 (QA ciclo 1): `assets/tokens.css` sincronizado com `criacao/tokens.css` v02 (hook 88 px, texto-max 696 px, tokens `--pill-capa-*`/`--ponto-capa`). Cena 3 ("Você no comando.") reduzida de 80 para 78 px porque a 80 px a tinta ficava a 6 px de x 888. Capa com o ponto dentro da pílula do interruptor.
- Medidas reais de tinta (pixels, 1080x1920; zona x 120-888 / y 288-1248; folga = distância à borda mais próxima):

| Linha | x (min-max) | y (min-max) | Folga mínima |
|---|---|---|---|
| C1 "Onde está o seu" | 216-863 | 677-774 | 25 px (dir.) |
| C1 "carro agora?" | 285-795 | 775-854 | 93 px |
| C2 "A resposta cabe" | 241-839 | 332-405 | 49 px (dir.); 44 px (topo) |
| C2 "na palma da mão." | 219-860 | 413-488 | 28 px (dir.) |
| C3 "Você no comando." (78 px) | 204-873 | 329-389 | 15 px (dir.); 41 px (topo) |
| C4 "A calma" | 392-686 | 572-630 | 204 px |
| C4 "de quem sabe." | 270-808 | 655-728 | 80 px |
| C5 "Seu veículo, seu controle." | 208-870 | 746-799 | 18 px (dir.) |
| C5 "Nossa tecnologia." | 310-770 | 804-858 | 118 px |
| C6 "Conheça o" | 364-718 | 749-816 | 170 px |
| C6 "Movix Track" | 340-745 | 822-876 | 143 px |
| Capa "Onde está o seu" | 216-863 | 430-524 | 25 px (dir.) |
| Capa "carro agora?" | 285-796 | 525-607 | 92 px |

  Frames medidos: 2,0 / 4,4 / 7,2 / 9,7 / 12,2 / 14,8 s do v02 (texto totalmente em tela).
- Render com captura por screenshot (software GL), 1 min; não sobrescreva `-v01`: novas versões como `-v02`.
