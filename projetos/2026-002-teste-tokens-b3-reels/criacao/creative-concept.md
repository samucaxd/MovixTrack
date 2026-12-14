# Conceito criativo — Teste tokens B3 — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste (medição de economia de tokens, briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agentes: art-director (este arquivo) + copywriter (`criacao/roteiro-reels-onde-esta.md`, em paralelo) · Data: 2026-12-14
> Status: **RECOMENDAÇÃO (não aprovada)**. Cores, famílias tipográficas, logo, mensagem e CTA: CONFIRMADO (brandbook/briefing). Conceito, papéis de cor, escalas e motion: proposta do art-director.
> Sistema visual detalhado: `criacao/art-direction.md` · Tokens: `criacao/tokens.css`

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| **A — "O ponto"** | O ponto do ponto de interrogação cai no mapa e vira o seu carro: a pergunta carrega a própria resposta, e a câmera recua até mostrar que tudo cabia na tela do celular. | sereno, preciso, noturno-calmo | Keynote de produto (revelação por recuo de câmera), painel de carro elétrico à noite, mapa como desenho técnico de linhas finas; azul-noite, luz única | **Escolhido** |
| B — "Luz do dia" | Uma manhã comum: mapa como papel claro, o celular repousando como objeto de catálogo, a resposta em tinta azul. | editorial, leve, doméstico | Catálogo suíço impresso, papel off-white, fotografia de produto em fundo infinito branco | Descartado |

**Por que A:** (1) o teal `#2DD4BF` — o acento da marca — só tem voz sobre fundo escuro (9,79:1 sobre o azul-noite; 1,9:1 sobre branco, falha); em B o acento some, e a resposta precisa ser exatamente esse ponto de luz. (2) A estratégia pede que a dúvida "se resolva rápido como alívio": em A a resolução é um gesto visual único (o ponto cai, assenta, a câmera recua), legível sem som. (3) Coerência com o sistema já usado pela marca no projeto 2026-001 (azul-noite + teal reservado para "você"). (4) B se confunde com a interface clara do Instagram e perde a sensação de produto tecnológico premium. Risco de A — "noite" lida como ameaça — é tratado na execução: azul profundo e luminoso (nunca preto), luz suave, nenhum vermelho, nada piscando, ritmo lento.

## Conceito escolhido

- **Nome do conceito:** "O ponto" (o ponto da pergunta é o ponto da resposta).
- **Ideia:** a pergunta "Onde está o seu carro agora?" não é encenada como susto; ela é tipografia calma. O ponto final do `?` se solta, cai no mapa e vira o seu carro, assentado, iluminado, parado onde você deixou. A câmera recua e revela que aquele mapa estava na tela de um celular: a resposta sempre esteve na palma da sua mão.
- **Headline-mãe:** "Onde está o seu carro agora?" (CONFIRMADO, briefing). Frases de resposta e payoff: do copywriter (`criacao/roteiro-reels-onde-esta.md`); a direção abaixo funciona com qualquer redação de 2–6 palavras por bloco.
- **Narrativa (início → tensão → resolução):**
  1. **Pergunta** — tipografia grande, centrada, sobre um mapa abstrato que respira devagar.
  2. **Instante de dúvida** — o ponto do `?` se desprende antes de a pergunta sair (tensão leve: "onde ele vai parar?").
  3. **Resposta** — o ponto pousa no mapa, assenta com um halo suave: aqui está.
  4. **Revelação** — recuo de câmera 2.5D: o mapa está dentro de um celular, que se endireita de leve no espaço — "na palma da mão" sem desenhar mão.
  5. **Assinatura** — o celular recua, o logo Movix Track e o CTA "Conheça o Movix Track" ficam no centro; o mapa volta à posição do primeiro quadro para o loop.
- **Mapeamento para as 6 cartelas do roteiro** (`criacao/roteiro-reels-onde-esta.md`): cartela 1 = pergunta; 2 "Bateu a dúvida?" = o ponto se solta e cai; 3 "A resposta" = pouso + recuo de câmera; 4 "na palma da mão." = celular de frente; 5 tagline = reforço com o celular parado; 6 CTA = assinatura. Tempos em `art-direction.md` §9.
- **Como imagem e texto trabalham juntos:** o texto pergunta, a imagem responde. O único elemento que atravessa todo o vídeo é um ponto teal: nasce como pontuação da pergunta, vira o carro no mapa, fica como último brilho antes do logo. Quem assiste sem som entende a história só por esse ponto.
- **Por que é da marca e memorável:** controle = saber, num olhar, sem drama. O vídeo não mostra ameaça, mostra a sensação de resposta imediata. O truque do `?` → ponto é simples, reconhecível e pede uma segunda visualização (favorece retenção/loop). Fica longe do repertório de "empresa de rastreamento" (pin vermelho, radar, sirene, alarme).
- **CTA:** "Conheça o Movix Track" (CONFIRMADO) + logo oficial; tagline opcional "Seu carro. Seu controle. Sempre." (texto CONFIRMADO; uso: RECOMENDAÇÃO do strategist, regra de tagline principal PENDENTE).

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Reels 15 s | Os 5 blocos acima (detalhe de tempo, câmera e composição em `art-direction.md` §7–§9) | 1080×1920, 30 fps, MP4 H.264/AAC, `instagram-reels` | HyperFrames + GSAP (2.5D com CSS 3D) |
| Capa | A pergunta com o `?` cujo ponto é teal, e o ponto já pousado no mapa abaixo: pergunta e resposta no mesmo quadro, miolo legível no recorte do grid | PNG 1080×1920 (`instagram-stories` / `tiktok-capa`) | HTML/CSS com os mesmos tokens (ou quadro exportado da composição HyperFrames, desde que siga §10 de `art-direction.md`) |
| Legenda | Sem papel visual | texto | copywriter |

## Conceito de movimento

- **Ritmo (3 palavras):** respirado, preciso, assentado.
- **Linguagem de movimento:** poucos movimentos, cada um com motivo. Nada entra "porque sim": o ponto cai porque a pergunta pede resposta; a câmera recua porque a resposta está no celular; o celular sai porque a marca assina. Câmera virtual 2.5D lenta (planos em profundidade, paralaxe suave), nunca chicote, tremor ou zoom brusco. Desaceleração longa no fim de cada gesto (sensação de "pronto, resolvido").
- **Som:** sem locução (CONFIRMADO). Trilha só com licença verificada; sem trilha licenciada disponível → vídeo silencioso ou ambiente sintetizado localmente (pad grave suave + um único "toque" macio quando o ponto pousa), registrado em `producao/recursos/LICENCAS.md`. Proibido: bipe de alarme, sirene, sonar/radar, batimento tenso. Decisão final: motion-director.
