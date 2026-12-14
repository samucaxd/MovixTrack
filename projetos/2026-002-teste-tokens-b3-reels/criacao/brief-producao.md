# Brief de produção — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** · art-director · 2026-12-14 · v02 (QA ciclo 1: hook 88 px e capa com interruptor; v01 em `_versoes/`) · RECOMENDAÇÃO (não aprovada)

## Peça 1 — Reels + capa (`instagram-reels`, 1080×1920)

**Ideia:** a pergunta pousa numa palma de luz e vira um ponto teal em repouso (`creative-concept.md` §2).

**Textos (literais de `copy.md`; "/" = quebra):**

| Cena | Tempo | Texto |
|---|---|---|
| 1 | 0,0–2,5 | Onde está o seu / carro agora? |
| 2 | 2,5–5,0 | A resposta cabe / na palma da mão. |
| 3 | 5,0–7,5 | Você no comando. |
| 4 | 7,5–10,0 | A calma / de quem sabe. |
| 5 | 10,0–12,5 | logo + Seu veículo, seu controle. / Nossa tecnologia. |
| 6 | 12,5–15,0 | logo + Conheça o / Movix Track |
| Capa | — | Onde está o seu / carro agora? + logo pequeno |

**Visual:** `criacao/tokens.css`. Fundo `--cor-noite`, texto `--cor-branco` (2ª linha da tagline `--cor-nevoa`), `--fonte-display` 700. Escalas: hook **88** (era 96), cartela 80, CTA 72, tagline 56. Teal só em: "?" do hook, ponto, interruptor, horizonte e traço do CTA. Coluna única em x 540; tudo em x 120–888 / y 288–1248. Bloco centrado em x 540 tem no máximo **696 px** de largura útil; hook "Onde está o seu" a 88 px ≈ 656 px (≈ x 212–868). Meça a borda direita do hook no render (≤ 888). Só a concha pode passar de y 1248.

**Composição:** cena 1 com bloco centrado em y 768. Cenas 2–3 com texto a partir de y 320, objeto 300×600 em y 600–1200 e concha 900×520 centrada em (540, 1180). Cena 4 com texto em y 560–726 e horizonte em y 880. Cenas 5–6 com logo de 360 px centrado em y 620, texto a partir de y 740 e traço de 96×3 em y 930. Detalhes: `art-direction.md` §4, §5, §7.

**Motion (30 fps, sem áudio):**
- C1: hook inteiro até 0,3 s (opacidade + y 24, `expo.out`).
- C2: objeto sobe 2,45 (0,8 s), concha 2,6, ponto nasce no centro 3,6.
- C3: interruptor; o ponto desliza x 498→582 em 5,8 (`power3.inOut`).
- C4: objeto some e o ponto se estica em horizonte 480×3 em 8,1 (1,0 s). Texto só com opacidade (0,7 s).
- C5: horizonte vira traço de 96 px; logo 10,1; tagline 10,3.
- C6: CTA em 12,5; **nada se move de 12,9 a 15,0**.
- Saídas: 0,2 s `power2.in`, a 0,25 s do fim da cena.
- Câmera: grupo `palco` com escala 1→1,06 (2,5–7,5) e volta a 1 (7,5–8,5). O texto fica fora do `palco`.
- Linha do tempo completa: `art-direction.md` §6.

**Capa:** still da composição. Hook 88 px no bloco y 420–620, objeto a 0,6 centrado em y 860 com concha e **interruptor ligado** (não o ponto sozinho): pílula 100×50, raio 25, traço 2 px névoa 50%, fundo teal 18%, centro (540, 860); ponto 18 px com centro em (565, 860) e `--brilho-teal-capa`. Logo de 280 px em y 1150. Tokens `--pill-capa-*`, `--ponto-capa`. `art-direction.md` §7.

**Assets (`producao/recursos/LICENCAS.md`):**
- `producao/recursos/fontes/Inter-400.woff2` e `Inter-700.woff2` (OFL, com `OFL-inter.txt`), sem `local()`.
- `marca/logotipos/movix-track/logo-preto.png` (versão para fundo escuro), sem alterar.
- Objeto, concha e ponto feitos em CSS.

**Não fazer:**
- Pin, mapa, radar, anéis, pulsos ou HUD. Ponto teal sozinho na capa.
- Tela de app, notch ou ícones.
- Mão desenhada ou fotografada, robô.
- Máquina de escrever, desfoque, glitch, flash ou corte seco.
- Texto escalando com a câmera.
- Gradiente roxo, partículas, *lens flare*.
- Recolorir, animar ou sombrear o logo.
- @, link ou CTA de compartilhamento.
- Trilha ou SFX.
- Lufga.
- Alterar a copy.

**Se precisar:** `art-direction.md` §1 (contraste), §6 (curvas), §10 (do/don't).
