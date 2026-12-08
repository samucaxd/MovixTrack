# Direção de arte: lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> **[DADOS DE DEMONSTRAÇÃO]**: DemoTech Soluções e Pulso IA são fictícios. Nenhuma peça deste projeto pode ser publicada.
> Projeto: `2026-001-lancamento-solucao-ia-demo` · Agente: art-director · Data: 2026-12-08
> Status da identidade usada: **RECOMENDAÇÃO (não aprovada)**. O brandbook está PENDENTE (`marca/brandbook/02-identidade-visual.md`, `04-motion-e-3d.md`), então este documento define uma **direção de campanha** e não a identidade oficial da DemoTech. Não copie estes valores para o brandbook sem aprovação do usuário.
> Conceito: `criacao/creative-concept.md` (território A, "Fila em ordem") · Tokens: `criacao/tokens.css` (fonte única dos valores abaixo; em caso de divergência, vale o tokens.css).

## Princípio do sistema

Três regras, que todo produtor aplica sem exceção:

1. **Posição = urgência.** Na fila, a ordem vertical é a informação: o mais urgente fica no topo.
2. **Tracejado = sugestão da IA.** Contorno tracejado em tinta para tudo o que a IA propõe (resumo, rascunho, nova posição, rastro).
3. **Laranja sólido = decisão humana.** `--cor-sinal` só aparece onde uma pessoa age ou é chamada a agir: contorno da tira escolhida, selo "Seu time decide", fundo do encerramento e lâmina de CTA. **Nunca** para urgência, alerta, decoração ou destaque de palavra da IA.

A IA nunca é desenhada: aparece só como a ordem que produz.

## Paleta

Escolha de luz pelo cenário de uso: os estáticos (LinkedIn no desktop durante o expediente; feed do Instagram) usam o modo **papel**. O motion (tela cheia no celular, interface da plataforma por cima) usa o modo **noite**. O laranja-sinal é o mesmo nos dois modos. O matiz quente (laranja, ~36°) foi escolhido por significado ("pessoa, ação") e para fugir do azul/roxo típico de IA; os neutros tintos são levemente azulados (~254°) e o papel é levemente quente (~90°), sem cinza puro.

| Token | HEX | OKLCH | Uso | Proporção (estáticos) |
|---|---|---|---|---|
| `--cor-papel` | `#F3F0E8` | `oklch(95.5% 0.011 89.7)` | Fundo dos estáticos | ~70% |
| `--cor-superficie` | `#FFFFFF` | `oklch(100% 0 0)` | Corpo das tiras de chamado e cartões | ~15% |
| `--cor-tinta` | `#14181D` | `oklch(20.7% 0.012 254.1)` | Headline, texto principal, segmentos de urgência preenchidos, tracejado da IA, texto sobre laranja | ~8% |
| `--cor-tinta-2` | `#4B525B` | `oklch(43.6% 0.017 254.7)` | Texto secundário, rótulos de dados, contorno do segmento vazio | ~3% |
| `--cor-tinta-3` | `#646A72` | `oklch(52.2% 0.015 255.6)` | Texto terciário (rodapé, "Interface ilustrativa", paginação) | ~1% |
| `--cor-linha` | `#D3CEC2` | `oklch(85.2% 0.017 88.0)` | Borda das tiras, divisórias, marca-texto neutro da IA (fundo atrás de trechos lidos) | ~2% |
| `--cor-sinal` | `#E4572E` | `oklch(63.7% 0.184 36.5)` | **Somente decisão humana**: contorno sólido, selo, fundo do encerramento/CTA | ≤5% (exceto lâmina/cartela de CTA) |
| `--cor-sinal-escuro` | `#B23A16` | `oklch(51.9% 0.162 36.2)` | Texto laranja pequeno sobre papel/branco (ex.: "Seu time decide" fora do selo). Raro | <1% |
| `--cor-noite` | `#0F1317` | `oklch(18.4% 0.010 248.4)` | Fundo do motion | ~70% (motion) |
| `--cor-noite-2` | `#1B2128` | `oklch(24.5% 0.016 252.4)` | Corpo das tiras no motion | ~15% (motion) |
| `--cor-noite-linha` | `#2E3640` | `oklch(33.0% 0.021 254.1)` | Bordas e divisórias no motion | ~2% (motion) |
| `--cor-papel-suave` | `#A9AFB6` | `oklch(75.1% 0.012 252.1)` | Texto secundário no motion | ~3% (motion) |

Não há verde, amarelo ou vermelho de status: a urgência é codificada por posição + segmentos + rótulo, e não por cor (acessível a daltonismo por construção).

### Contraste verificado

Calculado em 2026-12-08 com a fórmula de luminância relativa da WCAG 2.x (script local; HEX → sRGB linear). AA: 4,5:1 para texto normal; 3:1 para texto grande (≥ 24 px CSS regular ou ≥ 18,66 px em negrito, o que nos canvases de 1080 px vale para todos os títulos) e para elementos gráficos que carregam informação.

| Texto / elemento | Fundo | Razão | Resultado | Uso permitido |
|---|---|---|---|---|
| tinta `#14181D` | papel `#F3F0E8` | **15,65:1** | AA/AAA | Qualquer texto |
| tinta | superfície `#FFFFFF` | **17,82:1** | AA/AAA | Qualquer texto |
| tinta-2 `#4B525B` | papel | **6,94:1** | AA | Corpo e rótulos |
| tinta-2 | superfície | **7,90:1** | AA/AAA | Corpo e rótulos |
| tinta-2 | linha `#D3CEC2` (marca-texto) | **5,03:1** | AA | Texto sobre marca-texto |
| tinta-3 `#646A72` | papel | **4,79:1** | AA | Rodapé e metadados |
| tinta-3 | superfície | **5,46:1** | AA | Metadados na tira |
| tinta | linha (marca-texto) | **11,35:1** | AA/AAA | Trecho lido pela IA |
| sinal `#E4572E` | papel | **3,23:1** | AA só para texto grande e gráficos | Contorno sólido, selo, títulos ≥ 48 px. **Nunca texto pequeno** |
| sinal | superfície | **3,68:1** | AA só para texto grande e gráficos | Contorno da tira escolhida |
| sinal-escuro `#B23A16` | papel | **5,25:1** | AA | Texto laranja pequeno |
| sinal-escuro | superfície | **5,98:1** | AA | Texto laranja pequeno |
| tinta | sinal | **4,84:1** | AA | Texto do selo, encerramento e CTA sobre laranja |
| branco `#FFFFFF` | sinal | 3,68:1 | Só texto grande | **Evitar**: use tinta sobre laranja |
| papel | noite `#0F1317` | **16,38:1** | AA/AAA | Texto no motion |
| papel | noite-2 `#1B2128` | **14,24:1** | AA/AAA | Texto nas tiras do motion |
| papel-suave `#A9AFB6` | noite | **8,43:1** | AA/AAA | Secundário no motion |
| papel-suave | noite-2 | **7,33:1** | AA/AAA | Metadados nas tiras do motion |
| sinal | noite | **5,06:1** | AA | Contorno e selo no motion |
| sinal | noite-2 | **4,40:1** | AA só para texto grande e gráficos | Contorno da tira escolhida no motion |
| linha | papel | 1,38:1 | Decorativo | Borda de tira: **não** carrega informação sozinha |
| noite-linha | noite | 1,53:1 | Decorativo | Borda de tira no motion: idem |

Regra: o tracejado da IA é sempre em tinta (15,65:1 no papel) ou papel (16,38:1 na noite), nunca em `--cor-linha`, porque carrega significado ("sugestão").

## Tipografia

Famílias instaladas localmente, sem CDN. Licenças conferidas em `/usr/share/doc/fonts-inter/copyright` e `/usr/share/doc/fonts-jetbrains-mono/copyright` (2026-12-08):

- **Inter / Inter Display 4.0** (pacote `fonts-inter 4.0+ds-1`): SIL OFL 1.1. Arquivos em `/usr/share/fonts/opentype/inter/`.
- **JetBrains Mono 2.304** (pacote `fonts-jetbrains-mono 2.304+ds-4`): o repositório oficial distribui sob SIL OFL 1.1, mas o arquivo de copyright do pacote Debian declara Apache-2.0. As duas licenças permitem uso comercial e embutir a fonte em imagem e vídeo. Registrar ambas em `producao/recursos/LICENCAS.md` (ver Dúvidas). Arquivos em `/usr/share/fonts/truetype/jetbrains-mono/`.

Papéis: **Inter Display** fala (títulos); **Inter** explica (corpo, texto da tira); **JetBrains Mono** só para **dados do chamado** (rótulo de urgência, canal, campos de resumo, paginação). O mono não é fantasia "tech": ele aparece apenas onde há um campo de dado, como numa ficha.

### Escala para estáticos (canvas 1080 px)

Proporção ~1,5 entre papéis vizinhos para a hierarquia ser óbvia. Piso de leitura: **26 px** (no celular, 1080 px viram ~400 px CSS, então 26 px ≈ 9,6 px na tela; o PDF do LinkedIn no desktop fica com ~550 px de largura, ≈ 13 px).

| Papel | Família | Licença | Peso | Tamanho em 1080 px | Entrelinha | Espaçamento |
|---|---|---|---|---|---|---|
| Display (headline do post, capa do carrossel) | Inter Display | OFL 1.1 | Bold 700 | 96 px no post (headline + linha de apoio); 112 px na capa do carrossel | 1,00 | −0,035em |
| Título (título de lâmina) | Inter Display | OFL 1.1 | Bold 700 | 76 px | 1,04 | −0,03em |
| Subtítulo | Inter Display | OFL 1.1 | SemiBold 600 | 48 px | 1,12 | −0,02em |
| Corpo | Inter | OFL 1.1 | Regular 400 | 34 px | 1,38 | 0 |
| Texto da tira (resumo do chamado) | Inter | OFL 1.1 | Medium 500 | 30 px | 1,20 | −0,005em |
| Dado (rótulo, campo, canal) | JetBrains Mono | OFL 1.1 / Apache-2.0 | Medium 500, CAIXA ALTA | 26 px | 1,20 | +0,06em |
| Selo "Seu time decide" | Inter | OFL 1.1 | SemiBold 600 | 28 px | 1,00 | +0,01em |
| Rodapé, "Interface ilustrativa" | Inter | OFL 1.1 | Medium 500 | 26 px | 1,20 | +0,01em |

Regras: `text-wrap: balance` nos títulos e `pretty` no corpo. Medida do corpo ≤ 48 caracteres por linha nas lâminas (~900 px a 34 px). Títulos com no máximo 3 linhas no carrossel e 4 no post. Quebra manual só entre frases. Nada de itálico, sublinhado decorativo ou texto em gradiente. A ênfase vem de peso ou de cor **tinta vs. tinta-2**; o laranja nunca destaca uma palavra da headline, a menos que essa palavra seja a decisão humana ("você", "seu time").

### Escala para vídeo (canvas 1080×1920)

Referência: título entre 4% e 9% da altura (77–173 px); linhas calmas entre 2,5% e 4% (48–77 px) (HyperFrames `references/motion.md`).

| Papel | Família | Peso | Tamanho | % da altura | Entrelinha |
|---|---|---|---|---|---|
| Herói (nome "Pulso IA" no encerramento) | Inter Display | Bold 700 | 144 px | 7,5% | 0,98 |
| Título de cena | Inter Display | Bold 700 | 96 px | 5,0% | 1,02 |
| Linha calma / headline do encerramento | Inter Display | SemiBold 600 | 64 px | 3,3% | 1,10 |
| CTA | Inter | SemiBold 600 | 56 px | 2,9% | 1,10 |
| Texto da tira | Inter | Medium 500 | 32 px | — | 1,20 |
| Dado | JetBrains Mono | Medium 500 | 26 px | — | 1,20 |

Texto claro sobre fundo escuro: +1 degrau de peso no corpo (Medium no lugar de Regular) e tracking +0,005em.

### Entrega das fontes

`tokens.css` declara `@font-face` com `local()` primeiro e o caminho absoluto do sistema como alternativa (funciona em `file://` no Playwright). Para render portátil no HyperFrames, **RECOMENDAÇÃO**: copiar só os arquivos usados (InterDisplay-Bold/SemiBold, Inter-Regular/Medium/SemiBold, JetBrainsMono-Medium) para `producao/recursos/fontes/` do projeto, junto com o texto da licença (a OFL permite redistribuir com o aviso), e trocar a `url()` por caminho relativo. Essa cópia fica com o produtor.

## Grid e zonas seguras por formato

Base de 8 px; todas as medidas são múltiplas de 8 (exceto a espessura de linha).

| Formato | Canvas | Margens (sup / lat / inf) | Colunas | Zona segura | Observações |
|---|---|---|---|---|---|
| `instagram-feed-retrato` (post) | 1080×1350 | 96 / 96 / 88 | 6 col. de 128 px, gutter 24 | Área viva x 96–984, y 96–1262 | HIPÓTESE a conferir: a grade do perfil do Instagram exibe o post em 3:4, cortando ~34 px de cada lado. A margem de 96 px cobre isso. **Zonas:** headline y 96–384 (3 linhas a 96 px, quebra sugerida "A IA organiza / a fila. / Seu time decide.", com "Seu time decide." em `--cor-sinal`, 3,23:1, permitido por ser texto grande) · linha de apoio y 416–560 (corpo 34 px, até 3 linhas) · fila y 608–1136 (5 tiras de 96 px + gaps de 12) · rodapé y 1176–1262 (CTA + "DemoTech" + "Interface ilustrativa") |
| `linkedin-documento-retrato` (carrossel) | 1080×1350 | 104 / 90 / 88 | 6 col. de 130 px, gutter 24 | Conteúdo x 90–990, y 104–1170 · rodapé y 1206–1262 | Rodapé fixo em todas as lâminas: "DemoTech · Pulso IA" (esq.) e paginação "3/7" em mono (dir.; a sequência informa o progresso). HIPÓTESE: o visor do LinkedIn sobrepõe controles nas bordas, por isso nada essencial fica a menos de 88 px de qualquer borda. Título sempre começa em y 104 (mesma altura em todas as lâminas) |
| `instagram-reels` (motion) | 1080×1920 | — | — | **y 288–1248; x 120–888, estreitando para x 120–780 abaixo de y 840** (`documentacao/formatos-redes-sociais.md`) | Fora da zona: só textura (tiras cortadas pela borda, fundo). **Zonas:** título de cena y 300–620 (largura 768) · fila y 680–1220, tiras com x 120–780 (largura 660, constante para não mudar de largura ao cruzar y 840) · encerramento: herói y 420–580, headline y 620–820 (x 120–888), CTA y 900–1040 e "DemoTech" y 1140–1200 (x 120–780). Validar com `npx hyperframes check --safe-zone reels` (e `tiktok`) |

Capa do Reels: quadro do fim da batida 2 (fila já ordenada + título), com o título dentro de y 288–1248, que também sobrevive ao corte 3:4 da grade do perfil.

## Imagem

- **Estilo:** **interface ilustrativa tipográfica** construída em HTML/CSS (as tiras, o cartão de resumo, o rascunho). Sem fotografia, ilustração de pessoas, 3D ou imagem gerada por IA.
- **Por quê:** o pilar "Ver para crer" pede funcionamento visível, e não há número, cliente ou foto real para mostrar. Uma foto de banco de "atendente sorrindo" seria genérica, e uma imagem gerada por IA contradiria a mensagem de controle humano.
- **Honestidade:** o produto é fictício e não há tela real, então a interface é **ilustrativa** e leva o rótulo "Interface ilustrativa" (rodapé, `--cor-tinta-3`, 26 px). Ela não imita o layout de nenhum helpdesk real (Zendesk, Freshdesk, Intercom, Salesforce).
- **Conteúdo das tiras (ilustrativo, sem números):** resumos genéricos e plausíveis, por exemplo "Cobrança duplicada na fatura" (URGENTE), "Integração parou de sincronizar" (URGENTE), "Erro ao acessar o painel" (ALTA), "Como exportar o relatório mensal" (NORMAL), "Pedido de troca de senha" (NORMAL). Sem IDs numéricos, horários, SLA, nomes de pessoas ou de clientes. Canal como dado: `E-MAIL`, `CHAT`, `FORMULÁRIO`. O texto final pode ser ajustado pelo copywriter.
- **Fonte e licença:** produção própria em HTML/CSS; fontes OFL. Nenhum asset de terceiros.

## Elementos gráficos

| Elemento | Especificação (estáticos · motion) | Significado |
|---|---|---|
| **Tira de chamado** | Altura 96 px · 80 px; largura da coluna de conteúdo; fundo `--cor-superficie` · `--cor-noite-2`; borda 2 px `--cor-linha` · `--cor-noite-linha`; raio 6 px; padding lateral 28 · 24 px; gap entre tiras 12 px. Conteúdo da esquerda para a direita: marcador de urgência → 24 px → resumo (Inter Medium, 1 linha, reticências) → rótulo de urgência em mono, alinhado à direita | Um chamado |
| **Marcador de urgência** | 3 quadrados de 16 px · 14 px, gap 6 px, raio 2 px. Preenchido `--cor-tinta` (papel) / `--cor-papel` (noite); vazio = contorno 2 px `--cor-tinta-2` / `--cor-papel-suave`. URGENTE ■■■ · ALTA ■■□ · NORMAL ■□□ | Nível de urgência (forma + texto, nunca só cor) |
| **Rótulo de urgência** | JetBrains Mono Medium 26 px, caixa alta, +0,06em, `--cor-tinta-2` (URGENTE em `--cor-tinta`) | Nível em texto |
| **Rastro** | Contorno tracejado 2 px (traço 8, vão 6) em `--cor-tinta`, no tamanho da tira, no lugar de onde ela saiu, sem preenchimento + **seta de reordenação** vertical (traço 3 px, terminação quadrada, ponta em "V" aberto de 16 px) até a nova posição | A IA moveu o chamado (sugestão) |
| **Rascunho sugerido** | Cartão `--cor-superficie` com contorno tracejado 2 px `--cor-tinta` (mesmo traço), raio 6 px, padding 32 px, rótulo de dado "RESPOSTA SUGERIDA" em mono | Sugestão da IA, ainda não enviada |
| **Marca-texto neutro** | Fundo `--cor-linha` atrás de trechos do chamado, padding 0 6 px, sem raio | Trecho que a IA leu como importante |
| **Contorno de decisão** | Borda sólida 4 px `--cor-sinal` substituindo a borda da tira/cartão + sombra `--sombra-decisao` | O humano escolheu/decidiu |
| **Selo "Seu time decide"** | Retângulo `--cor-sinal`, raio 4 px, padding 12 × 20 px, Inter SemiBold 28 px `--cor-tinta` (4,84:1), opcionalmente com ícone de check desenhado em SVG (traço 3 px, tinta). Ancorado na borda superior direita da tira decidida, sobrepondo-a em 50% da altura | Ação humana |
| **Eixo de urgência** (carrossel, lâmina "classifica") | Linha vertical 2 px `--cor-tinta` à esquerda da fila, com rótulos de dado "MAIS URGENTE" (topo) e "PODE ESPERAR" (base) | Leitura da posição |
| **Ícones** | Só 3, desenhados em SVG próprio com traço de 3 px e terminação quadrada: seta, check, contorno de documento (se necessário). Sem biblioteca, sem emoji ou glifo Unicode | — |

Profundidade: tudo é chapado (borda, sem sombra), exceto o elemento decidido pelo humano, que "sobe" com `--sombra-decisao` (`0 16px 32px -12px` em tinta a 22%). Assim a decisão humana é a única coisa com elevação.

Proibidos pelo piso de qualidade (Impeccable craft-floor): barra lateral colorida em caixa arredondada (o marcador de urgência é um ícone à esquerda, não uma barra), sombra dura deslocada, vidro/blur decorativo, texto em gradiente, eyebrow/kicker acima de título, cards iguais de ícone + título + texto como estrutura.

## Motion

Para o `motion-director` (skill `motion-design`; HyperFrames + GSAP). 30 fps, ~15 s, silencioso.

### Curvas de easing (GSAP nomeadas → equivalente CSS)

| Token | GSAP | CSS `cubic-bezier` | Papel |
|---|---|---|---|
| `--easing-chegada` | `expo.out` | `(0.16, 1, 0.3, 1)` | Chegada de texto e elementos: cauda longa, pousa devagar |
| `--easing-reordenar` | `power2.inOut` | `(0.45, 0, 0.55, 1)` | Reordenação das tiras, câmera, objeto que vira mundo, inundação de cor |
| `--easing-saida` | `power3.in` | `(0.32, 0, 0.67, 0)` | Saídas: acelera e some |
| `--easing-decisao` | `power4.out` | `(0.25, 1, 0.5, 1)` | O momento autoral: o tracejado se fecha em laranja sólido e o selo pousa |
| `--easing-linear` | `none` | `linear` | Só progresso constante (desenho do traço tracejado se fechando, se for por `stroke-dashoffset`) |

Sem molas nem `back`/`elastic`: interface não quica (craft-floor e `motion.md`).

### Durações

| Token | Valor | Uso |
|---|---|---|
| `--duracao-instante` | 130 ms | Entrada por palavra (blur 6 → 0 px), troca por desfoque |
| `--duracao-saida` | 250 ms | Saídas (40–50% da entrada correspondente) |
| `--duracao-decisao` | 400 ms | Contorno tracejado → sólido; inundação de cor |
| `--duracao-chegada` | 600 ms | Entrada de bloco/tira/selo |
| `--duracao-objeto-mundo` | 650 ms | Tira cresce até virar o cartão de resumo |
| `--duracao-reordenar` | 700 ms | Cada tira na reordenação |
| `--atraso-palavra` | 67 ms | Stagger entre palavras |
| `--atraso-tira` | 60 ms | Stagger entre tiras (lista: 40–80 ms) |

### Regras de texto em movimento

- Texto **pousado fica parado** até sair. Nada flutua, pulsa, respira ou cresce devagar depois de pousar.
- Entradas variadas, no máximo uma por tipo de linha: título de cena = palavra por palavra com `blur(6px)` → 0 e opacidade 0 → 1 em 130 ms, 67 ms entre palavras, sem translação; linha calma = de `--cor-papel-suave` para `--cor-papel`, palavra a palavra (70–100 ms entre elas), sem mudar de posição; encerramento = linha inteira com blur 8 → 0 px em 160 ms.
- Tempo de leitura: 0,5 s + 0,3 s por palavra; a última linha do filme fica pelo menos 2 s (aqui, 3 s). Conferido contra `roteiro-motion.md` v01: cena 1 (6 palavras) pede 2,3 s e tem 2,5 · cena 2 (8) pede 2,9 e tem 3,0 · cena 3 (5) pede 2,0 e tem 2,0 · cena 4 (3) pede 1,4 e tem 2,0 · cena 5 (5) pede 2,0 e tem 2,5 · cena 6 (7) pede 2,6 e tem 3,0. **Tudo passa, mas sem folga nas cenas 2 e 3**: qualquer palavra a mais nelas exige mais tempo. Como o texto fica inteiro na tela durante toda a cena, a entrada palavra por palavra precisa terminar em até 0,6 s depois do início da cena.
- Saída por blur 0 → 8 px + fade em 130–250 ms, ou junto com o movimento da cena.
- Desfoque de movimento: `data-motion-blur="on"` na raiz. As tiras em reordenação se movem só na vertical (desfoque vertical de 6–12 px no pico).
- Sobreposição: o próximo elemento começa quando o anterior está 30–50% concluído.
- A ideia precisa estar legível nos 3 s iniciais só com o texto da tela (estratégia).

### Roteiro de batidas (alinhado a `criacao/roteiro-motion.md` v01)

| Batida | Tempo | O que acontece | Movimento / transição |
|---|---|---|---|
| 1 · Espera | 0,0–2,5 s | 1º quadro já cheio (sem tela vazia): 6 tiras por ordem de chegada no fundo noite, mais tiras cortadas pela borda acima e abaixo (fila longa). Cada tira mostra o **texto bruto** do cliente, truncado ("Olá, bom dia, estou tentando…"), e marcadores de urgência vazios; a tira do chamado urgente está na **última** posição visível. Texto: "Chamado urgente no fim da fila." (título de cena, y 300–620) | Título palavra por palavra a partir de 0,1 s (pronto até 0,6 s); segura; sai com blur em 250 ms no corte de cena |
| 2 · Lê e resume | 2,5–5,5 s | Um marca-texto neutro varre cada tira, e o texto bruto vira o resumo curto ("Cobrança duplicada na fatura"). Texto: "O Pulso IA lê e resume cada chamado." | Troca por desfoque por tira (saída 130 ms, entrada 130 ms), cascata de 60 ms de cima para baixo; o fundo não corta |
| 3 · Ordem | 5,5–7,5 s | Os marcadores de urgência se preenchem e as tiras se reordenam; o **mesmo** chamado da cena 1 faz o caminho mais longo e sobe ao topo. O rastro tracejado aparece no lugar de origem e some em 300 ms. Texto: "Ordena a fila por urgência." | Reordenação: 700 ms `power2.inOut` por tira, stagger 60 ms (a urgente começa primeiro), desfoque vertical de 6–12 px |
| 4 · Sugere | 7,5–9,5 s | A tira do topo cresce e vira o cartão (objeto vira mundo); as outras desfocam (~15 px) e somem. No cartão: resumo + campo "RESPOSTA SUGERIDA" com o rascunho em contorno **tracejado**. Texto: "Sugere uma resposta." | Objeto vira mundo: 650 ms `power2.inOut`, raio encolhendo; o conteúdo entra enquanto ainda cresce; linhas do rascunho com stagger de 80 ms |
| 5 · Seu time decide | 9,5–12,0 s | O tracejado se fecha em laranja sólido e o selo "Seu time decide" pousa (**1º aparecimento do laranja no filme**). Texto: "Seu time revisa e decide." Em 11,6 s o laranja do selo cresce e toma a tela inteira | Contorno: 400 ms `power4.out`; selo: 600 ms `expo.out`, escala 0,96 → 1, sem quique; inundação de cor 11,6–12,0 s, 400 ms `power2.inOut` (`clip-path: circle()` a partir do selo) |
| 6 · Encerramento | 12,0–15,0 s | Fundo `--cor-sinal`, texto `--cor-tinta` (4,84:1): "Pulso IA, da DemoTech." (herói "Pulso IA" 144 px + "da DemoTech." como linha calma) e o CTA "Agende uma demonstração." em bloco `--cor-noite` com texto `--cor-papel` (16,38:1). Último quadro parado ≥ 2,5 s | Linha inteira blur 8 → 0 px; CTA entra 300 ms depois; nada se move depois de pousar |

Tipos de transição no filme: 4 (reordenação, objeto vira mundo, inundação de cor e troca por desfoque), cada uma com causa visível. Nenhum crossfade entre mundos e nenhum corte seco entre batidas.

## 3D

Não se aplica: esta campanha não usa 3D nem Blender (ver "Ferramenta por peça").

## Moodboard (inspiração; não reproduzir)

Links de referência geral, não abertos nesta sessão (a pesquisa registrou bloqueio de rede para leitura de páginas). Conferir antes de citar.

| Referência | O que tirar dela | Link |
|---|---|---|
| Painéis split-flap de aeroporto e estação | A fila como informação viva que se reorganiza; linhas de altura fixa; a mudança de ordem como evento | https://en.wikipedia.org/wiki/Split-flap_display |
| Estilo Tipográfico Internacional (design suíço) | Grid rigoroso, hierarquia por tamanho e peso, tipografia como imagem | https://en.wikipedia.org/wiki/International_Typographic_Style |
| Protocolo de triagem por prioridade (ex.: Manchester) | O conceito de **classificar por urgência com critério explícito e decisão profissional**. Não usar as cores do protocolo nem a estética hospitalar | https://pt.wikipedia.org/wiki/Protocolo_de_Manchester |
| Quadro kanban físico | Cartões que mudam de posição como linguagem de prioridade; contorno e posição significam estado | https://en.wikipedia.org/wiki/Kanban_board |
| Revisão de texto com marcas (rascunho vs. aprovado) | Tracejado/provisório vs. sólido/definitivo; a marca do revisor humano | — (convenção editorial) |

## Do / Don't

| Fazer | Não fazer |
|---|---|
| Ordenar as tiras de cima (mais urgente) para baixo (pode esperar) em toda cena "depois" | Usar vermelho, amarelo ou verde para urgência; codificar urgência só por cor |
| Reservar `--cor-sinal` para a decisão humana e para o CTA | Usar laranja para destacar palavras aleatórias, ícones da IA ou fundo decorativo |
| Mostrar a sugestão da IA em tracejado tinta | Desenhar a IA: robô, cérebro, rede neural, partículas, brilho, gradiente roxo/azul, "olho" que escaneia |
| Rotular "Interface ilustrativa" onde houver tela simulada | Imitar a interface de Zendesk, Freshdesk, Intercom, Salesforce ou qualquer produto real |
| Usar conteúdo de chamado genérico e sem números | Inventar IDs, horários, SLA, métricas, nomes de clientes ou de agentes |
| Mono só para campos de dado do chamado | Mono em headline, corpo ou CTA como fantasia "tech" |
| Escrever "DemoTech" em texto (Inter SemiBold) | Criar um logotipo ou monograma para a DemoTech |
| Manter títulos parados depois de pousar; um momento autoral (a decisão) | Fade + slide-up em tudo; elementos flutuando, pulsando ou quicando |
| Tinta sobre laranja (4,84:1) | Branco sobre laranja (3,68:1) em texto que não seja grande |
| Elevação só no elemento decidido pelo humano | Sombra em todas as tiras, sombra dura deslocada, vidro fosco decorativo |
| Respeitar y 288–1248 / x 120–888 (780 abaixo de y 840) no Reels | Texto, CTA ou "DemoTech" fora da zona segura vertical |
| Deixar o título carregar o próprio peso | Rótulo pequeno em caixa alta acima da headline (eyebrow, banido) |

## Especificação por peça

| Peça | Formato | Hierarquia (ordem de leitura) | Zona segura | Obrigatórios |
|---|---|---|---|---|
| Post IG | 1080×1350, PNG, modo papel | 1) headline (display 96 px) → 2) linha de apoio → 3) tira decidida com selo → 4) rastro + demais tiras → 5) rodapé com CTA | x 96–984, y 96–1262 | "DemoTech · Pulso IA", CTA "Agende uma demonstração: link na bio" (texto final do copywriter), "Interface ilustrativa" |
| Carrossel LinkedIn | 1080×1350 × N lâminas, PDF + PNGs, modo papel; lâmina final de CTA em fundo `--cor-sinal` com texto tinta | Por lâmina: 1) título (76 px; capa 112 px) → 2) a tira/cartão da etapa → 3) corpo curto (34 px) → 4) rodapé | x 90–990, y 104–1170; rodapé y 1206–1262 | Rodapé com "DemoTech · Pulso IA" e paginação; CTA na última lâmina; "Interface ilustrativa" nas lâminas com interface |
| Motion | 1080×1920, MP4, 30 fps, ~15 s, sem áudio, modo noite → encerramento em laranja | 1) título de cena → 2) a fila em movimento → 3) cartão e decisão → 4) "Pulso IA" + CTA | y 288–1248; x 120–888 (x 120–780 abaixo de y 840) | "DemoTech" e "Pulso IA" no encerramento, CTA na tela ≥ 3 s, "Interface ilustrativa" (26 px, papel-suave) nas cenas 1–5 |

## Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Post Instagram | HTML/CSS + Playwright (skill `design-grafico`) | Peça tipográfica e diagramática: texto editável, tokens compartilhados, export exato em 1080×1350 e validação com `validar-midia.mjs` |
| Carrossel LinkedIn | HTML/CSS + Playwright → PDF + PNGs (skill `design-grafico`) | Mesmos componentes (tira, rastro, selo) do post; uma lâmina por página; o texto continua selecionável no PDF |
| Motion vertical | HyperFrames + GSAP (skill `motion-design`; GSAP local na pasta do projeto, regra 10 do CLAUDE.md) | Reaproveita o mesmo HTML/CSS e o `tokens.css` dos estáticos, o que garante coerência visual exata. Os movimentos pedidos (reordenação, objeto vira mundo, inundação de cor, texto palavra por palavra) são 2D nativos de GSAP. `hyperframes check` valida a zona segura |
| — | **Blender: não usar** | (1) Não há objeto físico a modelar: o produto é software, e a DemoTech não tem logo. (2) 3D puxaria para a estética genérica de IA (superfícies brilhantes, partículas, "cérebros"), que o conceito rejeita. (3) A linguagem do conceito é tipográfica e chapada; profundidade 3D contradiz "elevação só na decisão humana". (4) Custo e risco sem ganho: render, ambiente Blender e composição de passes para 15 s de vídeo que o HyperFrames resolve sozinho. A skill `producao-3d` não é acionada |

## Dúvidas / pendências para o Creative Director

1. **Licença do JetBrains Mono:** o repositório oficial usa OFL 1.1 e o pacote Debian declara Apache-2.0. As duas permitem o uso. Registrar ambas em `producao/recursos/LICENCAS.md` (arquivo fora do meu escopo nesta tarefa).
2. **Sobretítulo do post ("Lançamento · Pulso IA", `copy.md` peça 1):** um rótulo acima da headline é um eyebrow, banido pelo piso de qualidade (Impeccable craft-floor). Proposta: "Pulso IA" entra no rodapé ("DemoTech · Pulso IA") e a palavra "lança" fica na linha de apoio ou na legenda. Decisão do Creative Director com o copywriter (não alterei a copy).
3. **Numerais nos títulos do carrossel ("1.", "2.", "3."):** aceitos, porque a sequência é a própria informação (a capa promete três passos). Ficam em Inter Display, como parte do título, sem selo nem círculo.
4. **Copy vs. tempo do motion:** as cenas 2 e 3 estão no limite do tempo de leitura (ver Motion). Qualquer palavra a mais exige mais tempo nessas cenas.
5. **Corte 3:4 da grade do Instagram e controles do visor do LinkedIn:** tratados como HIPÓTESE (margens folgadas). Conferir na plataforma antes de qualquer uso real.
6. **Marcação de demonstração nas peças renderizadas:** decidir se os PNG/PDF/MP4 levam um aviso visível de demonstração ou só a marcação no nome do arquivo e no relatório (regra 3 do CLAUDE.md).
