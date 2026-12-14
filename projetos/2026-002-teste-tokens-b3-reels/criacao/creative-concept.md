# Conceito criativo — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — conceito de teste da medição de tokens (briefing B3). Nada aqui é publicação aprovada.

> Projeto: `2026-002-teste-tokens-b3-reels` · Agentes: art-director + copywriter · Data: 2026-12-14 · Versão vigente: v01
> Fontes: `briefing/briefing.md`, `estrategia/strategy.md`, `criacao/copy.md`, `marca/brandbook/02-identidade-visual.md`, `04-motion-e-3d.md`.
> Status: **RECOMENDAÇÃO (não aprovada)**. O brandbook ainda não define motion, neutras nem elementos gráficos.

## 1. Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A · **Concha de luz** | A dúvida flutua no escuro até pousar num objeto de vidro amparado por uma palma feita de luz, e ali vira um ponto teal parado. | calmo, tátil, preciso | Objetos industriais de desenho silencioso, como o design funcionalista alemão dos anos 60: vidro fosco, luz de estúdio baixa, uma fonte de luz só | **Escolhido** |
| B · **Tipo que assenta** | Só tipografia: as palavras chegam soltas e se encaixam numa grade suíça até ficarem imóveis. | editorial, sóbrio, gráfico | Cartaz tipográfico suíço (grade modular, alinhamento rigoroso) | Descartado como linha principal |

**Por que A:** o briefing pede para *mostrar* que a resposta está "na palma da mão" (§1). Só com texto, B diz isso mas não mostra, e 15 s sem som pedem uma imagem que se lembre. A materializa a promessa com um único objeto abstrato e uma palma sugerida por luz. Assim não precisa de tela real do app (briefing §5), não usa mão ilustrada nem foto e não cai no clichê. O ponto teal é a "resposta" sem ser pin, radar ou mapa (strategy §3). Do B fica a disciplina tipográfica: uma cartela por vez, grade central, nada decorativo no texto.

## 2. Conceito escolhido

- **Nome do conceito:** Concha de luz.
- **Ideia:** a pergunta do dia a dia ("onde está?") não vira alarme. Ela vira um gesto: segurar o objeto e ver a resposta repousar.
- **Headline-mãe:** "Onde está o seu carro agora?" (CONFIRMADO, briefing §1).
- **Narrativa:**
  - Início: pergunta sozinha no escuro, com um vazio curioso.
  - Tensão: um objeto sobe e uma palma de luz o recebe.
  - Resolução: o ponto teal assenta, o dono liga o controle e tudo desacelera até a calma. Depois vêm a marca e o convite.
- **Como imagem e texto trabalham juntos:** o texto diz e a imagem confirma, sem redundância literal. Em "na palma da mão." a palma surge. Em "Você no comando." um interruptor abstrato é acionado. Em "A calma de quem sabe." o movimento quase para e sobra uma linha de horizonte teal. A imagem nunca explica como o produto funciona.
- **Por que é da marca e memorável:** reúne premium, minimalismo e tecnologia (CONFIRMADO) com uma assinatura visual única e repetível, o **ponto teal em repouso**. É o oposto da estética de rastreamento: nada pisca, nada procura, nada persegue. O que se lembra é a sensação de algo parado e no lugar.
- **CTA:** "Conheça o Movix Track" (CONFIRMADO), fixo até o último frame. Sem CTA de compartilhamento (decisão do CD).

## 3. Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Reels 15 s | 6 cenas: pergunta → objeto na concha de luz → interruptor → horizonte → marca → CTA | MP4 H.264 1080×1920, 30 fps, sem áudio | HyperFrames + GSAP |
| Capa | Pergunta com "?" teal, objeto na concha de luz reduzido e logo pequeno | PNG 1080×1920 | Mesma composição HyperFrames (still) |

**Por que não 3D/Blender:** o objeto é um retângulo arredondado com gradiente e traço fino, e a palma é um gradiente radial. Em 2.5D (CSS e escala de câmera) fica convincente e mais rápido de iterar. Blender seria custo sem ganho de leitura numa tela de celular.

## 4. Conceito de movimento

- **Ritmo (3 palavras):** pousa, assenta, respira.
- **Linguagem de movimento:** tudo entra de baixo para cima e desacelera até parar (nada quica, nada pisca). A velocidade cai ao longo do vídeo: as cenas 1–3 são firmes e a cena 4 é a mais lenta. As cenas 5–6 ficam imóveis para leitura. Uma câmera única faz *push-in* lento, sem cortes secos.
- **Som:** nenhum (briefing §5, HIPÓTESE). O ritmo vem só do motion.
