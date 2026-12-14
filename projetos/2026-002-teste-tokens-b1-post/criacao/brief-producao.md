# Brief de produção — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]** · art-director · 2026-12-14 · v01 · RECOMENDAÇÃO (não aprovada)

## Peça 1 — Movix Track, na palma da mão (`instagram-feed-retrato`, 1080×1350 PNG)

**Ideia:** o celular sobe pela borda inferior, como se estivesse na mão de quem vê o post. Teal = a pessoa.

**Textos finais (literais de `copy.md`):**

| Posição | Texto | Estilo |
|---|---|---|
| Headline, linha 1 | Seu veículo | display 600, 104px, `--cor-texto` |
| Headline, linha 2 | na palma da mão. | idem, `--cor-voce` |
| Apoio | Localização, histórico e rotas / num só app. | texto 400, 40px, lh 1.35, `--cor-texto-2`; quebra após "rotas" |
| CTA | Saiba mais no link da bio | texto 500, 30px, `--cor-texto`, sem ponto |
| Assinatura | logo oficial (ver Assets) | — |

**Visual:** `criacao/tokens.css`. Fundo `--cor-fundo` + brilho radial (`--brilho-*`). Headline lh 1.02, -0.03em.

**Grade:** margem de 96px nos quatro lados. Texto e logo ficam só em x 96–984, y 96–1254. Posições `--p-*`: logo (96,96) com 264px de largura · headline y 232 · apoio y 484 · CTA (96,1182) em pílula de 72px de altura, contorno de 2px `--cor-linha`, raio 36, padding x 32, sem preenchimento.

**Celular (HTML/CSS/SVG próprio, `--cel-*`):** x 624, y 656, 360×744, raio 64, cor `--cor-fundo-profundo`, borda `--cor-borda-celular`. Sai do canvas só pela base (50px cortados). Tela com inset 12, raio 52, `--cor-tela`, padding 24. Três cartões de 288 de largura, raio 28, `--cor-superficie-sutil`, nas posições y `--cartao-1/2/3-y`:
1. ponto teal de 28px com halo + 2 linhas-esqueleto;
2. linha do tempo com 4 pontos de 12px (o 1º teal, os outros `--cor-linha` a 60%) + esqueletos;
3. curva em S em SVG, traço 4px `--cor-linha`, de um círculo vazado até um ponto teal de 16px; cartão de 260px, cortado pela borda.

Esqueletos: altura 10, raio 5, `--cor-esqueleto`. Detalhes: `art-direction.md §4`.

**Assets** (registrados em `producao/recursos/LICENCAS.md`):
- `marca/logotipos/movix-track/logo-preto.png` (fundo escuro), sem recolorir nem distorcer;
- fontes em `producao/recursos/fontes/` (OFL 1.1), carregadas pelo `tokens.css`. Não usar `local()` nem fonte do sistema.

**Não fazer:**
- reescrever ou acrescentar texto; nada de número, horário, km, nome de rua, ícone ou rótulo dentro da tela;
- mapa, pin, radar, anéis concêntricos, cadeado, escudo, carro ou mão desenhados;
- notch, ilha ou botões que imitem iPhone; celular inclinado;
- usar teal fora da linha 2 da headline e dos pontos do veículo; teal no CTA;
- gradiente linear de tela inteira, roxo, partículas ou brilho extra;
- wordmark digitado no lugar do logo;
- preencher o quadrante inferior esquerdo vazio;
- texto fora da zona segura.

**Checar no render:** fontes carregadas ("MX Display"/"MX Texto"; `document.fonts.check`), a headline quebra só em 2 linhas, e `node ferramentas/validar-midia.mjs <png> --formato instagram-feed-retrato`.

**Consultar só se precisar:** `art-direction.md §3` (mapa), `§4` (tela), `§9` (do/don't); `creative-concept.md`.
