# Relatório de QA — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste B2 (linha de base da medição de economia de tokens). Nada aqui é publicado, agendado ou enviado.
>
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-14

Peça avaliada: carrossel "5 sinais" v01 (`peca.json` → `versao: v01`), 6 lâminas, documento PDF 4:5 1080×1350, mais a legenda LinkedIn de `criacao/copy.md`.
Fontes lidas: `briefing/briefing.md`, `estrategia/strategy.md`, `criacao/copy.md`, `criacao/art-direction.md`, `criacao/tokens.css`, `production-plan.md`, `producao/arquivos-fonte/design/carrossel-5-sinais/` (6 HTML, `estilos.css`, `peca.json`), `producao/renderizacoes/carrossel-5-sinais/` (6 PNG, PDF e `validacao.txt`), `producao/recursos/LICENCAS.md`, `marca/perfil-da-marca.md`, `marca/tom-de-voz.md` e `marca/logotipos/LEIAME.md`.

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1. Carrossel PDF (6 p.) | `producao/renderizacoes/carrossel-5-sinais/carrossel-5-sinais.pdf` | Sim | `node ferramentas/validar-midia.mjs <pdf> --formato linkedin-documento-retrato` → **APROVADO**, exit 0. 6 páginas de 810×1013,04 pt (= 1080×1350 px a 96 ppi), 0,483 MB. Avisos: limites de tamanho e de páginas sem valor cadastrado em `formatos.json` (`null`). `pdfinfo`: Chromium/Skia, não criptografado, 6 páginas. `pdfimages`: 1 imagem 1080×1350 por página. Comparação pixel a pixel das páginas (`pdftoppm -r 96`) com os PNGs: diferença média 0,00 nas 6 |
| 2. PNGs das 6 lâminas | `slide-01.png` … `slide-06.png` | Sim (6/6) | `--formato linkedin-documento-retrato` → REPROVADO **só pela extensão**: o ID aceita apenas `pdf` e não mede dimensões de PNG. Verificação complementar com `--formato instagram-feed-retrato` (mesmo canvas 4:5 1080×1350) → **APROVADO** nos 6 (1080×1350, png, de 0,117 a 0,147 MB). **Avaliação:** a verificação complementar é aceitável. O entregável de plataforma é o PDF. Os PNGs são insumo e cópia de trabalho, e as dimensões medidas são as mesmas do formato pedido. A lacuna fica na ferramenta (ver correção 7) e não na peça |
| 3. Legenda LinkedIn | `criacao/copy.md` § "Legenda final" | Sim (texto) | Sem validação automática para texto. Contagem por script: 533 caracteres, com o hook até "reconhece?" em 137 caracteres. O arquivo `entrega/legendas/legenda-linkedin.txt` ainda não existe. Pelo `production-plan.md`, ele é cópia do Creative Director na etapa de entrega, então não bloqueia |
| Arquivos-fonte editáveis | `producao/arquivos-fonte/design/carrossel-5-sinais/` | Sim | 6 HTML, `estilos.css` e `peca.json`, todos com `[DADOS DE DEMONSTRAÇÃO]`. O texto está em HTML real. Tokens vêm de `criacao/tokens.css` |

Especificações: `ferramentas/formatos.json` foi verificado em 2026-12-08, há 6 dias. Está dentro da janela de 90 dias, então não foi preciso reverificar.

### Verificações específicas pedidas

| Item | Resultado | Evidência |
|---|---|---|
| CTA literal | OK | L6: `Comente “controle” para receber mais informações.` As aspas curvas são permitidas por `copy.md` ("o texto não muda"). Na legenda o texto é idêntico, com aspas retas. É o único CTA da peça |
| "rastreador/rastreamento" | Ausente | `grep -rniE 'rastre'` nos 6 HTML e no CSS: 0 ocorrências. Também 0 nas lâminas renderizadas, na legenda e nas hashtags (#MovixTrack #Mobilidade #Tecnologia) |
| Movix Fleet | Ausente | `grep 'fleet'` nas fontes da peça: 0. Também não aparece nas lâminas nem na legenda |
| Estatísticas, promessas absolutas, funcionamento técnico | Ausentes | O "5" é a contagem da lista. Nenhuma ocorrência de 100%, garantido, nunca mais, tempo real, segurança, roubo, protege ou impede. As funções aparecem só como nomes nos chips da L6, sem verbo nem explicação. "Bloqueio/desbloqueio" não é descrito |
| Ortografia slide a slide | OK | L1 "5 sinais de que você precisa de mais controle sobre o seu veículo" / "Situações do dia a dia. Quantas você reconhece?" · L2 "Você já esqueceu onde estacionou." + apoio · L3 "Você não sabe quanto rodou na semana." + apoio ("sexta-feira", "reconstituir") · L4 "O carro sai das suas mãos." + apoio · L5 "Você estaciona e leva a preocupação junto." + apoio · L6 "Está tudo espalhado." / "Chave, documentos, apps, anotações, memória." / "Movix Track. Seu veículo na palma da mão." / chips / "Em um único lugar." / CTA. Todos conferem com `copy.md` palavra por palavra e sem erro de acentuação. "Movix Track" está grafado corretamente (M e T maiúsculos, com espaço) |
| Legenda | OK | Ortografia e gramática corretas, sem termos a evitar e sem URL, preço ou Fleet. Lista só 4 funções, como decidido em `copy.md` |
| Legibilidade da capa em miniatura | OK | Título a 96 px fica com ≈ 32 px na largura de ≈ 360 pt do feed. São 4 linhas, contraste #F4F7FC/#061335 de 16,97:1 e "controle" em teal com 9,79:1. A promessa "5 sinais…" abre a primeira linha. O apoio de 38 px fica com ≈ 13 pt. O rótulo "5 SINAIS" e o "1/6", de 26 px, ficam com ≈ 9 pt e são secundários |
| Licenças | OK | Inter e Inter Display (OFL 1.1) e JetBrains Mono (Apache 2.0) têm o texto integral versionado em `producao/recursos/fontes/LICENCA-*.txt`. Logo e ícone são cópias oficiais registradas em `LICENCAS.md`, e os glifos são produção própria. Lufga e Iconsax não foram usadas. O uso de `logo-preto.png` e `icon-preto.png` sobre fundo escuro segue `marca/logotipos/LEIAME.md`: o nome indica a cor do fundo e o quadrado branco faz parte do ícone oficial |
| `[DADOS DE DEMONSTRAÇÃO]` | OK | Presente em briefing, strategy, copy, art-direction, tokens, plano, LICENCAS, `peca.json`, `estilos.css`, nos 6 HTML e em `validacao.txt`. Os PNGs e o PDF não têm texto de demonstração visível e não exibem dado inventado |

### Desvios declarados pelo designer (copy × peça × direção de arte)

| Desvio | Avaliação |
|---|---|
| Paginação "2/6" (a direção de arte pedia "02 / 06") e rótulo "SINAL 01" (a direção pedia "SINAL 01 / 05") | **Aceito.** Segue literalmente a `copy.md` (`2/6`, `Sinal 01`), e a copy prevalece no texto. Há um efeito colateral de posição, descrito na correção 1 |
| Título da capa sem ponto final | **Aceito.** O próprio texto da capa em `copy.md` (tabela e título do documento) não tem ponto. A regra "títulos levam ponto final" vale para os títulos-frase L2–L6, e todos eles têm ponto |
| Sinal 05 a 48 px, com apoio a 32 px | **Aceito com ressalva.** Os 48 px seguem `--escala-sinal5`. O apoio de 32 px (fixo no CSS, sem token) fica abaixo da regra "nada essencial abaixo de 38 px" (`art-direction.md` §2) e dá ≈ 11 pt em miniatura. É legível e o conteúdo é secundário. Ver correção 3 |
| "Em um único lugar." ao lado das 5 peças, no topo do cartão | **Aceito.** O texto não muda, e a posição reforça o conceito "Cinco peças, um lugar" ao ligar as peças alinhadas à frase |

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Objetivo, público, mensagem, estrutura de 6 lâminas (capa, sinais 01–04 e sinal 05 com virada e CTA), formato PDF 4:5 e todas as restrições foram atendidos. Desconto: a hierarquia pedida em `copy.md` para a L6 (CTA em 2º lugar) não fica nítida, porque o bloco do sinal 05 (numeral teal de 112 px + 48 px) compete com o CTA de 44 px |
| Identidade da marca | 20 | 19 | Paleta CONFIRMADA com teal disciplinado (só "controle"). Inter, Inter Display e JetBrains Mono licenciadas. O logo oficial é usado na versão certa para fundo escuro, sem alteração. Tom de voz conforme. Não há estética de "rastreadora" (sem pin, mapa ou cadeado). Desconto: a peça foi aprovada com base em voz e direção ainda PROVISÓRIAS/RECOMENDAÇÃO, o que é esperado neste teste |
| Qualidade visual | 20 | 17 | O sistema é consistente: trilho de progresso, cluster fixo, a peça atual "endireitada" com glifo e a resolução da L6. O texto fica ancorado embaixo, com bom contraste e sem cortes, e tudo está dentro da área útil (88–992 × 104–1254). Descontos: paginação muda de lugar (topo em L1/L6, rodapé em L2–L5); faixa vazia de ≈ 150 px entre o CTA e o logo na L6 enquanto o apoio foi reduzido a 32 px; rótulo "5 SINAIS" repete o início do título da capa |
| Qualidade da comunicação | 15 | 14 | Hook claro, uma ideia por lâmina, sem erros de ortografia, CTA literal e nenhuma afirmação sem base. A legenda complementa as lâminas sem repeti-las. Desconto: na capa, a hierarquia "5 sinais" > restante pedida pela copy não aparece visualmente (`<strong>` sem diferença perceptível). O foco fica em "controle", o que é coerente com o conceito, mas é um desvio não registrado |
| Qualidade técnica | 15 | 14 | Dimensões exatas, PDF íntegro de 6 páginas idênticas aos PNGs, fontes carregadas (`document.fonts` loaded, 0 requisições externas) e fontes editáveis versionadas. Descontos: o PDF é rasterizado (texto não selecionável nem pesquisável, sem tags de acessibilidade), que é o comportamento padrão de `exportar-design.mjs`; há tamanho fixo de 32 px fora dos tokens; e os nomes dos renders não levam sufixo de versão |
| Adequação à plataforma | 5 | 4 | 4:5 1080×1350 em PDF multipágina, nativo do LinkedIn. Indicação de continuidade presente. Legenda com 533 caracteres e hook antes do "ver mais". Desconto: os limites de páginas e de tamanho do PDF no LinkedIn não estão cadastrados (`null`). O arquivo é pequeno (0,48 MB, 6 p.), então o risco é baixo |
| **Total** | **100** | **92** | |

### Falhas críticas

- [x] **Nenhuma.** Itens conferidos: fatos (só nomes de funções CONFIRMADOS; sinais sem dado), ortografia de headline, CTA e marca, dimensões e integridade, cortes e zona segura, licenças, cópia de concorrente, credenciais (nenhuma nos arquivos), entregáveis, marcação de demonstração e publicação (nenhuma).

### Problemas encontrados

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Carrossel | `slide-01.html` e `slide-06.html` usam `.rotulo-dir` (topo, y ≈ 134) para "1/6" e "6/6". `slide-02…05.html` usam `.paginacao` no rodapé (y ≈ 1238). A direção de arte não prevê paginação na L1 nem na L6 | BAIXA | graphic-designer | Escolher uma única posição para a paginação nas 6 lâminas (rodapé, como em L2–L5) ou removê-la em L1/L6, conforme `art-direction.md` §3–§4 |
| 2 | Carrossel L6 | `slide-06.png`: CTA de 44 px (y ≈ 945–1040) abaixo do bloco do sinal 05 (numeral teal de 112 px + título de 48 px). Faixa vazia de ≈ 150 px entre o CTA e o logo (y ≈ 1042–1192). `copy.md` pede a hierarquia 1) virada, 2) CTA, 3) sinal 5, 4) funções | MÉDIA | art-director (decisão de escala) → graphic-designer (execução) | Usar o respiro disponível para dar ao CTA peso maior que o do bloco do sinal 05 (por ex. CTA ≥ 48 px ou sinal 05 em escala menor), mantendo os 31 px de respiro do logo |
| 3 | Carrossel L6 | `estilos.css` linha 133: `.l6-sinal-apoio { font-size: 32px }` está fixo, sem token, e abaixo do mínimo de 38 px para texto com sentido (`art-direction.md` §2) | BAIXA | graphic-designer (com aval do art-director se o token mudar) | Criar o token (ex.: `--escala-apoio-l6`) ou subir para 38 px se o espaço da correção 2 permitir. Caso contrário, registrar a exceção em `art-direction.md` |
| 4 | Carrossel L1 | `slide-01.html`: `<strong>5&nbsp;sinais</strong>` não tem diferença visual perceptível no PNG. `copy.md` pede "5 sinais" como destaque máximo, mas o destaque ficou em "controle" (teal), como manda `art-direction.md` | BAIXA | art-director | Decidir e registrar qual direção prevalece: (a) manter "controle" como único destaque e atualizar a nota de hierarquia na copy, ou (b) diferenciar "5 sinais" por peso ou escala sem usar um segundo teal |
| 5 | Carrossel L1 | O rótulo "5 SINAIS" (y ≈ 150) repete o início do título "5 sinais…" na mesma lâmina | BAIXA | graphic-designer | Opcional: trocar o rótulo por algo neutro (ex.: só a paginação) ou mantê-lo como assinatura de série. Não bloqueia |
| 6 | PDF | `pdffonts` não lista fontes e `pdfimages` mostra 1 imagem por página: o PDF é raster, sem texto selecionável e sem tags | BAIXA | graphic-designer (registro) / Creative Director (decisão de ferramenta) | Não bloqueia (é o padrão de `exportar-design.mjs`). Registrar a limitação. Se o PDF for publicado de verdade, avaliar uma exportação com texto vetorial e preencher o texto alternativo no upload |
| 7 | Ferramenta | `validar-midia.mjs --formato linkedin-documento-retrato` não aceita PNG, então as dimensões dos PNGs do carrossel LinkedIn só são medidas por outro ID (`instagram-feed-retrato`) | BAIXA | Creative Director (manutenção do estúdio) | Opcional: aceitar `png` como página avulsa nesse ID ou criar `linkedin-documento-pagina`. Não afeta a peça |
| 8 | Entrega | Os renders `slide-0N.png` e `carrossel-5-sinais.pdf` não têm sufixo de versão. `entrega/legendas/legenda-linkedin.txt` ainda não existe | BAIXA | Creative Director (etapa 7) | Na cópia para `entrega/finais/` e `entrega/legendas/`, usar nomes versionados (`…-v01`), conforme a regra 7 |

As correções 1 a 8 **não condicionam a aprovação**. São melhorias para uma v02 opcional ou registros de processo.

### Decisão

**APROVADO** com nota 92/100 e nenhuma falha crítica. O pacote v01 (PDF de 6 páginas + legenda de `copy.md`) está liberado para a etapa 7 (entrega para aprovação humana). Nada foi publicado nem agendado.

Pendências externas que **bloqueiam uma publicação real**, sem efeito sobre este teste: quem atende os comentários "controle" e por qual via; URL oficial; regra de uso da tagline; funcionamento de bloqueio/desbloqueio. Todas estão em `estado.md`.
