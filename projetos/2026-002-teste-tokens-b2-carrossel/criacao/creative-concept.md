# Conceito criativo — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste B2 (linha de base da medição de economia de tokens). Nada aqui é publicado, agendado ou enviado.
>
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: art-director (copy em paralelo pelo copywriter) · Data: 2026-12-14
> Status: **RECOMENDAÇÃO (não aprovada)**. Decisões tomadas sem perguntas ao usuário, por instrução, registradas como HIPÓTESE quando aplicável.
> Bases: `briefing/briefing.md`, `estrategia/strategy.md` (ideia central "o controle se perde nos detalhes do dia a dia; o Movix Track reúne esse controle em um único lugar"), `marca/brandbook/02-identidade-visual.md`.

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A · **Cinco peças, um lugar** | Cada sinal é uma peça solta do controle sobre o veículo; ao longo do documento as peças vão sendo "vistas" uma a uma e, na última lâmina, se alinham num único lugar: o Movix Track. | preciso, calmo, resolutivo | Painel de instrumentos à noite e interfaces de produto de software: fundo azul-noite, geometria de quadrados arredondados, numeração em fonte mono de sistema, uma cor de acento só | **Escolhido** |
| B · **Folha em branco** | Editorial claro: fundo branco, numerais gigantes em azul principal, texto preto, muito respiro, cada sinal como um verbete. | sóbrio, editorial, leve | Livro de bolso de design, relatório anual impresso | Descartado |

**Por que A:**

1. Materializa a estratégia literalmente. "Detalhes espalhados → um único lugar" vira uma mecânica visual (peças soltas → peças alinhadas) e não só um texto. A virada da lâmina 6 fica visível mesmo sem ler.
2. Cria progressão para o formato documento. A mesma composição de 5 peças se repete em L2–L5, e a peça "da vez" acende. Quem desliza percebe que avança e que falta pouco, o que é o comportamento desejado (ler até a L6).
3. Sustenta o posicionamento "produto tecnológico, não rastreadora". Fundo escuro e mono de sistema lembram interface de produto (o universo Tesla/Linear citado pelo usuário), sem mapa, pin, radar, cadeado nem vermelho.
4. Destaca no feed do LinkedIn, que é majoritariamente branco. O B se mistura ao feed e, com teal proibido sobre branco (1,86:1), perderia o acento da marca.

## Conceito escolhido

- **Nome do conceito:** Cinco peças, um lugar.
- **Ideia:** o controle sobre o veículo não some de uma vez: ele se espalha em cinco pequenas peças do dia a dia. O carrossel mostra cada peça solta e termina com todas encaixadas num só lugar.
- **Headline-mãe:** a do pedido, "5 sinais de que você precisa de mais controle sobre o seu veículo" (CONFIRMADO). Redação final: copywriter.
- **Narrativa:**
  - Início (L1): cinco quadrados arredondados soltos, inclinados, em azul. Ninguém está aceso. A promessa do título tem a palavra "controle" em teal.
  - Tensão (L2–L5): a cada lâmina, um quadrado acende em teal e ganha um glifo do sinal (vaga, percurso, distância, ponto fora do quadro). Os já vistos ficam em azul pleno; os futuros, só em contorno. O trilho de progresso no topo avança.
  - Resolução (L6): o 5º sinal entra curto, e então as cinco peças aparecem alinhadas, retas e todas em teal dentro de um cartão: o "único lugar". Embaixo, as funções do Movix Track pelo nome, o CTA com "controle" em teal e o logo.
- **Como imagem e texto trabalham juntos:** o texto nomeia o sinal; a peça acesa é o mesmo sinal em forma. O teal é a cor do controle: aparece só no que é "controle" (a palavra no título e no CTA, a peça da vez, o numeral, o trilho atual). Assim, a palavra-chave do CTA ("controle") já foi vista três vezes antes de ser pedida.
- **Por que é da marca e memorável:** o quadrado arredondado ecoa o ícone "X" da Movix Track sem redesenhá-lo; a paleta usa só as três cores CONFIRMADAS sobre um azul-noite derivado do azul principal; o mono (JetBrains Mono, CONFIRMADO para números/sistema) dá a voz de "interface". A memória que fica é "as peças se encaixaram", não "fui assustado".
- **CTA:** "Comente 'controle' para receber mais informações" (CONFIRMADO, literal), com "controle" em teal.

## Desdobramento por peça

| Lâmina | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| L1 Capa | 5 peças grandes soltas, nenhuma acesa; título de 4 linhas com "controle" em teal; trilho vazio; "Deslize" no rodapé | 1080×1350, página 1 do PDF | HTML/CSS + Playwright |
| L2–L5 Sinais 01–04 | Numeral mono grande em teal; cluster das 5 peças com a peça n acesa e com glifo; título + apoio ancorados embaixo | Páginas 2–5 | HTML/CSS + Playwright |
| L6 Sinal 05 + virada + CTA | "05" e sinal curto no topo; cartão com as 5 peças alinhadas + funções; CTA; logo oficial | Página 6 | HTML/CSS + Playwright |
| Legenda | Sem visual (copywriter) | Texto | — |

Detalhes executáveis (medidas, cores, glifos): `criacao/art-direction.md` e `criacao/tokens.css`.

## Conceito de movimento

Não se aplica: o entregável é PDF estático. Se um dia virar vídeo, a ação central é a L6: as peças giram até 0° e deslizam para a fila em `--easing-encaixe` (900 ms, escalonadas em 80 ms). Valores em `tokens.css`. RECOMENDAÇÃO (não aprovada).
