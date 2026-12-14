# Brief de produção — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** · art-director · 2026-12-14 · v01 · Textos literais de `copy.md` v01.

## Peça 1 — Carrossel "5 sinais" (`linkedin-documento-retrato`, 1080×1350, 6 lâminas)

**Ideia:** cinco pontos soltos (um por sinal) que, na L6, se fundem numa pílula teal: tudo em um único lugar.

**Textos finais (literais):**

| Lâmina | Título | Apoio |
|---|---|---|
| L1 | 5 sinais de que você precisa de mais controle sobre o seu veículo | Quantos você reconhece? |
| L2 | O carro sai com outra pessoa. | E você só tem notícia dele quando ele volta. |
| L3 | Perguntam por onde o carro passou. | A resposta é um palpite. |
| L4 | Uma decisão sobre o carro espera você chegar perto. | Mesmo quando bastaria um gesto. |
| L5 | Você só pensa no carro quando algo sai do esperado. | Controle que só aparece no imprevisto chega tarde. |
| L6 | Para saber do carro, você depende de ligações e mensagens. | — |
| L6 virada | Movix Track. Seu veículo na palma da mão. | — |
| L6 apoio | Localização, histórico, rotas, comandos e bloqueio/desbloqueio em um único lugar. | — |
| L6 CTA | Comente 'controle' para receber mais informações. | — |

CTA com apóstrofo reto (U+0027), como em `copy.md`.

**Visual:** importar `criacao/tokens.css` (fontes "MX …" já apontam para `producao/recursos/fontes/`). Zona segura x 96–984, y 112–1254; nada fora dela.

**Templates** (px; detalhes em `art-direction.md §3`):

- **Capa (L1):** fundo `--cor-fundo-capa`. 5 pontos `--ponto-capa` `--cor-ponto` nos centros (120,164) (636,236) (342,412) (904,354) (768,544). Título `--escala-capa` `--cor-texto`, topo y 640; apoio `--escala-apoio` `--cor-texto-2`, 40 abaixo. Seta SVG própria 56×56, traço 4, em x 928–984 / y 1198–1254. Sem logo.
- **Conteúdo (L2–L5):** fundo `--cor-fundo`. Barra de 5 pontos 16 px (gap 16) no topo y 112, à direita (x 840–984); ponto do sinal atual `--cor-ponto`, demais `--cor-ponto-inativo`. Numeral "01"–"04" mono `--escala-numeral` `--cor-numeral`, topo y 224. Título `--escala-titulo` + apoio `--escala-apoio` `--cor-texto-2`, gap 40, bloco ancorado na base (fim y 1254).
- **Final (L6):** fundo `--cor-fundo`. Pílula teal 144×16 no lugar da barra. Numeral "05" `--escala-numeral-l6`, topo y 208. Título sinal 5 `--escala-titulo-l6`, topo y 336. Divisor 2 px `--cor-linha` em y 624. Logo `logo-preto.png` 400 px de largura, topo y 688. Virada `--escala-virada`, topo y 805; apoio `--escala-apoio-l6` `--cor-texto-2`, gap 32; CTA `--escala-cta` 600 `--cor-controle`, gap 48, fim em y 1254.

**Numeração:** só numerais 01–05 + barra de pontos; sem "n/6", sem a palavra "Sinal".

**Regra de corte L6:** se o apoio da L6 quebrar em 4+ linhas ou o CTA passar de y 1254, remover a linha "Localização, histórico, rotas, comandos e bloqueio/desbloqueio em um único lugar." e avisar o CD. Não descer abaixo de 34 px.

**Assets** (licenças em `producao/recursos/LICENCAS.md`): `producao/recursos/fontes/*` e `producao/recursos/logotipos/logo-preto.png`. Pontos, pílula, seta e divisor: CSS/SVG próprios.

**Saída:** PNG por lâmina (`carrossel-l01-v01.png`…) + `carrossel-v01.pdf` (6 páginas) em `producao/renderizacoes/`; validar com `validar-midia.mjs --formato linkedin-documento-retrato`.

**Não fazer:** reescrever/acrescentar texto; teal fora da pílula e do CTA; `#4A7FF3` como texto na capa; logo fora da L6 ou alterado; gradiente, glow, sombra, grão; foto, mapa, pin, sirene, cadeado, cor de alerta; ícones Iconsax ou de terceiros; `local()` nas fontes; texto < 34 px.

**Consultar só se precisar:** `art-direction.md §1` (contraste), `§2` (tipografia), `§3` (grade), `§11` (densidade L6).
