# Conceito criativo — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b1-post` · Agentes: art-director (+ copy de `criacao/copy.md`) · Data: 2026-12-14 · Versão vigente: v01 · Modo expresso
> Status: **RECOMENDAÇÃO (não aprovada)**. Base CONFIRMADA: mensagem e formato (briefing B1), paleta e direção "premium, minimalista, tecnológica" (`marca/perfil-da-marca.md`).

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A — "Do ponto de vista da sua mão" | O celular entra pela borda inferior do post, como se estivesse na mão de quem rola o feed; na tela, três camadas calmas e abstratas (o ponto do veículo, uma linha do tempo, uma curva) | íntimo, sereno, preciso | Fotografia de produto de hardware minimalista: um objeto de vidro sobre fundo noturno, luz baixa e suave vinda de trás | **Escolhido** |
| B — "Constelação de controle" | Localização, histórico e rotas como três marcas geométricas que orbitam e convergem num único ponto (o app) | sistêmico, técnico, frio | Diagramas suíços e interfaces de software de precisão | Descartado |

**Justificativa.** A peça existe para reconhecimento de marca junto ao proprietário de veículo (CONFIRMADO, briefing). "Na palma da mão" é uma imagem física. O território A a mostra sem desenhar mão nenhuma: a borda inferior do post faz o papel da palma, e a mão que segura o celular é a de quem está vendo. O território B comunica "sistema", mas demora mais que 3 s para virar "palma da mão", e órbitas concêntricas lembram radar, que está no "don't" da marca (`02-identidade-visual.md`, Do/Don't).

## Conceito escolhido

- **Nome do conceito:** Do ponto de vista da sua mão.
- **Ideia:** o celular está na mão de quem vê o post. A Movix não aparece vigiando o carro; o dono aparece com o carro no próprio app.
- **Headline-mãe:** "Seu veículo na palma da mão." (literal de `copy.md`, opção A)
- **Narrativa:** a headline chama a atenção ("seu veículo"), o celular sobe pela borda e já está na mão, e o texto de apoio e o CTA resolvem ("Localização, histórico e rotas num só app." → "Saiba mais no link da bio").
- **Como imagem e texto trabalham juntos:** a segunda linha da headline, "na palma da mão.", é a única palavra em teal no texto. O teal se repete num único lugar, o ponto do veículo dentro da tela. Esse fio de cor liga o que se lê ao que se vê. Regra herdada do projeto 2026-001: **teal = a pessoa / o que é dela.**
- **Por que é da marca e memorável:** a peça fica com o enquadramento de produto premium (vidro, escuro, luz baixa, muito espaço) e evita os códigos da "rastreadora tradicional" (mapa de ruas, pin vermelho, radar, cadeado, sirene). O ponto de vista em primeira pessoa (o celular cortado pela borda) é simples de reconhecer e dá para repetir nas próximas peças.
- **CTA:** "Saiba mais no link da bio" (literal de `copy.md`).

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Post "Movix Track, na palma da mão" | Celular abstrato em HTML/CSS saindo pela borda inferior direita; headline em 2 linhas com a linha 2 em teal; logo oficial no topo; CTA em pílula na base | `instagram-feed-retrato` 1080×1350 PNG | HTML/CSS → PNG (Playwright). 3D e motion não se justificam numa peça estática simples |

## Conceito de movimento (desdobramento futuro, fora do escopo)

- Ritmo (3 palavras): calmo, assentado, exato.
- Linguagem: o celular sobe da borda inferior e para sem rebote (`--easing-suave`, 600 ms); as camadas da tela aparecem em sequência, com 120 ms entre elas.
- Som: PENDENTE (somente áudio licenciado).
