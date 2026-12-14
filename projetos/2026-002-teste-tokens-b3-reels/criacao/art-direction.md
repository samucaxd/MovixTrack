# Direção de arte — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — direção de arte de teste da medição de tokens (briefing B3). Nada aqui é publicação aprovada.

> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: art-director · Data: 2026-12-14 · Versão vigente: v02 (QA ciclo 1, itens 1a e 2; v01 em `_versoes/art-direction-v01.md`)
> Status da identidade usada: cores da marca e famílias **CONFIRMADAS** (`marca/brandbook/02-identidade-visual.md`); neutras, escala, motion e elementos gráficos são **RECOMENDAÇÃO (não aprovada)**.
> Conceito: `criacao/creative-concept.md` (Concha de luz). Tokens: `criacao/tokens.css`.

## 1. Paleta

| Token | HEX | OKLCH | Uso | Proporção |
|---|---|---|---|---|
| `--cor-noite` (fundo) | `#061440` | oklch(21.4% 0.086 265.4) | Fundo da peça inteira (RECOMENDAÇÃO: neutra derivada do azul principal) | ≈ 80% |
| `--cor-azul` | `#0E2D8C` | oklch(34.9% 0.161 264.7) | Corpo do objeto, centro do gradiente de fundo | ≈ 8% |
| `--cor-azul-claro` | `#4A7FF3` | oklch(62.1% 0.183 263.5) | Concha de luz (gradiente translúcido). **Nunca como texto.** | ≈ 5% |
| `--cor-branco` (texto) | `#FFFFFF` | oklch(100% 0 0) | Todo texto principal | ≈ 5% |
| `--cor-nevoa` | `#C9D6F5` | oklch(87.6% 0.045 267.4) | Traço do objeto (35% de opacidade), 2ª linha da tagline (RECOMENDAÇÃO) | ≈ 1% |
| `--cor-teal` (destaque) | `#2DD4BF` | oklch(78.5% 0.133 181.9) | Só a "resposta": "?" do hook, ponto, interruptor ligado, horizonte e traço do CTA | ≤ 1% |

**Contraste verificado** (cálculo WCAG 2.x de luminância relativa, feito em script nesta rodada):

| Combinação | Razão | Uso permitido |
|---|---:|---|
| Branco / `#061440` | 17,8:1 | Qualquer texto |
| Névoa / `#061440` | 12,2:1 | Qualquer texto |
| Teal / `#061440` | 9,6:1 | Texto e elementos |
| Azul-claro / `#061440` | 4,8:1 | "Movix" no logo-preto.png fica legível. Por isso o fundo é noite e não `#0E2D8C` (3,2:1) |
| Branco / `#0E2D8C` | 11,9:1 | Texto sobre o objeto (não previsto) |

Fundo escuro único por decisão de contraste do logo e de conceito (luz que aparece no escuro). Nada de gradiente roxo.

## 2. Tipografia

| Papel | Família | Licença | Peso | Tamanho em 1080 px | Entrelinha | Tracking |
|---|---|---|---|---|---|---|
| Hook (cena 1 e capa) | Inter | SIL OFL 1.1 | 700 | 88 px | 1,04 | −0,025em |
| Cartelas (cenas 2–4) | Inter | SIL OFL 1.1 | 700 | 80 px | 1,04 | −0,025em |
| CTA (cena 6) | Inter | SIL OFL 1.1 | 700 | 72 px | 1,04 | −0,025em |
| Tagline (cena 5) | Inter | SIL OFL 1.1 | 700 | 56 px | 1,15 | −0,01em |

- **Inter substitui a Lufga** (licença PENDENTE). Arquivos `Inter-400.woff2` e `Inter-700.woff2`, com o texto integral `OFL-inter.txt`, copiados para `producao/recursos/fontes/` e registrados em `producao/recursos/LICENCAS.md`. Família declarada como `"Inter MT"`, sem `local()`.
- O corte Inter Display não está no repositório e não é usado. O tracking negativo compensa nos tamanhos grandes.
- **JetBrains Mono não é usada.** A peça não tem dado técnico nem número, e uma segunda família só adicionaria ruído.
- **Larguras medidas** (v02, Chrome headless, `Inter-700.woff2` do projeto, com tracking; caixa / tinta): "Onde está o seu" 88 px 656 / 649 px (a 96 px eram 716 / 708, e o render vazava até x 893); "carro agora?" 88 px 518 px; "na palma da mão." 80 px 652 px; "Você no comando." 80 px 695 / 690 px; "Seu veículo, seu controle." 56 px 693 / 687 px. A medida v01 (761 px contra 768) estava errada nas duas pontas.
- **Largura útil de texto:** a zona x 120–888 é assimétrica em torno do eixo x 540, então um bloco centrado tem só 2 × (888 − 540) = **696 px**. Limite de projeto do hook: 680 px. Todas as linhas acima cabem com as quebras do §7; "Você no comando." e a tagline ficam a 3–5 px do limite (não mexer no tracking delas).
- Texto centralizado, `text-wrap: balance`, sem hifenização, sem caixa alta, sem itálico. As quebras são manuais (§7), sem depender do navegador.

## 3. Grid e zonas seguras

| Formato | Canvas | Zona segura (texto, logo, ponto) | Observações |
|---|---|---|---|
| Reels | 1080×1920 | x 120–888 / y 288–1248 (768×960; centro óptico y 768) | Coluna única centralizada em x 540: largura útil de bloco centrado = **696 px** (`--texto-max`). A concha de luz pode passar de y 1248 (é decorativa e fica sob a UI) |
| Capa | 1080×1920 | Mesma zona. Recorte da grade 3:4 = y 240–1680, que contém a zona | Leitura completa dentro de y 288–1248 |

## 4. Imagem

- **Estilo:** 2.5D gráfico, feito só em CSS/SVG. Sem fotografia, ilustração figurativa, 3D renderizado ou IA generativa.
- **Objeto:** retângulo vertical 300×600, raio 56, gradiente `--grad-objeto` e traço de 2 px em névoa a 35%. É uma alusão a "celular" sem notch, botões, barra de status nem tela de app.
- **Palma (concha de luz):** elipse de 900×520 com `--grad-concha`, centrada em (540, 1180), sob o objeto. É a sugestão de uma mão que acolhe, sem dedos e sem silhueta de mão.
- **Fonte e licença:** produção própria, sem asset externo além do logo e da fonte.

## 5. Elementos gráficos recorrentes

| Elemento | Especificação | Papel |
|---|---|---|
| Ponto teal | Círculo de 28 px, `--cor-teal`, `--brilho-teal` | "A resposta". Assinatura da campanha |
| Interruptor | Pílula de 168×84, raio 42, traço de 2 px névoa a 50%. Quando liga, o preenchimento vira teal a 18% | "Você no comando" |
| Horizonte | Linha de 480×3, raio total, teal | "A calma". No fim encolhe para 96×3 e vira o traço do CTA |
| Logo | `marca/logotipos/movix-track/logo-preto.png` (versão para fundo escuro), 360 px de largura (capa: 280), proporção intacta | Assinatura |

## 6. Motion

- **Personalidade:** pousa, assenta, respira. A velocidade cai ao longo do vídeo.
- **Curvas** (tokens → GSAP): `--easing-assenta` = `expo.out` (entradas); `--easing-transicao` = `power3.inOut` (deslocamentos e morph); `--easing-respira` = `sine.inOut` (câmera e brilho); `--easing-sai` = `power2.in` (saídas).
- **Durações:** hook 0,3 s; entrada de cartela 0,4 s (cena 4: 0,7 s); saída 0,2 s; objeto 0,8 s.
- **Texto em movimento:** entra com opacidade 0→1 e y +24→0 (na cena 4 só opacidade) e sai com opacidade →0 e y −16. Nada de máquina de escrever, letra a letra, desfoque, escala nem rotação. A cartela fica estática durante a leitura.
- **Câmera:** grupo `palco` (objeto, concha, ponto, interruptor) com *push-in* de escala 1→1,06 entre 2,5 s e 7,5 s (`sine.inOut`) e volta a 1,0 entre 7,5 s e 8,5 s. **O texto fica fora do `palco`** e não escala, para não sair da zona segura.
- **Transições:** sempre por continuidade (saída de 0,2 s antes da próxima entrada). Sem corte seco, wipe, glitch ou flash.
- **Quadro final:** de 12,9 s a 15,0 s nada se move.

### Linha do tempo por cena (30 fps)

| Cena | Tempo | Visual | Ações (início · duração · curva) |
|---|---|---|---|
| 1 | 0,0–2,5 | Hook sozinho no escuro, bloco centrado em y 768 | Hook entra 0,0 · 0,3 · assenta. Sai 2,25 · 0,2 · sai |
| 2 | 2,5–5,0 | Texto no topo (y 320). Objeto entre y 600 e 1200. Concha embaixo | Texto 2,5 · 0,4. Objeto sobe (y +240→0, opac. 0→1) 2,45 · 0,8 · assenta. Concha (opac. 0→1, escala 0,9→1) 2,6 · 0,9 · respira. Ponto aparece no centro do objeto (540, 900), escala 0→1, 3,6 · 0,5 · assenta. Brilho 0→1 3,8 · 0,8 · respira. Texto sai 4,75 |
| 3 | 5,0–7,5 | Interruptor dentro do objeto | Texto 5,0 · 0,4. Pílula entra (opac., escala 0,9→1) 5,1 · 0,4 · assenta. Ponto vai para x 498 5,1 · 0,4 · transição. Liga: ponto até x 582 5,8 · 0,6 · transição. Preenchimento teal 18% 6,0 · 0,4. Texto sai 7,25 |
| 4 | 7,5–10,0 | Só texto e horizonte | Objeto, concha e pílula somem 7,5 · 0,6 · respira. Ponto vai para (540, 880) 7,5 · 0,6 · transição e se estica em horizonte de 480×3 8,1 · 1,0 · transição. Texto (só opacidade, bloco em y 560–726) 7,7 · 0,7 · respira. Sai 9,75 |
| 5 | 10,0–12,5 | Logo (centro y 620) + tagline (topo y 740) | Horizonte encolhe para 96×3 e desce a y 930 10,0 · 0,5 · transição. Logo (opac., escala 0,96→1) 10,1 · 0,5 · assenta. Tagline 10,3 · 0,4. Tagline sai 12,25 |
| 6 | 12,5–15,0 | Logo no mesmo lugar + CTA (topo y 740) + traço teal em y 930 | CTA 12,5 · 0,4 · assenta. Daí até 15,0 nada se move |

## 7. Composição por cena (quebras de linha)

| Cena | Quebra | Cor |
|---|---|---|
| 1 | "Onde está o seu" / "carro agora?" | Branco, só "?" em teal |
| 2 | "A resposta cabe" / "na palma da mão." | Branco |
| 3 | "Você no comando." (1 linha) | Branco |
| 4 | "A calma" / "de quem sabe." | Branco |
| 5 | "Seu veículo, seu controle." / "Nossa tecnologia." | Linha 1 branco, linha 2 névoa |
| 6 | "Conheça o" / "Movix Track" | Branco |

Capa (v02): hook 88 px em 2 linhas no bloco y 420–620 (altura ≈ 183 px, centrado em y 520), "?" teal. Objeto em escala 0,6 (180×360) centrado em y 860, com concha e **interruptor ligado** (estado final da cena 3, em escala 0,6): pílula 100×50, raio 25, traço 2 px névoa a 50%, preenchimento teal 18%, centrada em (540, 860); ponto de 18 px com centro em (565, 860), no lado direito da pílula, com `--brilho-teal-capa` (brilho curto). Logo de 280 px centrado em y 1150. Sem horizonte.

Por que o interruptor na capa: o ponto sozinho, brilhante e centrado sob "Onde está…" lia como marcador de mapa (QA ciclo 1, item 2). Dentro da pílula, deslocado para o lado "ligado", ele lê como controle do dono, que é a ideia da campanha ("Você no comando"), e a capa antecipa uma cena real do vídeo. Descartados: sem ponto (a capa perde o único teal além do "?" e a assinatura da campanha) e horizonte (dentro do objeto lê como barra de progresso).

## 8. 3D

Não se aplica. Ver justificativa em `creative-concept.md` §3.

## 9. Moodboard (inspiração, não reproduzir)

| Referência | O que tirar dela | Link |
|---|---|---|
| Design funcionalista de produtos (Dieter Rams) | Objeto silencioso, forma honesta, nenhum ornamento | https://en.wikipedia.org/wiki/Dieter_Rams |
| Grade tipográfica suíça (Josef Müller-Brockmann) | Uma coluna, alinhamento rigoroso, texto como imagem | https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann |
| Apple, Tesla, Linear (citadas pelo usuário) | Só princípios: espaço, ritmo suave, precisão. Nenhum layout, transição característica, fonte ou ícone | — |

## 10. Do / Don't

| Fazer | Não fazer |
|---|---|
| Um elemento teal por vez, sempre parado ao fim do movimento | Pin vermelho, mapa, radar, anéis concêntricos, pulsos repetidos, mira, HUD |
| Objeto abstrato sem interface | Tela real ou simulada do app, notch, barra de status, ícones de app |
| Palma sugerida por luz | Mão desenhada, foto de mão, emoji de mão, robô |
| Texto estático durante a leitura, dentro de x 120–888 / y 288–1248 | Máquina de escrever, desfoque, glitch, texto escalando com a câmera |
| Fundo `#061440` único | Gradiente roxo, partículas, *lens flare*, brilho em tudo |
| Logo PNG oficial, proporção intacta | Recolorir, animar letras do logo, sombra no logo |
| Quadro final estático por mais de 2 s | CTA de compartilhamento, @ ou link (PENDENTE) |

## 10b. Autocrítica antes da produção

- *Risco genérico:* um retângulo azul com brilho pode virar "mockup de app de IA". **Correção:** um único brilho (só no ponto), sem reflexo de vidro e sem gradiente multicor no objeto.
- *Risco de vigilância:* o ponto sozinho num retângulo pode lembrar um localizador. **Correção:** o ponto nasce no centro e não vem de fora, não pisca e não tem anéis. Na cena 3 ele vira interruptor (ação do dono), não posição. Na capa, onde não há movimento para explicar o ponto, ele aparece só já dentro do interruptor ligado (§7).
- *Risco de leitura:* a cena 3 tem só 3 palavras em 2,5 s, o que é confortável. A cena 4 é a mais lenta por intenção.

## 11. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Reels 15 s | HyperFrames + GSAP (motion-director) | 2.5D tipográfico com timeline exata. Tokens CSS direto no HTML |
| Capa | Still da mesma composição HyperFrames (layout da capa no §7) | Coerência total com o vídeo, sem refazer em outra ferramenta |
