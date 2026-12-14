# Relatório de QA — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (linha de base da medição de economia de tokens, briefing B1). Nada é publicado.
> Projeto: `2026-002-teste-tokens-b1-post` · Agente: creative-qa · Skill: `controle-de-qualidade` · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-14

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1. Post "Na palma da mão" (1080×1350) | `producao/renderizacoes/post-palma-da-mao-v01.png` | Sim | `node ferramentas/validar-midia.mjs projetos/2026-002-teste-tokens-b1-post/producao/renderizacoes/post-palma-da-mao-v01.png --formato instagram-feed-retrato` → **APROVADO** · 1080×1350 · png · 0,433 MB · AVISO: limite de tamanho não verificado para o formato (`tamanho_max_mb: null`). Exit 0 |
| 1. Fonte editável | `producao/arquivos-fonte/design/post-palma-da-mao/` (`post-palma-da-mao-v01.html`, `estilos.css`, `peca.json`) | Sim | Reexportação de controle: `node ferramentas/exportar-design.mjs …/post-palma-da-mao --saida <scratchpad>` → 1 arquivo 1080×1350; diff de pixels com o v01 (Pillow `ImageChops.difference`) → **bbox None (idêntico)**. Fonte reproduz o PNG |
| 2. Legenda + hashtags + alt text | `criacao/copy.md` (seções "Legenda" e "Texto alternativo") | Sim (alt text **incompleto**, ver #1) | Contagem: legenda = 355 caracteres com quebras e hashtags (< 600 pedidos; < 2.200 do Instagram) |
| Licenças | `producao/recursos/LICENCAS.md` + `producao/recursos/fontes/LICENCA-*.txt` | Sim | Conferência manual (abaixo) |

Data das especificações: `ferramentas/formatos.json` e `documentacao/formatos-redes-sociais.md` verificados em 2026-12-08 (6 dias, < 90 dias).

### Verificações específicas

| Ponto | Resultado | Evidência |
|---|---|---|
| Termos proibidos ("rastreador", "rastreadora", "rastreamento", "rastrear") | **Ausentes** na arte, na legenda, nas hashtags e no alt text | Inspeção do PNG (textos: logo, headline, subtítulo, 3 rótulos, CTA, nota); `grep -niE "rastre"` em `criacao/copy.md` e no HTML/CSS: só ocorrem nas listas de verificação do copywriter, nenhuma no texto a publicar |
| Números, preço, provas, clientes inventados | **Ausentes** | A arte não tem número, horário, endereço nem bateria; a tela não tem texto. A legenda não traz dado nem prova |
| Descrição técnica de funcionamento | **Ausente** | Sem "tempo real", GPS, precisão, hardware, bloqueio, plataformas de app. "Saber onde ele está / Rever por onde passou / Consultar as rotas" é paráfrase de benefício (HIPÓTESE registrada pelo copywriter) |
| Movix Fleet | Não mencionado | — |
| Interface ilustrativa | Nota "INTERFACE ILUSTRATIVA" visível (x 96, y 1233–1249, JetBrains Mono 24 px, 7,35:1) | PNG |
| Marcação `[DADOS DE DEMONSTRAÇÃO]` | Presente em briefing, research, strategy, copy, creative-concept, art-direction, tokens.css, production-plan, LICENCAS.md, HTML (2×), CSS, peca.json | `grep -c`. O PNG não traz a marcação na imagem, e isso é correto: a peça não contém dado de demonstração (só copy da marca), e a marca d'água estragaria a peça. Ver #4 para o relatório de entrega |
| Licenças | **Completas** | Inter / Inter Display: OFL 1.1, texto integral em `fontes/LICENCA-OFL-1.1-Inter.txt`; JetBrains Mono: Apache 2.0, texto integral em `fontes/LICENCA-Apache-2.0.txt`; logo oficial (cópia `cmp` de `marca/`); glifos, aparelho e mapa: produção própria. Lufga e Iconsax registrados como **não usados**. Nenhuma foto, ícone de biblioteca ou CDN no HTML |
| Contraste (medido nos tokens; conferido visualmente no PNG) | Atende AA | Texto `#F4F7FC`/fundo `#061335` = 16,97:1; subtítulo 11,16:1; nota 7,35:1; teal 9,79:1; azul secundário (glifo/“Movix” do logo) 4,88:1 (≥ 3:1 para gráfico e texto grande) |
| Zona segura / cortes | **Atende** | Varredura de pixels claros na coluna de texto: todo texto em x 96–731, y 96–1249 (área útil x 96–984, y 96–1254). Na hipótese de recorte 3:4 da grade (~34 px por lado) nada essencial cai. O aparelho sangra pela base de propósito (conceito) |
| Ligação subtítulo com dois-pontos → rótulos | **Não atende à regra da copy** | Ver #2 |

Linhas de texto medidas no PNG (y de topo–base dos pixels claros): logo 96–139 · headline 228–296 e 323–408 · subtítulo 445–470 · Localização 777–810 · Histórico 873–899 · Rotas 970–995 · CTA 1151–1174 · nota 1233–1249.

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 21 | Objetivo, público, mensagem B1 (localização, histórico e rotas num só app), formato 4:5 e CTA exato estão atendidos; restrições do briefing respeitadas. −4: o entregável 2 está incompleto (alt text com trecho entre colchetes a completar, #1) |
| Identidade da marca | 20 | 18 | Paleta CONFIRMADA usada com papéis claros (teal só em traços), Inter e JetBrains Mono CONFIRMADAS, logo oficial sem alteração na versão para fundo escuro, estética premium/minimalista sem clichês de rastreamento (sem pin, radar, mira). −2: headline em Inter Display, substituta da Lufga (HIPÓTESE registrada; não é falha, mas a fonte de títulos da marca não está aplicada) |
| Qualidade visual | 20 | 17 | Hierarquia nítida (headline > tela > rótulos), muito respiro, alinhamento à margem de 96 px, glifos coerentes com a tela (o conceito se lê). −2: vão de ~307 px entre o subtítulo e o primeiro rótulo quebra a cadeia de leitura que o dois-pontos cria (#2). −1: o glifo de Histórico (5 pontos finos na diagonal) tem peso visual menor que os outros dois glifos a 48 px (#3) |
| Qualidade da comunicação | 15 | 12 | Sem erro de ortografia ou gramática na arte nem na legenda; CTA único; gancho da legenda complementa a arte; sem promessas absolutas; tom conforme `tom-de-voz.md`. −2: o subtítulo termina em dois-pontos e o que ele introduz está 307 px abaixo, o que contraria a regra de uso de `copy.md` (#2). −1: alt text não finalizado (#1) |
| Qualidade técnica | 15 | 15 | Validador APROVADO; PNG abre; fonte HTML/CSS reexporta idêntico ao pixel; fontes locais sem `local()`; licenças com texto integral junto das fontes; `peca.json` com comando de export |
| Adequação à plataforma | 5 | 4 | Specs de 6 dias; 1080×1350; legenda com gancho visível antes do "mais"; 4 hashtags. −1: recorte da grade do perfil (3:4) segue como HIPÓTESE não verificada (sem impacto nesta peça, mas não confirmado) |
| **Total** | **100** | **87** | |

### Falhas críticas

- [x] Nenhuma

Conferidas uma a uma: sem fato não confirmado; sem erro na headline, no CTA ou em "Movix Track"; dimensão correta e arquivo íntegro; nada essencial fora da zona segura; todos os assets com licença registrada; sem cópia de concorrente; sem credencial; os dois entregáveis existem (o alt text está incompleto, não ausente: ver #1); marcação de demonstração presente; nada publicado ou agendado.

### Problemas encontrados

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Alt text | `criacao/copy.md`, seção "Texto alternativo": o texto termina com `[Visual: descrever em 1 frase conforme a arte final; se houver interface de app, indicar que é ilustrativa.]`. Publicado assim, o leitor de tela leria a instrução | ALTA | copywriter | Substituir o alt text inteiro pelo texto final abaixo (versão A, se o subtítulo atual ficar; versão B, se #2 for corrigido pela troca do subtítulo). Conferir de novo os termos proibidos. Obrigatório antes da entrega |
| 2 | Post v01 | PNG: subtítulo `O Movix Track reúne num só app:` termina em y 470; o primeiro rótulo começa em y 777 (vão de **~307 px**; ~290 px entre a base do subtítulo e o topo da linha do glifo). Entre eles há uma faixa vazia na coluna esquerda. `copy.md` → "Regras de uso": "Se o layout do art-director separar subtítulo e rótulos, use a alternativa sem dois-pontos: `Conheça o Movix Track.`" A regra não foi aplicada | MÉDIA | graphic-designer (com aval do art-director, se a opção for mexer no layout) | Em uma v02 (sem sobrescrever a v01): **opção preferida** = trocar o subtítulo pela alternativa já aprovada pelo copywriter, `Conheça o Movix Track.`, mantendo o layout (a ideia "num só app" continua no gancho da legenda). **Opção alternativa** = o art-director sobe a zona Z5 para logo abaixo do subtítulo (≤ 64 px de distância), aceitando perder o alinhamento dos rótulos com o centro do mapa. Se a v02 for feita, o PNG volta ao QA (ciclo 2) e o alt text usa a versão B |
| 3 | Post v01 | PNG, glifo de Histórico (x 96–144, centro y 888): 5 pontos de 5 px numa diagonal; a 48 px ele pesa menos que os glifos de Localização (disco + anel) e Rotas (traço contínuo) | BAIXA | graphic-designer | Opcional, só se houver v02: aumentar levemente o peso (ex.: 6 px ou passo 8) para equilibrar os três glifos. Não bloqueia |
| 4 | Relatório de entrega | `entrega/relatorio-de-entrega.md` ainda é o modelo e não tem a marcação `[DADOS DE DEMONSTRAÇÃO]` (0 ocorrências) | BAIXA | creative-director | Ao preencher o relatório de entrega, incluir a marcação no topo (e no arquivo `entrega/legendas/post-palma-da-mao.md`) |

### Texto final do alt text (para o copywriter integrar, item #1)

Versão A (subtítulo atual, v01):

```
Post do Movix Track em fundo azul-noite. Título: "Seu veículo na palma da mão." Texto: "O Movix Track reúne num só app:", seguido de três itens com ícones próprios: Localização, Histórico e Rotas. À direita, um celular genérico mostra um mapa abstrato, sem nomes, com um ponto marcando onde o veículo está, um trajeto pontilhado já percorrido e uma linha até um destino. Abaixo, à esquerda, "Saiba mais no link da bio" com uma seta e a nota "Interface ilustrativa".
```

(465 caracteres.) Versão B (se #2 for corrigido pela troca do subtítulo): substituir `Texto: "O Movix Track reúne num só app:", seguido de três itens` por `Texto: "Conheça o Movix Track." Abaixo, três itens`.

A descrição se limita ao que se vê; não diz "tempo real", não descreve funcionamento e não usa "rastreador"/"rastreamento"/"rastrear".

### Decisão

**APROVADO**: nota **87/100**, nenhuma falha crítica.

- O PNG `post-palma-da-mao-v01.png` está liberado como está.
- Condição de entrega do pacote: o alt text final (#1) tem de entrar em `criacao/copy.md` antes da cópia para `entrega/legendas/`. É troca de texto já redigido acima e não exige novo ciclo de arte. O Creative Director confere.
- #2 e #3 são melhorias, não bloqueios. Se o Creative Director optar pela v02 (#2), ela passa pelo ciclo 2 de QA antes de substituir a v01 na entrega.
