# Conceito criativo — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste de medição de tokens.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agentes: art-director (+ copy de `criacao/copy.md`) · Data: 2026-12-15
> Todo o conceito é **RECOMENDAÇÃO (não aprovada)**. Cores, famílias e logo de base: CONFIRMADO (`marca/perfil-da-marca.md`).

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A · "O ponto da pergunta" | O ponto do "?" se solta da pergunta, desce e pousa na tela do celular: vira o seu carro. A dúvida já carrega a resposta. | calmo, preciso, resolvido | Tipografia editorial suíça + interface de produto em vidro escuro; luz que vem só da tela | **Escolhido** |
| B · "Vidro e luz" | Carro 3D em estúdio escuro, cartões de app em vidro flutuando ao redor | luxuoso, frio, cinematográfico | Fotografia de produto automotivo, render 3D de estúdio | Descartado: exige 3D para 15 s, puxa o foco para o carro (e não para a mão) e fica perto demais da estética de montadora (risco de parecer cópia de Tesla) |

**Por que A:** a estratégia pede gancho legível sem som em 1–2 s, virada "dúvida → calma" e sensação, não função técnica. Em A a pergunta é a imagem; a transição é um único gesto (o ponto cai), e a resposta aparece sem nenhum dado técnico. É 2D, centralizado e executável em HyperFrames.

## Conceito escolhido

- **Nome do conceito:** O ponto da pergunta.
- **Ideia:** a dúvida e a resposta são o mesmo elemento. O ponto teal do "?" é o fio condutor do vídeo inteiro: começa na pergunta, termina como o marcador do carro na palma da mão.
- **Headline-mãe:** "Onde está o seu carro agora?" (copy.md, hook A).
- **Narrativa:**
  1. **Início (0–3 s):** a pergunta grande, em branco, ocupa a faixa de texto. Só o ponto do "?" é teal.
  2. **Tensão → virada (3–5,5 s):** a pergunta sai para cima; o ponto fica, se solta e desce. Entra "A resposta está com você."
  3. **Resolução (5,5–11 s):** um celular estilizado sobe da base; o ponto pousa no centro da tela e cresce até virar o marcador do carro (círculo teal + glifo do carro). Ruas suaves se desenham ao redor. "Na palma da mão." → "Sem adivinhar. Sem complicação."
  4. **Fecho (11–15 s):** tagline, depois logo + "Conheça o Movix Track". O celular fica embaixo, resolvido e parado.
- **Como imagem e texto trabalham juntos:** o texto pergunta e afirma; a imagem nunca explica como funciona, só mostra o carro "encontrado" e calmo na tela. Uma cartela por vez, sempre acima do celular.
- **Por que é da marca e memorável:** teal = o seu carro / a sua resposta (cor reservada). O gesto do ponto que cai é simples, próprio e repetível em outras peças (o ponto pode virar assinatura). Nada de medo: sem sirene, radar, alerta ou pin vermelho.
- **CTA:** "Conheça o Movix Track" + logo oficial (cena 5b).

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Reels 15 s | Gesto completo: pergunta → ponto cai → pousa na tela → logo | MP4 H.264 1080×1920, 30 fps, sem áudio | HyperFrames + GSAP |
| Capa | Quadro-síntese: a pergunta com o ponto teal já solto, logo menor abaixo | PNG 1080×1920, legível no recorte central 3:4 | HTML/CSS (Playwright), mesmos tokens |

## Conceito de movimento

- **Ritmo (3 palavras):** respira, cai, assenta.
- **Linguagem de movimento:** um gesto principal por vez; chegadas que desaceleram longamente (nada quica, nada pisca). O ponto é o único elemento que "viaja"; todo o resto entra e sai no lugar. A câmera não se move, exceto uma aproximação lenta de 4% durante a cena 4.
- **Som:** entregar sem áudio (trilha licenciada PENDENTE). O vídeo é desenhado para funcionar mudo; se houver trilha licenciada depois, ela é ambiente e calma, com um único toque suave no pouso do ponto (~6,0 s).
