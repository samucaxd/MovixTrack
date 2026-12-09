# Direção de arte — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Agente: art-director · Skills: `direcao-de-arte`, `impeccable` (`colorize`, `typeset`, `layout`, crítica em modo *Persuade*), `hyperframes` (`references/look.md`, `motion.md`, `types/explainer.md`) · Data: 2026-12-08
> Status da identidade usada: cores-base, famílias Inter e JetBrains Mono e logos da Movix Track **`CONFIRMADO`** (usuário, 2026-12-08). Todo o resto (papéis de cor, derivadas, escalas, grid, componentes, motion) é **`RECOMENDAÇÃO (não aprovada)`**: o brandbook (`marca/brandbook/02`, `04`) ainda está PARCIAL/PENDENTE nesses pontos.
> Conceito: **"O circuito: começa em você, termina em você"** (`criacao/creative-concept.md`). Tokens: `criacao/tokens.css`.
> Prova visual de validação (fora do projeto, descartável): uma lâmina do anel e a folha de glifos renderizadas com `tokens.css` em 1080×1350 e reduzidas para 390 px (tela de celular). As fontes carregaram dos arquivos do projeto ("MX Display/Texto/Mono" com status `loaded`). Dois ajustes saíram dessa prova e já estão nas regras abaixo: traço mais grosso nos glifos e raios que não cruzam rótulos.

## Histórico de versões

| Versão | Data | O que mudou | Origem |
|---|---|---|---|
| v01 | 2026-12-08 | Direção inicial (paleta, tipografia, grid, glifos, componentes, planta do carrossel, motion) | Etapa 3 |
| v02 | 2026-12-08 | Sem mudança neste arquivo (ajustes de v02 ficaram na produção e no storyboard) | QA ciclo 1 |
| v03 | 2026-12-08 | **§14 nova** (rodada v03 do usuário): lâmina 5 redesenhada (fluxo de cima para baixo com bifurcação rotulada, laço "até 2 rodadas", saída de impasse; microtexto vai para o cabeçalho); lâmina 6 com balão largo para pedido de 18–28 palavras e selo dentro do balão; lâmina 8 sem CTA, com anel maior e título em 104 px; glifo novo `corrige` (§5); escala e grade v03 do motion horizontal (resumo; detalhe no adendo v03 de `storyboard-motion-horizontal.md`); grade, zona segura e escala do **motion vertical 9:16** (detalhe em `storyboard-motion-vertical.md`). §7 linhas 5, 6 e 8 apontam para §14. O texto de v01/v02 foi mantido para referência | Pedido do usuário (rodada v03) |
| v04 | 2026-12-09 | **§15 nova:** sistema de componentes compartilhado pelas três peças (Você, bloco de agente em 3 tamanhos, peça em 3 tamanhos, fatia, balão, mini-balão, botão, pílula bloqueada com cadeado, rótulo, linhas, check de aprovação, selo "Revisado", checklist, indicador de 4 etapas), com medidas por formato, raio, borda e cores por estado; inativo por cor sólida ≥ 3:1; glifo com traço renderizado de 4 px; **fundo liso sem brilho radial** (`--cor-brilho` obsoleto). **§16:** carrossel v04 (C1–C7 + detector) em números; comps L3 e L5 em `criacao/comps-carrossel-v04/`. **§17:** resumo do horizontal v04 (detalhe no adendo v04 de `storyboard-motion-horizontal.md`). **§14.5 substituída** pelo vertical v02 (`storyboard-motion-vertical.md` v02, comps em `criacao/comps-vertical-v02/`). Tokens: bloco v04 de `tokens.css`; implementação de referência em `criacao/componentes.css` e `componentes.mjs`. §1–§14 mantidas para referência | Crítica Impeccable 2026-12-09 [CR]; reprovação do vertical pelo usuário |

---

## 1. Paleta

### Papéis

Regra-mãe: **azul = a equipe de IA; teal = você e a sua decisão.** O fundo é sempre azul-noite. O teal da marca só funciona com contraste sobre fundo escuro (≈ 1,9:1 sobre branco), e é ele que dá à pessoa a cor exclusiva dela. Por isso as duas peças são **escuras do começo ao fim**. Não existe versão clara.

| Token | HEX | OKLCH | Papel | Proporção na tela |
|---|---|---|---|---|
| `--cor-fundo` | `#061335` | `oklch(20% 0.070 264.4)` | Chão de tudo. Derivado do azul principal (mesmo matiz, luminosidade menor) | ~80% |
| `--cor-fundo-profundo` | `#030A26` | `oklch(15.9% 0.060 265.6)` | Vinheta radial nas bordas do motion | (atmosfera) |
| `--cor-superficie` = `--marca-azul-principal` | `#0E2D8C` | `oklch(34.9% 0.161 264.7)` | Bloco do Diretor; brilho radial central | ~6% |
| `--cor-superficie-sutil` | `#0B1D4C` | `oklch(25% 0.090 264.7)` | Preenchimento dos blocos de agente | ~5% |
| `--cor-linha` = `--marca-azul-secundario` | `#4A7FF3` | `oklch(62.1% 0.183 263.5)` | Anel, bordas dos agentes, nós das etapas, setas; texto de rótulo de agente **só sobre `--cor-fundo`** | ~4% |
| `--cor-linha-inativa` | `#4C67A3` | `oklch(52% 0.101 264.8)` | Trecho do anel ainda não percorrido; raios do diretor; contorno da pílula "Publicar" apagada; separadores | ~2% |
| `--cor-texto` | `#F4F7FC` | `oklch(97.5% 0.007 260.7)` | Títulos e corpo; glifos dentro dos blocos | — |
| `--cor-texto-2` | `#BFCBE2` | `oklch(84% 0.035 263.6)` | Texto de apoio (derivado do matiz azul, não cinza neutro) | — |
| `--cor-texto-3` | `#95A5C5` | `oklch(72% 0.050 264.2)` | Rótulos mono, marcações ("EXEMPLO ILUSTRATIVO") | — |
| `--cor-voce` = `--marca-teal` | `#2DD4BF` | `oklch(78.5% 0.133 181.9)` | **Reservado:** a figura da pessoa, os trechos do anel que tocam nela, a "sua linha" (lâmina 6), o selo de aprovado | ≤ 3% |
| `--cor-sobre-voce` | `#061335` | — | Glifo ou número sobre preenchimento teal | — |
| `--cor-papel` | `#F4F7FC` | `oklch(97.5% 0.007 260.7)` | O cartão do pedido (a peça que ganha forma). Único objeto claro do sistema | ≤ 3% |
| `--cor-papel-texto` | `#0E2D8C` | — | Texto sobre o cartão | — |
| `--cor-papel-texto-2` | `#3F5482` | `oklch(45% 0.080 264.7)` | Texto secundário e carimbo "PENDENTE" no cartão | — |
| `--cor-papel-linha` | `#D1D8E5` | `oklch(88.1% 0.019 263)` | Linhas de texto simuladas no cartão (decorativas) | — |
| `--cor-voce-sobre-papel` | `#007467` | `oklch(50.1% 0.090 181.5)` | Teal escurecido. **Só** para o selo de aprovado quando ele aparece sobre o cartão claro | — |
| `--cor-brilho` | `rgb(14 45 140 / .55)` | — | Brilho radial atrás do Diretor (raio ~420 px no carrossel, ~600 px no motion) | — |

As derivadas (fundo, superfícies, texto-2/3, papel, teal escurecido) mantêm o matiz das cores da marca e só mudam luminosidade e croma em OKLCH. Não são cores novas de identidade.

Semânticas de erro e alerta (vermelho, amarelo): **não existem neste sistema, de propósito.** A revisão não é mostrada como "erro"; a volta de correção é azul e tracejada.

### Contraste (calculado)

Método: razão WCAG 2.x calculada por script a partir da luminância relativa sRGB dos HEX acima (2026-12-08). Arredondado para baixo em 2 casas. Substitui a estimativa preliminar do brandbook (que estava correta na ordem de grandeza).

| Primeiro plano | Fundo | Razão | Uso permitido |
|---|---|---:|---|
| `--cor-texto` #F4F7FC | `--cor-fundo` #061335 | **16,97:1** | Qualquer texto |
| `--cor-texto` | `--cor-superficie` #0E2D8C | **11,03:1** | Qualquer texto |
| `--cor-texto` | `--cor-superficie-sutil` #0B1D4C | **15,11:1** | Qualquer texto, glifos |
| `--cor-texto-2` #BFCBE2 | `--cor-fundo` | **11,16:1** | Corpo |
| `--cor-texto-2` | `--cor-superficie` | **7,25:1** | Corpo |
| `--cor-texto-3` #95A5C5 | `--cor-fundo` | **7,35:1** | Corpo/rótulo (por tamanho mínimo, só ≥ 26 px) |
| `--cor-texto-3` | `--cor-superficie` | **4,78:1** | Corpo (no limite: evitar) |
| `--cor-linha` #4A7FF3 | `--cor-fundo` | **4,88:1** | Texto de corpo (rótulos de agente), linhas e glifos |
| `--cor-linha` | `--cor-superficie-sutil` | **4,34:1** | Só título grande (≥ 48 px) e elementos gráficos |
| `--cor-linha` | `--cor-superficie` #0E2D8C | **3,17:1** | **Só** elementos gráficos e título grande. Nunca corpo |
| `--cor-linha-inativa` #4C67A3 | `--cor-fundo` | **3,28:1** | Elementos gráficos (≥ 3:1). Nunca texto |
| `--cor-voce` #2DD4BF | `--cor-fundo` | **9,79:1** | Qualquer texto e gráfico |
| `--cor-voce` | `--cor-superficie` | **6,36:1** | Qualquer texto e gráfico |
| `--cor-sobre-voce` #061335 | `--cor-voce` | **9,79:1** | Número ou glifo dentro de nó/selo teal |
| `--cor-papel-texto` #0E2D8C | `--cor-papel` #F4F7FC | **11,03:1** | Qualquer texto no cartão |
| `--cor-papel-texto-2` #3F5482 | `--cor-papel` | **6,98:1** | Corpo no cartão |
| `--cor-voce-sobre-papel` #007467 | `--cor-papel` | **5,29:1** | Selo/check no cartão |
| `--cor-linha` | `--cor-papel` | **3,48:1** | Só gráfico no cartão |
| Teal #2DD4BF | Branco/papel | **1,86:1 / 1,73:1** | **Proibido** (texto e gráfico) |
| Branco | Azul secundário #4A7FF3 | **3,74:1** | Só título grande. Evitar: o sistema não tem fundos azul-secundário |
| Azul secundário (palavra "Movix" do logo) | `--cor-fundo` | **4,88:1** | Logo `logo-preto.png` legível sobre o azul-noite (o alerta do `LEIAME.md` era para o azul principal, 3,17:1) |
| `--cor-superficie` | `--cor-fundo` | 1,54:1 | Diferença de superfície; o bloco é identificado pela borda `--cor-linha` (4,88:1) |
| Teal × azul secundário | — | 2,01:1 | Os dois nunca se distinguem só pela cor: pessoa e agente diferem também por **forma** e **rótulo** (daltonismo) |

---

## 2. Tipografia

| Papel | Família (nome no CSS) | Arquivo(s) | Licença | Status |
|---|---|---|---|---|
| Títulos (identidade) | **Inter Display** (`"MX Display"`), substituta da Lufga | `InterDisplay-Medium/SemiBold/Bold.otf` | SIL OFL 1.1 | Lufga: **PENDENTE** (sem arquivo nem licença). Substituição: decisão do Creative Director registrada no estado |
| Texto e rótulos | **Inter** (`"MX Texto"`) | `Inter-Regular/Medium/SemiBold.otf` | SIL OFL 1.1 | CONFIRMADO (usuário) |
| Técnico: números de etapa, categorias, marcações | **JetBrains Mono** (`"MX Mono"`) | `JetBrainsMono-Regular/Medium.ttf` | Apache 2.0 (conforme o pacote de origem; ver LICENCAS.md) | CONFIRMADO (usuário) |

Arquivos em `producao/recursos/fontes/` do projeto, com os textos integrais das licenças. `@font-face` sem `local()` e com nomes de família próprios ("MX …"), para o render nunca usar a cópia instalada na máquina.

Regras:

- Inter Display só a partir de **40 px**; abaixo disso, Inter (tamanho óptico de texto).
- JetBrains Mono **só** para: número da etapa (`ETAPA 1`), categoria da figura (`PESSOA`, `AGENTE DE IA`), marcações de processo (`EXEMPLO ILUSTRATIVO`, `PENDENTE`). Sempre em caixa alta, `letter-spacing: 0.04em`, peso 500. Nunca em títulos ou frases.
- Sem *kicker* (rótulo pequeno acima do título). O título fala sozinho.
- Títulos com `text-wrap: balance`; corpo com `text-wrap: pretty`. Quebra manual só entre frases.
- Texto claro sobre fundo escuro: entrelinha já compensada (+0,04 sobre o padrão), sem negrito artificial.
- Destaque de palavra: no máximo **uma** palavra por título em `--cor-voce`, e só se ela se referir à pessoa ou à decisão ("você", "aprova"). Nunca gradiente no texto.
- Números de processo (ex.: "duas voltas"), se o copywriter usar, vão por extenso no corpo. Mono só nos rótulos de sistema.

### Escala: carrossel (canvas 1080×1350)

Referência de leitura: no celular a lâmina aparece com ~390 px de largura (fator ≈ 0,36). Os mínimos abaixo garantem ≥ 9,4 px na tela do telefone para marcações e ≥ 10,8 px para tudo que é essencial.

| Token | Uso | Família / peso | Tamanho | Entrelinha | Tracking | Limite de texto |
|---|---|---|---:|---:|---:|---|
| `--escala-c-capa` | Título da capa | Display 600 | 104 px | 1,02 | -0,03em | ≤ 3 linhas, ≤ 9 palavras |
| `--escala-c-titulo` | Título das lâminas | Display 600 | 72 px | 1,08 | -0,025em | ≤ 2 linhas (≈ 22 caracteres/linha) |
| `--escala-c-subtitulo` | Nome de camada, verbo dos passos (lâmina 6), frase de fechamento | Display 500 | 44 px | 1,18 | -0,015em | ≤ 2 linhas |
| `--escala-c-corpo` | Texto de apoio, CTA | Texto 400 | 36 px | 1,42 | 0 | ≤ 3 linhas, medida ≤ 760 px (~40 caracteres) |
| `--escala-c-rotulo` | Nome de agente, nome de etapa, "Você" | Texto 600 | 30 px | 1,25 | 0 | ≤ 2 linhas |
| `--escala-c-mono` | `ETAPA 1`, `AGENTE DE IA`, `PESSOA`, `EXEMPLO ILUSTRATIVO` | Mono 500, caixa alta | 26 px (28 px para `EXEMPLO ILUSTRATIVO`) | 1,2 | 0,04em | 1 linha |

Nada essencial abaixo de 30 px. 26 px é o mínimo absoluto e só vale para marcações em mono.

### Escala: motion (1920×1080)

Referência de leitura: no feed do LinkedIn no celular o vídeo 16:9 aparece com ~390 px de largura (fator ≈ 0,2); em apresentação, numa tela grande vista de longe. Por isso o mínimo é alto.

| Token | Uso | Família / peso | Tamanho | Entrelinha | Tracking |
|---|---|---|---:|---:|---:|
| `--escala-m-destaque` | 1 a 3 palavras de impacto (ex.: a pergunta de abertura, a resposta final) | Display 600 | 120 px | 1,0 | -0,03em |
| `--escala-m-titulo` | Frase principal da cena | Display 600 | 88 px | 1,06 | -0,025em |
| `--escala-m-frase` | Frase de apoio (quando houver duas linhas de ideia) | Display 500 | 72 px | 1,12 | -0,02em |
| `--escala-m-rotulo` | Nome de etapa, de camada, "Você", "Diretor Criativo" | Texto 600 | 48 px | 1,2 | 0 |
| `--escala-m-mono` | `ETAPA 1`, `AGENTE DE IA` | Mono 500, caixa alta | 40 px | 1,2 | 0,04em |

- Até **10 palavras** por tela de leitura, em no máximo 2 linhas. Uma frase por vez.
- Nada abaixo de 40 px. Rótulos essenciais ≥ 48 px.

---

## 3. Grid e zonas seguras

| Formato | Canvas | Margens | Zona segura | Colunas | Observações |
|---|---|---|---|---|---|
| Carrossel PDF LinkedIn 4:5 (`linkedin-documento-retrato`) | 1080×1350 | Laterais 96 px · topo 112 px · base 96 px | x 96–984, y 112–1254 | 6 colunas de 128 px, gutter 24 px (área útil 888 px) | Base de 8 px. Zona de título: y 112–~420. Zona do diagrama: y ~440–1180. Rodapé: ícone em x 96, base em y 1254. O leitor de documentos do LinkedIn põe controles sobre a página: nada essencial fora da zona segura |
| Motion 16:9 (`video-horizontal-1080p`) | 1920×1080 | Ação segura 96 px em todos os lados · título seguro x 160–1760, y 108–972 | Todo texto dentro da área de título | 12 colunas de ~104 px, gutter 32 px (em 1600 px) | Anel à esquerda e centro (centro em x 760, y 560, raio 330). Frases no terço direito (x 1180–1760) quando o anel inteiro está em tela; quando a câmera aproxima um nó, a frase vai para o lado oposto ao nó. Texto nunca sobre a linha do anel |

### Geometria do anel (comum às duas peças)

- Cinco posições no anel, a cada **72°**, em sentido horário, com **0° no topo**: 0° = **Você**; 72° = Etapa 1 · Entender o pedido; 144° = Etapa 2 · Pesquisar e planejar; 216° = Etapa 3 · Criar e produzir; 288° = Etapa 4 · Revisar e entregar. Os nomes das etapas são os da estratégia; a redação final é do copywriter.
- Carrossel: centro (540, 840), raio 230, traço 4 px. Motion: centro (760, 560), raio 330, traço 5 px.
- O anel é interrompido 4° antes e depois de cada nó (respiro em volta dos nós).
- Trechos 0°→72° e 288°→360° (os dois que tocam a pessoa) em `--cor-voce`. Os demais em `--cor-linha` (percorridos) ou `--cor-linha-inativa` (ainda não percorridos, só no motion e na capa).
- Direção indicada por **uma** seta discreta (chevron de 12 px, mesma cor do trecho) no meio de cada trecho. Sem setas nos nós.
- Rótulos de etapa **fora** do anel: nós à direita (72°, 144°) com rótulo alinhado à esquerda, começando 36–40 px depois do nó; nós à esquerda (216°, 288°) com rótulo alinhado à direita. Mono `ETAPA n` em cima, nome da etapa embaixo (30 px, até 2 linhas).

---

## 4. Logo

Arquivos oficiais **somente** de `marca/logotipos/movix-track/` (CONFIRMADO, usuário). O nome do arquivo indica a cor do **fundo**. Como todo o sistema é escuro, usamos só:

| Arquivo | Uso | Tamanho | Mínimo | Respiro |
|---|---|---|---|---|
| `logo-preto.png` (horizontal, 10285×1776, proporção 5,791:1) | Capa e lâmina final do carrossel; assinatura do motion | Carrossel: 320 px de largura (≈ 55 px de altura). Motion: 640 px (≈ 110 px de altura) | Carrossel 240 px · motion 360 px de largura | **0,5 × a altura do logo** livre em todos os lados (carrossel: 28 px; motion: 55 px). Nenhuma linha, texto ou brilho dentro dessa área |
| `icon-preto.png` (ícone, 1776×1776) | Rodapé das lâminas internas do carrossel | 44 px | 40 px | 0,25 × o lado (11 px) |

`logo-branco.png` e `icon-branco.png` **não** são usados (não há fundo claro). O cartão de papel nunca leva logo.

Posição:

- Carrossel, capa e fechamento: logo horizontal em x 96, base em y 1254 (canto inferior esquerdo).
- Carrossel, lâminas internas: ícone 44 px em x 96, y 1210.
- Motion: só na assinatura final, centralizado (x 640–1280), sobre `--cor-fundo` limpo. Sem marca d'água durante o filme.

Proibido: recolorir, contornar, aplicar sombra ou brilho, girar, distorcer, recortar, colocar sobre o anel, sobre o brilho radial intenso, sobre teal ou sobre o papel, animar partes do logo (desenhar o X, separar letras, transformar o anel no logo) ou recompor "Movix" em Inter como logo. Na entrada do motion só se animam opacidade, desfoque (8 → 0 px) e escala uniforme 1,03 → 1.

Observação: as peças falam do estúdio, mas o único logo disponível é o da submarca **Movix Track** (o logo "Movix" sozinho está PENDENTE). Usar o Movix Track é decisão do Creative Director (estado, 2026-12-08). Ver "Dúvidas".

---

## 5. Imagem e ícones

### Estilo de imagem

**Só diagrama vetorial e glifos desenhados para o projeto.** Sem fotografia, sem imagem gerada por IA, sem banco de imagens, sem 3D, sem captura de tela de software.

Por quê: (1) o assunto é um processo, e o desenho é a explicação; (2) foto de pessoa real sugeriria um caso real e foto de "IA" puxa clichês (robôs, cérebros, mãos); (3) tudo vetorial é licença própria, nítido no PDF e leve no vídeo; (4) captura de tela de software faria o leigo achar que precisa aprender uma ferramenta.

### Ícones: Iconsax PENDENTE → glifos próprios

Verificação feita em 2026-12-08:

- npm: o pacote oficial `iconsax` 0.1.1 (autor "Iconsax", homepage iconsax.io) declara `"license": "MIT"` no `package.json`, mas **não traz arquivo de licença** e descreve ícones "free" e "Pro" (estes por chave de API). Pacotes de terceiros (`iconsax-react`, `iconsax-reactjs`, `iconsax-react-native`, de `rendinjast/iconsax-react`) também declaram MIT, mas a licença cobre o código, não o desenho dos ícones.
- Site oficial: `iconsax.io` e `docs.iconsax.io` **não estão acessíveis** a partir desta sessão (domínio fora da rede permitida). Os trechos que a busca mostrou descrevem uma licença gratuita **própria** (não MIT) que permite uso pessoal e comercial sem atribuição, mas **proíbe redistribuir ícones soltos**. Um FAQ menciona CC BY 4.0. Fontes: [Usage Rules](https://docs.iconsax.io/license-and-terms/license), [Usage Manifesto](https://docs.iconsax.io/license-and-terms/usage-manifesto), [Key Answers](https://docs.iconsax.io/faqs/key).
- Conclusão: as fontes se contradizem e o texto oficial não pôde ser lido. Versionar SVGs soltos no repositório pode contar como redistribuição. **Iconsax fica PENDENTE e não foi instalado no projeto.** As peças usam **glifos geométricos próprios** (abaixo), desenhados no mesmo espírito (linear, traço uniforme, cantos arredondados), para a troca futura ser simples.
- Para destravar: o usuário confirma a licença em iconsax.io (ou libera o domínio na sessão) e se é aceitável versionar os SVGs usados no repositório. Mapa de troca já pronto (nomes conferidos no manifesto do pacote `iconsax` 0.1.1, estilo `linear`): pessoa → `profile` · diretor → `hierarchy` · pesquisador → `search-normal` · estrategista → `task-square` · redator → `edit-2` · diretor de arte → `colorfilter` · designer → `gallery` · motion → `video-play` · artista 3D → `3dcube` · revisor → `clipboard-tick` · aprovado → `tick-circle` · volta → `repeat` · publicar → `send-2` · pedido → `message-text`.

### Glifos próprios: especificação

Grade **48×48**, `fill="none"`, `stroke="currentColor"`, **`stroke-width="3.5"`**, `stroke-linecap="round"`, `stroke-linejoin="round"`. Exibidos a **56 px** no carrossel (traço real ≈ 4 px, ≈ 1,5 px no celular) e a **76 px** no motion. A prova mostrou que traço 3 a 44 px fica com ~1 px no celular, fino demais. Cor: `--cor-texto` dentro dos blocos; `--cor-voce` na pessoa. Licença: produção própria do estúdio (registrada em LICENCAS.md). O `graphic-designer` cria os SVGs finais em `producao/recursos/glifos/` a partir destes desenhos, que já foram validados na prova; o `motion-director` reutiliza os mesmos arquivos.

| Glifo | Leitura para o leigo | Desenho (SVG na grade 48) |
|---|---|---|
| `voce` | uma pessoa | `<circle cx="24" cy="14" r="7" fill="currentColor" stroke="none"/><path d="M10 41a14 14 0 0 1 28 0z" fill="currentColor" stroke="none"/>` (preenchido) |
| `diretor` | alguém que distribui o trabalho (organograma) | `<circle cx="24" cy="10" r="4.5" fill="currentColor" stroke="none"/><path d="M24 15v8M24 23l-13 10M24 23v10M24 23l13 10"/><circle cx="10" cy="37" r="3.5"/><circle cx="24" cy="37" r="3.5"/><circle cx="38" cy="37" r="3.5"/>` |
| `pesquisador` | lupa | `<circle cx="21" cy="21" r="11"/><path d="M29.5 29.5 39 39"/>` |
| `estrategista` | plano em lista | `<path d="M19 14h19M19 24h19M19 34h11"/>` + 3 pontos `<circle cx="11" cy="14|24|34" r="2.5" fill="currentColor" stroke="none"/>` |
| `redator` | caneta escrevendo | `<path d="M13 35 31 17a2.8 2.8 0 0 1 4 4L17 39l-6 2z"/><path d="M27 41h11"/>` |
| `diretor-arte` | forma e composição | `<circle cx="18" cy="19" r="10"/><rect x="22" y="22" width="17" height="17" rx="2"/>` |
| `designer` | uma imagem/peça | `<rect x="11" y="7" width="26" height="34" rx="3"/><path d="m15 34 7-8 5 5 3-3 4 6"/><circle cx="29" cy="16" r="2.5"/>` |
| `motion` | um vídeo | `<rect x="6" y="12" width="36" height="24" rx="3"/><path d="m21 19 8 5-8 5z"/>` |
| `artista-3d` | um cubo | `<path d="M24 7 38 15v18L24 41 10 33V15z"/><path d="m10 15 14 8 14-8M24 23v18"/>` |
| `revisor` | conferir (cantoneiras + check) | `<path d="M8 16v-6a2 2 0 0 1 2-2h6M32 8h6a2 2 0 0 1 2 2v6M40 32v6a2 2 0 0 1-2 2h-6M16 40h-6a2 2 0 0 1-2-2v-6"/><path d="m16 24 6 6 11-12"/>` |
| `volta` | refazer | `<path d="M36 30a13 13 0 1 1-1.5-13"/><path d="M36 9v8h-8"/>` |
| `aprovado` | aprovado | `<circle cx="24" cy="24" r="20" fill="currentColor" stroke="none"/><path d="m15 24 6 6 12-12" stroke="var(--cor-sobre-voce)" stroke-width="4"/>` |
| `chevron` | "siga" (seta do anel, "deslize") | `<path d="m18 12 12 12-12 12"/>` |
| `corrige` **(novo, v03)** | "quem fez corrige" (folha + caneta). Substitui o glifo `designer` (imagem) no papel de "quem fez" na lâmina 5, que era lido como "imagem" | `<rect x="8" y="6" width="24" height="32" rx="3"/><path d="M14 15h12M14 22h7"/><path d="M27 41 39 29a2.8 2.8 0 0 1 4 4L31 45l-6 1z"/>` — a folha é interrompida sob a caneta (máscara de 3 px em volta do corpo da caneta), para os traços não se embolarem a 56 px. Mesma grade, traço 3,5, cantos redondos. Arquivo a criar pelo `graphic-designer`: `producao/recursos/glifos/corrige.svg` (+ cópia em `assets/glifos/` dos motions) |

Proibido: emoji ou caractere Unicode no lugar de glifo (→, ✓, ★); glifo dentro de círculo como padrão; misturar espessuras de traço.

---

## 6. Componentes (como representar cada ideia para leigos)

A gramática é de **forma + cor + rótulo**, e os três sempre concordam:

| Quem / o quê | Forma | Cor | Rótulo obrigatório |
|---|---|---|---|
| **Você** (a única pessoa) | Silhueta preenchida (glifo `voce`), **solta**, nunca dentro de bloco | `--cor-voce` | Nome 30 px "Você" em teal + mono `PESSOA` na primeira aparição |
| **Um agente** (especialista de IA) | **Bloco quadrado arredondado** com glifo de função | Fundo `--cor-superficie-sutil`, borda 2 px `--cor-linha`, glifo `--cor-texto` | Nome do papel (30 px) abaixo; mono `AGENTE DE IA` na primeira aparição de um agente |
| **O Diretor Criativo** (também agente de IA) | O **mesmo bloco** dos agentes, maior, com glifo `diretor` | Fundo `--cor-superficie` (azul principal), borda 2 px `--cor-linha`, anel externo de 2 px em `--cor-linha-inativa` a 10 px de distância (o "coordenador"); brilho radial `--cor-brilho` atrás | "Diretor Criativo" (30 px) + mono `AGENTE DE IA` em `--cor-texto-agente` **sempre** que aparecer com rótulo |

O leigo lê sem legenda: **silhueta teal = pessoa; bloco azul = agente de IA; o bloco maior no centro também é bloco, então também é agente.** A regra de não antropomorfizar fica protegida: agentes não têm rosto, corpo nem expressão.

Medidas:

| Componente | Carrossel | Motion |
|---|---|---|
| Bloco de agente | 96×96 px, raio 24, glifo 56 px | 132×132 px, raio 32, glifo 76 px |
| Bloco do Diretor | 120×120 px, raio 32, glifo 72 px | 168×168 px, raio 44, glifo 96 px |
| Figura "Você" | 88 px de altura (68 px no topo do anel pequeno) | 160 px (abertura), 120 px (no anel) |
| Nó de etapa | Círculo de 44 px, contorno 3 px `--cor-linha`, número mono 26 px. Etapa ativa/atual: preenchido `--cor-linha`, número em `--cor-fundo` (4,88:1) | 64 px, número mono 40 px |
| Cartão do pedido | 200×150 px (balão) → 160×200 px (peça 4:5), raio 20 | 280×210 → 220×275, raio 24 |

Outros componentes:

- **O pedido** (cartão de papel): começa como **balão de fala** (`--cor-papel`, raio 20, cauda curta apontando para a pessoa) com 2 linhas simuladas (`--cor-papel-linha`). Se tiver o texto do exemplo, ele vai em `--cor-papel-texto` (Inter 500, 26–28 px no carrossel, 36 px no motion) **acompanhado da marcação mono `EXEMPLO ILUSTRATIVO`** (28 px no carrossel, 40 px no motion, `--cor-texto-3`), colada ao balão. A cada etapa o cartão **ganha forma**: Etapa 1 → balão vira cartão com uma linha de título; Etapa 2 → ganha 3 linhas de "plano"; Etapa 3 → ganha bloco de imagem e barra de título (vira uma peça 4:5); Etapa 4 → recebe o selo de aprovado da revisão (check `--cor-voce-sobre-papel`). Ao chegar na pessoa: o selo teal `aprovado` aparece **na pessoa**, não no cartão.
- **Uma etapa:** nó numerado sobre o anel + rótulo fora do anel (`ETAPA n` + nome). Nunca cartão nem coluna.
- **Uma camada da equipe** (Estratégia, Criação, Produção, Qualidade): grupo de blocos com o nome da camada (44 px Display 500 no carrossel, 48 px no motion). Sem caixa em volta: o agrupamento é feito por **proximidade**, com uma linha fina vertical `--cor-linha-inativa` separando as camadas na lâmina da equipe.
- **"Nem todo pedido usa todos":** o bloco do Artista 3D usa **borda tracejada** (`stroke-dasharray: 6 6`) e o rótulo secundário "quando precisa". É o único tracejado de bloco. A copy diz que o diretor escolhe quem participa.
- **Trabalho em paralelo** (texto e visual ao mesmo tempo): na Etapa 3 o trecho do anel se divide em **duas linhas paralelas** (afastadas 14 px) que se juntam de novo, cada uma passando por um bloco (Redator, Diretor de arte).
- **Raios do diretor:** linhas tracejadas (`2 10`, 2 px, `--cor-linha-inativa`) do bloco do diretor até cada nó. Começam 16 px fora do conjunto bloco + rótulo e terminam 30 px antes do nó. **Nunca atravessam rótulos** (a prova mostrou o problema). No motion, um raio só aparece quando o diretor "chama" aquela etapa.
- **A revisão:** o bloco `revisor` sobre o nó 4; o cartão passa **por dentro** das cantoneiras. A volta de correção é uma alça tracejada (`--cor-linha`, `stroke-dasharray: 8 8`) com o glifo `volta`, saindo do revisor, indo até um bloco de agente genérico ("quem fez") e voltando. Se o copywriter usar "até duas voltas", duas marcas pequenas na alça. O **impasse** é uma linha tracejada **teal** do revisor até a pessoa ("se empacar, você decide"), porque é o momento em que a decisão é sua.
- **A aprovação:** selo `aprovado` (teal, 40 px no carrossel, 64 px no motion) encostado no ombro direito da figura "Você". É o único check teal do sistema.
- **Publicar (fica apagado de propósito):** pílula de 2 px de contorno `--cor-linha-inativa`, texto "Publicar" em `--cor-texto-3` (Inter 600 30 px / 48 px), sem preenchimento, ao lado da pessoa. Rótulo junto: "só se você pedir" (copy). Nunca aparece "pressionada", preenchida ou com cursor clicando.
- **Marcação de exemplo:** `EXEMPLO ILUSTRATIVO` em mono sempre que um texto de pedido aparecer. Não é opcional (regra do briefing).
- **Brilho:** **um** gradiente radial (`--cor-brilho` → transparente) centrado no diretor. Nenhuma outra luz.

---

## 7. Carrossel: planta por lâmina

Ordem e funções da estratégia (8 lâminas; para 6, juntar 4+5 e 6+7). Os textos são do copywriter; aqui ficam lugar, tamanho e capacidade.

| # | Função | Composição | Texto (capacidade) | Logo |
|---|---|---|---|---|
| 1 | Capa / gancho | Título no alto (x 96, y 112). Embaixo, o **anel completo e vazio** (centro 540, 900; raio 230): nós sem número, trechos em `--cor-linha-inativa`, exceto os dois trechos teal que tocam a pessoa no topo; bloco do diretor no centro **sem rótulo**; balão do pedido (só linhas simuladas, sem marcação) saindo da pessoa para a direita. Indicação "deslize" (mono 26 px + `chevron`) alinhada à direita na base | Título 104 px, ≤ 9 palavras; apoio opcional 36 px, ≤ 2 linhas | Horizontal, 320 px, canto inferior esquerdo |
| 2 | A ideia: você fala com um diretor, que também é agente | Linha horizontal em y ~800: **Você** (88 px, teal, x ~200) → trecho teal com o balão → **Diretor** (bloco 120, x ~600) → atrás dele, à direita, um leque de 8 blocos pequenos (64 px, borda `--cor-linha-inativa`, glifos `--cor-texto-3`) ligados por raios. Rótulos nas partes: "Você" + `PESSOA`; "Diretor Criativo" + `AGENTE DE IA`; "Especialistas" + `AGENTES DE IA` | Título 72 px ≤ 2 linhas; corpo 36 px ≤ 3 linhas definindo "agente" uma vez | Ícone 44 px |
| 3 | A equipe | Diretor no alto (bloco 120 à esquerda + rótulo à direita, y 312–432). Uma chave horizontal `--cor-linha` liga o diretor a **4 colunas** (210 px cada, gutter 16), na ordem Estratégia · Criação · Produção · Qualidade (a mesma ordem do processo). Em cada coluna: nome da camada (44 px) e os blocos empilhados (96 px) com o nome embaixo (30 px, ≤ 2 linhas). Produção: Designer, Motion, Artista 3D (tracejado, "quando precisa"). Separadores verticais finos entre colunas | Título ≤ 2 linhas; nota final 36 px, 1 linha ("o diretor escolhe quem entra em cada pedido", copy) | Ícone |
| 4 | O caminho | **Anel completo** (centro 540, 840; raio 230) com as 4 etapas numeradas e rotuladas, diretor no centro com rótulo, raios tracejados, trechos teal na pessoa. Junto à figura: "pede" à direita e "aprova" à esquerda (30 px teal) | Título ≤ 2 linhas; apoio ≤ 2 linhas | Ícone |
| 5 | A revisão (**v03: substituída, ver §14.1**) | Aproximação da Etapa 4: um arco grande do anel (raio ~900, centro fora da lâmina) atravessa a lâmina de baixo-direita para cima-esquerda. O revisor (96 px) está sobre o arco; o cartão entra pelas cantoneiras; a alça tracejada `volta` desce até "quem fez" e retorna; depois do revisor o arco fica **teal** e sobe até a figura "Você" (canto superior esquerdo). Linha tracejada teal do revisor até a pessoa = impasse | Título ≤ 2 linhas; até 3 rótulos curtos nas partes (30 px) | Ícone |
| 6 | Sua parte (passo a passo) (**v03: balão e ritmo, ver §14.2**) | **A sua linha:** linha vertical teal em x 150, de y ~420 a ~1150, com a figura "Você" no topo e 5 nós teal (44 px, número mono em `--cor-sobre-voce`). Cada passo: verbo 44 px (Display 500) + 1 linha 30–36 px (`--cor-texto-2`). O 5º nó ("Publicar") é **só contorno tracejado** teal e leva a pílula "Publicar" apagada | 5 passos × (verbo ≤ 3 palavras + linha ≤ 8 palavras) | Ícone |
| 7 | Regras da casa (máx. 2) | Duas faixas horizontais. Objeto à esquerda (colunas 1–2), frase à direita (colunas 3–6). Regra 1: pessoa + pílula "Publicar" apagada. Regra 2: cartão de papel com carimbo mono `PENDENTE` (contorno `--cor-papel-texto-2`) | Título ≤ 2 linhas; cada regra ≤ 2 linhas 36 px | Ícone |
| 8 | Fechamento (**v03: sem CTA, ver §14.3**) | Anel completo menor (raio 170, centro 540, 560), cartão **de volta** à pessoa, selo `aprovado` na figura, pílula "Publicar" apagada. Abaixo, frase de fechamento (Display 600, 72 px) e CTA (36 px) | Fechamento ≤ 2 linhas; CTA ≤ 2 linhas | Horizontal, 320 px, canto inferior esquerdo |

Fundo de todas as lâminas: `--cor-fundo` + brilho radial atrás do diretor quando ele aparece. Sem numeração de página desenhada: o leitor do LinkedIn já mostra a posição.

---

## 8. Motion

### Linguagem

- **Personalidade:** sereno, preciso, contínuo. Um mundo só (o anel sobre azul-noite) e uma câmera que viaja nele. Não há "slides".
- **Chegadas lentas, saídas limpas.** Entradas em 0,6–0,8 s com cauda longa; saídas 40–50% mais curtas, num movimento só.
- **Sobreposição:** o próximo elemento começa quando o anterior está 30–50% feito. Escalonamento: palavras a 67 ms, blocos de agente a 60–80 ms.
- **Nada em loop:** nada flutua, pulsa, "respira" ou gira sozinho. Título pousado fica **imóvel** até sair. Sem *bounce* em interface (a única mola é a escala do selo de aprovado).
- **A linha se desenha na velocidade de quem lê:** ~1,4 s por trecho de 72°.

### Curvas (tokens e equivalente GSAP)

| Token | CSS | GSAP | Uso |
|---|---|---|---|
| `--easing-chegada` | `cubic-bezier(0.16, 1, 0.3, 1)` | `expo.out` | Entradas de blocos, figura, cartão, rótulos |
| `--easing-movimento` | `cubic-bezier(0.45, 0, 0.55, 1)` | `power2.inOut` | Câmera, viagem do cartão no anel, brilho |
| `--easing-saida` | `cubic-bezier(0.32, 0, 0.67, 0)` | `power3.in` | Saídas, zoom que atravessa |
| `--easing-traco` | `cubic-bezier(0.37, 0, 0.63, 1)` | `sine.inOut` | Desenho do anel e dos raios (`stroke-dashoffset`) |
| `--easing-selo` | `cubic-bezier(0.34, 1.3, 0.64, 1)` | `back.out(1.2)` | **Só** a escala do selo de aprovado. Opacidade e cor nunca "quicam" |

### Durações

Chegada 700 ms · saída 350 ms · palavra 130 ms (desfoque 6 px → 0, opacidade 0 → 1, sem deslocamento) · trecho de anel 1,4 s · viagem do cartão por trecho ~2 s · trecho mudando para teal 0,4 s · leitura: **0,5 s + 0,3 s por palavra** (última frase do filme ≥ 2 s).

### Texto em movimento

- Frase principal: entra **palavra a palavra** com desfoque (sem subir, sem deslizar). Variação permitida em no máximo duas cenas: a linha inteira com desfoque de 8 → 0 px em 0,2 s, ou palavra a palavra de `--cor-texto-3` para `--cor-texto`.
- Rótulos entram **junto com o objeto** que nomeiam (mesmo instante, `expo.out`).
- Saída: desfoque + opacidade em 0,15–0,25 s, palavra a palavra ou junto com o movimento da cena.
- Sem máquina de escrever, sem texto girando, sem texto seguindo a curva do anel.

### Transições com causa (5 tipos, nenhuma sem motivo visível)

1. **Levar junto:** o balão sai da pessoa e viaja até o diretor (`power2.inOut`, com desfoque de até 6 px no ponto mais rápido).
2. **O objeto vira o mundo:** o anel nasce do diretor (raios se estendem e o anel se desenha a partir do topo).
3. **Câmera pelo anel:** um contêiner com `scale` ~1,6 acompanha o cartão de nó em nó (`power2.inOut`, 1,0–1,4 s por movimento). Ao chegar, a etapa "se abre": os blocos da camada entram em volta do nó.
4. **Troca com desfoque no mesmo palco:** as frases trocam por desfoque, sem corte de fundo.
5. **Inundação de cor:** no retorno, o último trecho do anel passa de azul para teal (0,4 s) enquanto o cartão chega à pessoa.

Sem corte seco entre momentos. Sem *whip*, *glitch*, zoom estroboscópico ou partículas.

### Leitura visual dos momentos (tempos da estratégia; o storyboard e o tempo exato são do `motion-director`)

| ~Tempo | Momento | O que se vê |
|---|---|---|
| 0–5 s | Abertura | Fundo azul-noite. A figura "Você" (160 px, teal) aparece à esquerda; a pergunta de abertura entra palavra a palavra no terço direito (120 ou 88 px) |
| 5–12 s | O pedido chega ao diretor | O balão sai da pessoa e viaja até o centro; o brilho acende e o bloco do Diretor entra com "Diretor Criativo" + `AGENTE DE IA`. Duas ou três pílulas pequenas de papel vão do diretor para a pessoa e voltam (as perguntas e as respostas) |
| 12–26 s | A equipe entra | Raios e anel se desenham. A câmera leva o cartão pelas etapas 1 → 2 → 3; em cada nó os blocos da camada entram (só o nome da camada, sem nomes individuais); na etapa 3 a linha se divide em duas (texto e visual em paralelo). O cartão ganha forma a cada nó |
| 26–34 s | A revisão | Cantoneiras do revisor se fecham sobre o cartão; uma alça de volta curta; o check aparece no cartão |
| 34–42 s | A decisão é sua | O cartão percorre o trecho final, que vira teal, e chega à pessoa; o selo de aprovado aparece na figura; a pílula "Publicar" aparece apagada ao lado. A câmera recua e mostra o anel inteiro uma vez |
| 42–45 s (+ ≥ 2 s de pausa) | Assinatura | O anel sai com desfoque; o logo `logo-preto.png` (640 px) entra no centro e fica ≥ 2 s. Versão LinkedIn: uma linha de 48 px abaixo do logo indicando o carrossel (copy) |

### Notas técnicas de vídeo

- Fundo: `--cor-fundo` sólido + brilho radial + vinheta radial em `--cor-fundo-profundo`. **Nunca** gradiente linear de tela inteira (faz faixas no H.264). Se aparecer faixa no brilho, aplicar ruído de 2% para disfarçar.
- Opacidade de atmosfera ≥ 15% (abaixo disso some na compressão).
- O anel e os glifos são SVG; a viagem do cartão usa o caminho do anel (`MotionPathPlugin` do GSAP ou cálculo do ângulo). Licença do GSAP: o `motion-director` verifica e registra em LICENCAS.md, como dependência dentro do projeto.
- Sem áudio. Legenda `.srt` só se a estratégia pedir: o texto na tela já é a narração.

---

## 9. 3D

**Não se aplica a esta campanha.** O Artista 3D aparece só como papel na equipe (glifo de cubo, tracejado). Nada nas peças pede volume, material ou luz física, e Blender aumentaria custo e risco sem ganho de clareza. A seção 3D do brandbook (`04-motion-e-3d.md`) continua PENDENTE. Proposta para quando houver 3D na marca (RECOMENDAÇÃO): materiais foscos e acetinados nas cores da paleta, uma luz principal suave, lentes longas (50–85 mm equivalente), câmera lenta com movimentos `power2.inOut`, nada de cromado nem neon.

---

## 10. Moodboard (inspiração; nada é reproduzido)

| Referência | O que tirar dela (leitura: HIPÓTESE) | Link | Uso |
|---|---|---|---|
| Apple (páginas de produto) | Coragem de deixar espaço vazio; uma ideia por tela; tipografia grande e calma | https://www.apple.com | Só inspiração (citada pelo usuário) |
| Tesla (aplicativo e interface do carro) | Fundo escuro, controle calmo, poucos elementos com estado claro | https://www.tesla.com | Só inspiração (citada pelo usuário) |
| Linear (site e produto) | Precisão de alinhamento, movimento sutil e rápido de entender, linhas finas | https://linear.app | Só inspiração (citada pelo usuário) |
| Massimo Vignelli, diagrama do metrô de Nova York (1972) | Diagrama que troca geografia por clareza: estações numeradas, linha única, nada decorativo | https://en.wikipedia.org/wiki/Massimo_Vignelli | Só inspiração de método |
| Otl Aicher, pictogramas (Munique, 1972) | Sistema de glifos com traço e grade únicos, leitura imediata sem texto | https://en.wikipedia.org/wiki/Otl_Aicher | Só inspiração de método |

Nenhum layout, ícone, fonte proprietária, texto ou campanha dessas marcas é copiado (regra 4 do `CLAUDE.md`).

---

## 11. Faça / Não faça

| Faça | Não faça |
|---|---|
| Fundo azul-noite em todas as telas; muito espaço vazio | Fundo claro, branco, ou alternar claro e escuro entre lâminas |
| Teal **só** para você e para a sua decisão | Teal como enfeite, destaque genérico, texto sobre claro ou cor de agente |
| Diretor com o mesmo bloco dos agentes e sempre com `AGENTE DE IA` | Diretor com silhueta humana, rosto, gravata ou qualquer traço de pessoa |
| Rótulo encostado no objeto que ele nomeia | Legenda separada ou caixa de "como ler" |
| Anel geométrico fechado; o cartão de papel é o que viaja | Mapa, pino, rota de rua, radar, ondas concêntricas, ponto piscando, carro, velocímetro, escudo ou cadeado: o imaginário de rastreamento |
| Um brilho radial atrás do diretor | Gradiente roxo, neon, partículas, placa de circuito, cérebro, robô, mão robótica, "brilhinho" de IA |
| Glifos próprios com traço 3,5 na grade 48 | Emoji, Unicode, ícone de terceiros sem licença, Iconsax antes da liberação |
| Mono só em `ETAPA n`, `PESSOA`, `AGENTE DE IA`, `EXEMPLO ILUSTRATIVO`, `PENDENTE` | Mono em frases e títulos, como fantasia de "técnico" |
| Pílula "Publicar" apagada | Botão "Publicar" aceso, clicado ou com cursor |
| Agrupar por proximidade (colunas, faixas) | Cartões iguais com ícone + título + texto; cartão dentro de cartão; *kicker* acima do título |
| Logo oficial `-preto`, com respiro e tamanho mínimo | Recolorir, contornar, animar partes do logo ou recompor "Movix" em Inter |
| Movimento lento, com causa, título imóvel depois de pousar | Elementos flutuando ou pulsando em loop; *bounce*; todos entrando do mesmo jeito |
| Números do processo só como regra e por extenso | Qualquer número de tempo, custo, volume ou resultado; "%"; gráficos de desempenho |

---

## 12. Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Carrossel PDF 4:5 | HTML/CSS + Playwright (skill `design-grafico`) usando `criacao/tokens.css` | Estático, texto vivo e nítido no PDF, editável, com validação de dimensões. O anel é SVG inline gerado a partir da geometria da seção 3 |
| Motion 16:9 | HyperFrames + GSAP (skill `motion-design`) usando os mesmos tokens e glifos | Motion 2D vetorial com câmera e traço: é o ponto forte da ferramenta. Tokens e glifos compartilhados garantem que o carrossel e o filme sejam o "mesmo mapa" |
| 3D | Não usar | Ver seção 9 |

Nota de execução: o `tokens.css` aponta as fontes como `../producao/recursos/fontes/…`, ou seja, relativo à pasta `criacao/`. As páginas devem **linkar** esse arquivo (o `url()` é resolvido a partir do próprio CSS). Se o projeto HyperFrames só servir a própria pasta, copie `tokens.css` e as fontes mantendo a mesma relação de pastas, ou ajuste o caminho numa cópia local, e confira no render que as famílias usadas são "MX …" (arquivo) e não uma fonte do sistema.

---

## 13. Pendências e dúvidas desta direção

| # | Item | Status |
|---|---|---|
| 1 | Licença do **Iconsax**: fontes contraditórias (npm diz MIT; documentação oficial, vista só por busca, fala em licença própria gratuita que proíbe redistribuir ícones soltos) e site inacessível nesta sessão. Peças seguem com glifos próprios; mapa de troca pronto (seção 5) | PENDENTE (usuário) |
| 2 | Peças sobre o **estúdio** assinadas com o logo da submarca **Movix Track** (o logo "Movix" sozinho não existe ainda) | Decisão do Creative Director, revisável. Logo "Movix": PENDENTE |
| 3 | **Lufga** nos títulos | PENDENTE; Inter Display no lugar |
| 4 | Exemplo de pedido: com texto (exige `EXEMPLO ILUSTRATIVO`) ou só linhas simuladas | Copywriter / Creative Director. O sistema comporta os dois |
| 5 | Licença da JetBrains Mono: o pacote de origem destes arquivos (Debian `fonts-jetbrains-mono` 2.304) declara Apache 2.0; o brandbook cita OFL (outra cópia, no preset do HyperFrames). As duas permitem uso comercial e incorporação | Registrado; sem bloqueio |
| 6 | Aprovação do sistema (paleta derivada, escala, componentes) para entrar no brandbook `02`/`04` | RECOMENDAÇÃO (não aprovada) |

---

## 14. Rodada v03 (2026-12-08)

Pedido do usuário: lâmina 5 "meio confusa"; lâmina 6 com pedido mais longo e realista; lâmina 8 sem o CTA de comentários; motion horizontal com mais espaço e visibilidade; motion vertical novo. A v02 fica preservada em `entrega/` e em `producao/arquivos-fonte/design/carrossel-linkedin-v02/`. Tudo aqui é `RECOMENDAÇÃO (não aprovada)`.

Método: as três lâminas foram montadas como protótipo descartável (HTML com os `tokens.css`, os `estilos.css` da v02 e as fontes do projeto, render em Chrome headless a 1080×1350 e reduzido a 390 px), fora do repositório. As medidas abaixo saíram desses protótipos, não de estimativa. Os textos do pedido usados no teste eram de enchimento; o texto real é do copywriter.

### 14.1 Lâmina 5 · A revisão (diagrama novo)

**Diagnóstico da v02** (concordo com o do Creative Director): a saída teal para "Você" não tinha rótulo; o laço tracejado cruzava o espaço e voltava para um ponto indefinido; o glifo `designer` (imagem) no "quem fez" era lido como "imagem"; "85" e "duas rodadas" só existiam no texto; o canto inferior direito ficava vazio.

**Ideia:** um fluxograma de leitura única, de cima para baixo, com **um caminho principal reto** (peça → revisor → você) e **um desvio à direita** (o laço de correção), que devolve ao revisor e tem uma saída própria para você. Toda seta tem rótulo e destino visível; nenhuma linha cruza outra; tudo que chega a você é teal.

Esquema (leitura em 3 segundos):

```
            A peça  [cartão]
                       │
 Revisor confere    [REVISOR] ──── Não passou ────▶ [QUEM FEZ]  Quem fez
       e dá nota       ▲        (↻ até 2 rodadas)       │        corrige
                       └────── Confere de novo ─────────┤
        Passou         │ (teal)                         │ (teal tracejado)
 85 ou mais,           │                Ainda não passou?│
 sem erro grave        ▼                   Você decide. │
            Você   [PESSOA] ◀───────────────────────────┘
```

#### Cabeçalho (zona de título, y 112–~510)

| Elemento | Texto | Estilo | Posição |
|---|---|---|---|
| Título | Nenhuma peça chega a você sem revisão. (sem mudança) | Display 600, 72 px, lh 1,08 | x 96, topo y 112 (2 linhas, até ~y 268) |
| Apoio | O revisor confere e dá nota. Abaixo de 85 em 100, volta para quem fez. Não passou em duas rodadas? A decisão volta para você. (sem mudança) | Texto 400, 36 px, lh 1,42, `--cor-texto-2` | margem 28 px acima; **medida 888 px nesta lâmina** (em vez de 760) para caber em 3 linhas (y ~300–453). Exceção registrada: ~47 caracteres por linha, ainda confortável |
| Microtexto | Erro grave reprova, mesmo com nota alta. (sem mudança) | Texto 500, 30 px, lh 1,3, `--cor-texto` | 16 px abaixo do apoio (y ~469–508), 1 linha. **Sai do diagrama** e vira a última linha do cabeçalho: é uma regra da nota, lida junto com "85 em 100", e deixa a coluna de rótulos do diagrama limpa |

#### Diagrama (zona y ~556–1160, dentro de x 96–984)

Eixo principal em **x 488**. Coordenadas no canvas 1080×1350 (o designer pode ajustar ±8 px para alinhar à base de 8).

| # | Objeto | Medida e estilo | Posição | Rótulo (texto · estilo · posição) |
|---|---|---|---|---|
| 1 | Cartão da peça (`.papel.cartao`, igual ao da v02) | 72×90, raio 14 | esquerda 452, topo 556 (centro 488, 601) | **A peça** · Texto 600 36 px `--cor-texto` · alinhado à direita, borda direita em x 424, centrado em y 601 |
| 2 | Seta peça → revisor | sólida, 4 px, `--cor-linha`, ponta de seta no fim | x 488, y 658 → 694 | (sem rótulo próprio: é a entrada; o cartão já está nomeado) |
| 3 | Bloco do revisor (glifo `revisor`) | **120×120**, raio 30, glifo 68 px, fundo `--cor-superficie-sutil`, borda 2 px `--cor-linha` | esquerda 428, topo 708 (centro 488, 768) | **Revisor confere / e dá nota** (2 linhas, quebra fixa) · Texto 600 36 px · alinhado à direita, borda em x 404, bloco centrado em y 768 (y ~725–811) |
| 4 | Laço, arco de cima (revisor → quem fez) | tracejado `10 10`, 4 px, `--cor-linha`, ponta de seta no fim | `M562 746 C592 654 800 654 830 746` | **Não passou** · Texto 600 34 px · centrado em x 680, topo y 611 (acima do arco, folga ≥ 40 px) |
| 5 | Bloco "quem fez" (glifo **`corrige`**, novo) | 96×96, raio 24, glifo 56 px | esquerda 840, topo 720 (centro 888, 768) | **Quem fez / corrige** (2 linhas) · Texto 600 36 px · centrado em x 888, y ~610–696 (acima do bloco, 24 px de folga). Lido em sequência com "Não passou", forma a frase "Não passou → quem fez corrige" |
| 6 | Laço, arco de baixo (quem fez → revisor) | igual ao 4 | `M830 790 C800 882 592 882 562 790`, ponta de seta entrando no lado direito do revisor | **Confere de novo** · Texto 600 34 px · centrado em x 696, topo y 886 (abaixo do arco) |
| 7 | Marca "até 2 rodadas" (dentro do laço) | glifo `volta` 40 px em `--cor-texto-2` + texto embaixo, 4 px de espaço | centrado em x 696; glifo em y ~726–762, texto em y ~766–806 | **até 2 rodadas** · Texto 600 30 px `--cor-texto`. É o único lugar do diagrama com número além de "85" |
| 8 | Seta "Passou" (revisor → você) | **sólida, 4 px, `--cor-voce`**, ponta de seta no fim | x 488, y 842 → 1048 | **Passou** · Texto 600 34 px `--cor-texto` + **85 ou mais, / sem erro grave** · Texto 400 30 px `--cor-texto-2` (2 linhas) · bloco alinhado à direita, borda em x 464, topo y 890 |
| 9 | Figura "Você" (glifo `voce`) | 96 px, `--cor-voce` | centro (488, 1110) | **Você** · Texto 600 36 px `--cor-voce` · alinhado à direita, borda em x 440, centrado em y 1110 (à esquerda da figura, porque as duas setas chegam por cima e pela direita) |
| 10 | Saída de impasse (quem fez → você) | **tracejada `10 10`, 4 px, `--cor-voce`**, ponta de seta no fim | `M888 832 V1086 Q888 1110 864 1110 H556` (desce pela direita e entra na figura pela direita) | **Ainda não passou?** · Texto 600 34 px `--cor-texto` + **Você decide.** · Texto 600 34 px `--cor-voce` · alinhado à direita, borda em x 860, topo y 990 (acima do trecho horizontal) |
| 11 | Ícone do rodapé | 44 px (sem mudança) | x 96, y 1210 | — |

Pontas de seta: `chevron` aberto, 12×16 px, traço 3,5, mesma cor da linha, a 8–12 px do objeto de destino. É a única lâmina em que as setas têm ponta no fim (no anel, o chevron fica no meio do trecho): aqui a pergunta é "para onde vai", e a ponta no destino responde.

Regras que este desenho cumpre:

- **Nenhuma linha cruza outra nem atravessa rótulo.** Folga mínima de 24 px entre rótulo e o próprio objeto e de 40 px entre rótulo e qualquer outra linha.
- **Cada seta tem rótulo:** Não passou · Confere de novo · Passou · Ainda não passou? Você decide. A seta de entrada (peça → revisor) é nomeada pelo cartão ("A peça").
- **Teal só para você:** a figura, "Você", "Você decide." e as duas linhas que **chegam** em você (a sólida de "Passou" e a tracejada do impasse). O laço de correção é azul tracejado, como na §6; sem vermelho, sem ícone de erro.
- **Números no desenho:** só "85" e "2". Os dois agora aparecem no desenho, não só no texto.
- **Ocupação:** o diagrama vai de x ~130 a ~970 e de y 556 a ~1160; o canto inferior direito recebe a saída de impasse (fim do espaço morto da v02).
- **Celular (390 px):** o menor texto do diagrama tem 30 px (≈ 10,8 px na tela), o mínimo do sistema para texto essencial. Glifos a 56–68 px.

**Rótulos novos para o copywriter validar (texto exato, na ordem de leitura):**

| # | Rótulo | Palavras | Substitui (v02) |
|---|---|---:|---|
| 1 | A peça | 2 | — (novo) |
| 2 | Revisor confere e dá nota | 5 | "Confere" |
| 3 | Não passou | 2 | "Aponta o que corrigir" |
| 4 | Quem fez corrige | 3 | igual |
| 5 | Confere de novo | 3 | igual |
| 6 | até 2 rodadas | 3 | — (novo) |
| 7 | Passou | 1 | — (novo) |
| 8 | 85 ou mais, sem erro grave | 6 | — (novo) |
| 9 | Ainda não passou? | 3 | — (novo; a v02 não rotulava a saída) |
| 10 | Você decide. | 2 | — (novo) |
| 11 | Você | 1 | igual |

Notas para o copywriter: (a) "até 2 rodadas" usa algarismo porque é rótulo de diagrama; "até duas rodadas" também cabe (o espaço tem ~60 px de sobra) e conversa melhor com o apoio, que escreve "duas rodadas" por extenso. Escolha dele. (b) Se "85 ou mais" parecer seco, "nota 85 ou mais, sem erro grave" cabe nas mesmas 2 linhas. (c) Cada rótulo tem no máximo 6 palavras; mais que isso quebra o desenho.

### 14.2 Lâmina 6 · Sua parte (balão com pedido de 18–28 palavras)

O balão passa de 580 para **768 px de largura** e o selo `EXEMPLO ILUSTRATIVO` passa para **dentro do balão**, como o "rodapé" de uma mensagem. Os passos ganham um ritmo uniforme de 48 px entre blocos e a pílula "Publicar" sobe para a mesma linha do passo 5.

| Elemento | Medida e estilo | Posição |
|---|---|---|
| Título | sem mudança | x 96, y 112 |
| Figura "Você" + linha teal | figura 88 px; linha 4 px de y 330 até o nó 4; tracejado `3 10` do nó 4 ao nó 5 (sem mudança de estilo) | figura centrada em (150, 282) (sobe 30 px) |
| Nós 1–5 | 44 px (sem mudança) | centros em y **380 · 750 · 902 · 1006 · 1110** (x 150) |
| Passo 1 | "Peça com suas palavras." Display 500 44 px | topo y 354 |
| **Balão** | largura **768** (x 216–984), raio 20, padding 26 (topo) / 30 (laterais) / 22 (base); texto Inter **500 28 px, lh 1,36**, `--cor-papel-texto`, medida útil ~708 px (≈ 46 caracteres por linha), `text-wrap: pretty`; cauda igual à v02 (`M218 456 L190 460 L218 488`) | topo **y 432**. Altura: 18–22 palavras ≈ 3 linhas (≈ 206 px, até y ~638); 23–28 palavras ≈ 4 linhas (≈ 244 px, até y ~676) |
| **Selo** `EXEMPLO ILUSTRATIVO` | Mono 500 **28 px**, caixa alta, `--cor-papel-texto-2` (6,98:1 sobre o papel), alinhado à **direita**, última linha do balão, 10 px abaixo do texto | dentro do balão. Não pode sumir: fica no mesmo objeto que o pedido, a ~10 px dele |
| Passo 2 | "Responda às perguntas: / no máximo 3 por vez." 44 px, 2 linhas | topo y 724 (≥ 48 px abaixo do balão de 4 linhas) |
| Passo 3 | 44 px | topo y 876 |
| Passo 4 | 44 px | topo y 980 |
| Passo 5 | "Publicar é um pedido à parte." 44 px | topo y 1084 |
| Pílula "Publicar" (apagada) | igual à v02 | **na linha do passo 5**, x 800, topo y 1082 (antes ficava embaixo, em y 1104) |

Limites: o balão comporta **até 5 linhas** (~33 palavras). Se o texto final der 5 linhas, os passos 2–5 descem 38 px e o espaço entre eles cai de 48 para 40 px; nada passa de y 1140 (o ícone do rodapé fica em y 1210). Não reduzir o corpo do pedido abaixo de 28 px. Com 3 linhas, as posições dos passos **não** sobem: a folga a mais fica entre o balão e o passo 2.

Por que o selo vai para dentro: com o balão maior, o selo solto embaixo ficava longe do pedido e competia com o passo 2. Dentro, ele marca o próprio texto (é o que a regra exige) e lembra a hora de uma mensagem. A regra da §6 ("colada ao balão", em `--cor-texto-3`) vale fora do papel; dentro do papel a cor é `--cor-papel-texto-2`.

Reajuste de ritmo: sim, pequeno. Na v02 os intervalos eram irregulares (passo 2→3 apertado, 3→4 largo). Na v03 todos os blocos ficam a 48–52 px um do outro e o passo 5 continua separado pelo tracejado.

### 14.3 Lâmina 8 · Fechamento sem CTA

Sem a linha de comentário, a lâmina vira um **fechamento espelhado da capa**: anel maior em cima, frase final no tamanho da capa (104 px) embaixo, logo no canto. Isso fecha o buraco e dá à frase o peso que ela merece.

| Elemento | v02 | v03 |
|---|---|---|
| Anel | centro (540, ~492), raio 170 | **centro (540, 482), raio 200**, traço 4; nós a 72° (1: 730, 420 · 2: 658, 644 · 3: 422, 644 · 4: 350, 420); trechos 0°→72° e 288°→360° em teal |
| Diretor | bloco 120 | bloco 120 (sem mudança), centrado em (540, 482); brilho com 760 px de diâmetro |
| Você | figura 68 | figura **76** em (540, 282); selo `aprovado` 40 px no ombro direito (576, 298) |
| Cartão com check | 72×90 em (424, 218) | **80×100**, esquerda 404, topo 162 |
| Pílula "Publicar" | (598, 238) | esquerda 612, topo 184 |
| Título | Display 600 **72 px**, y 744 | **Display 600 104 px** (`--escala-c-capa`), lh 1,02, 2 linhas ("A palavra / final é **sua**.", "sua" em teal), x 96, **topo y 754** |
| Apoio | 36 px | 36 px `--cor-texto-2`, 32 px abaixo do título (y ~998–1100), sem mudança de texto |
| CTA | 36 px, 2 linhas | **removido** |
| Logo | horizontal 320 px em (96, 1199) | sem mudança. Respiro entre apoio e logo ≈ 99 px |

O espaço vertical ficou: topo do conjunto do anel y ~162; base do anel y 682; título 754–966; apoio 998–1100; logo 1199–1254. Nenhum vão maior que ~100 px. A pergunta para comentários continua só na legenda do post (decisão do CD no estado).

### 14.4 Motion horizontal v03: escala e grade (resumo)

Detalhe completo no adendo v03 de `criacao/storyboard-motion-horizontal.md`. Números principais (mundo a 1920×1080, câmera em escala 1):

- **Área de título 90%:** x 96–1824, y 60–1020 (toda letra dentro). Coluna de texto x 96–696 (600 px); diagrama x 744–1824.
- **Anel:** centro (1290, 500), **raio 280** (v02: 260), traço 6. Nós 80 px, número mono 44 px.
- **Blocos de agente 104 px, glifo 60 px** (v02: 72 / 44). Diretor 168 px, glifo 96. Pessoa 120 px no anel.
- **Texto:** cartela 80 px (abertura 96, frase final 120); rótulos de grupo 52 px; "Você" 64 px; mono 44 px; indicador de fase: nó 80, número 44, nome 64; balão 44 px; botões 52 px. Nada abaixo de 44 px.
- **Espaços mínimos:** rótulo ↔ o próprio objeto 16–24 px; rótulo ↔ qualquer outra coisa 40 px; grupo ↔ grupo 64 px; grupo ↔ anel ou nó 48 px; coluna de texto ↔ diagrama 48 px.

### 14.5 Motion vertical 9:16 (novo): grade e escala (resumo)

Detalhe completo em `criacao/storyboard-motion-vertical.md`.

| Item | Valor |
|---|---|
| Formato | 1080×1920, 30 fps, sem áudio; validar em `linkedin-video-vertical` e `instagram-reels` (também serve a `tiktok-video`) |
| Zona segura (essencial) | `formatos.json` → `zona_segura_vertical`: **x 120–888, y 288–1248; abaixo de y 840, x ≤ 780** |
| Fora da zona (y 0–288, y 1248–1920, faixa direita) | só fundo, brilho e vinheta. Nenhum texto, nó, rótulo ou objeto da história. A faixa de baixo fica escura de propósito: é onde a plataforma escreve a legenda e o nome da conta |
| Eixo dos objetos | x 470 (centro útil entre a margem esquerda e o limite de 780 abaixo de y 840). Texto alinhado à esquerda em x 120 |
| Faixa de texto | y 288–640: indicador de fase (nó 64, número mono 34, nome 48 px) em y 296–360; cartela a partir de y 384 |
| Faixa do circuito | y 664–1248 |
| Escala de texto | destaque (abertura, frase final) 96 px · cartela 80 px (≤ 3 linhas, ≤ 5 palavras por linha) · balão 48 px · rótulo 44 px ("Você" 48) · mono 32 px · botões 44 px. Fator de leitura no celular ≈ 0,36 (o vídeo ocupa a tela toda): 80 px ≈ 29 px na tela; 32 px ≈ 11,5 px |
| Anel | centro (470, 1030), **raio 220**, traço 5; nós 64 px; diretor 128 px (glifo 72); pessoa 96 px no topo |

> **v04 (2026-12-09): esta §14.5 está substituída.** O vertical v02 usa eixo x 540, margens 150/150, cartela centrada ancorada em y 580, palco y 640–1300 e trilho vertical em vez do anel. Ver `storyboard-motion-vertical.md` v02 e a §15.

## 15. Sistema de componentes compartilhado (v04, 2026-12-09)

Origem: crítica Impeccable de 2026-12-09 ([CR]), tabela "um componente por função". **Regra: cada ideia tem um componente; cada componente tem um tamanho por papel; nada muda de forma entre as peças, só de escala.** Tokens no bloco v04 de `tokens.css` (`--v2-*` vertical, `--h4-*` horizontal, `--c4-*` carrossel, mais os estados e fatores comuns). Implementação de referência: `criacao/componentes.css` (classes) e `criacao/componentes.mjs` (geradores com as fórmulas). Status: `RECOMENDAÇÃO (não aprovada)` até o CD aprovar os comps.

### 15.1 Fundo

- **Liso**, `--fundo-cena` (= `--cor-fundo` `#061335`) nas três peças. **Sem brilho radial e sem halo da cor de destaque** atrás do diretor, do anel ou do título (achado do detector nas L1, 2, 3, 4 e 8). `--cor-brilho` fica **obsoleto**: não usar em peça nova.
- Motion: grão neutro estático de 2% (`--fundo-grao`), sem cor, só para evitar faixas no H.264. Carrossel: liso, sem grão.
- A profundidade vem de escala e ordem (herói grande, coadjuvante pequeno), não de luz.

### 15.2 Fatores comuns

| Item | Regra |
|---|---|
| Raio do bloco de agente | 0,27 × lado (240 → 65 · 160 → 43 · 112 → 30 · 168 → 45 · 136 → 37 · 104 → 28 · 80 → 22) |
| Glifo no bloco | 0,55 × lado; **traço renderizado de 4 px em qualquer tamanho** (`stroke-width: 4` + `vector-effect: non-scaling-stroke`). Glifo mínimo 40 px |
| Borda do bloco | 3 px nos três formatos |
| Raio da peça (papel 4:5) | 0,08 × largura (320 → 26 · 240 → 19 · 200 → 16 · 160 → 13 · 96 → 8) |
| Linhas de conexão | **4 px** nos três formatos; ponta arredondada. Tracejado **`4 12`** (o mesmo em todas as peças) |
| Espaço rótulo ↔ objeto | 20 px (motion) · 16 px (carrossel). Rótulo ↔ qualquer outra coisa ≥ 40 px (motion) · 32 px (carrossel) |
| Conector | termina 8 px antes do objeto |
| Inativo | **cor sólida** `#4C67A3` (borda, glifo e texto) sobre o preenchimento do fundo `#061335` = **3,28:1**. Nunca opacidade baixa para dizer "inativo"; opacidade só em entrada e saída. (Sobre `#0B1D4C` daria 2,92:1, por isso o inativo usa o preenchimento do fundo) |

### 15.3 Componentes

Medidas em px do canvas: **9:16** = 1080×1920 · **16:9** = 1920×1080 (câmera em escala 1) · **4:5** = carrossel 1080×1350.

| Componente (função) | 9:16 | 16:9 | 4:5 | Raio · borda | Cores por estado |
|---|---|---|---|---|---|
| **Você** (a pessoa; única silhueta teal) | 160 herói · 112 coadjuvante · 96 só nos cartões de grupo | 160 · 120 | 136 · 96 | glifo `voce`, sem caixa | sempre `--cor-voce` `#2DD4BF` (contraste 9,79:1 no fundo). Nunca inativo, nunca some da história |
| **Bloco de agente** L / M / S | 240 / 160 / 112 | 168 / 136 / 104 (mínimo 72 só em visão de conjunto) | 136 / 112 / 80 | 0,27 × lado · 3 px | **ativo:** borda `#4A7FF3`, preenchimento `#0B1D4C`, glifo `#F4F7FC` · **diretor:** preenchimento `#0E2D8C`, borda `#4A7FF3` · **inativo:** borda e glifo `#4C67A3`, preenchimento `#061335` · **fora do pedido** (Artista 3D no carrossel): inativo + borda tracejada `4 12` |
| **Peça** (papel 4:5) G / M / P | 320×400 / 220×275 / 160×200 | 240×300 / 176×220 / 160×200 (revisão nunca abaixo de 160×200) | 200×250 / 128×160 / 96×120 | 0,08 × largura · sem borda | papel `#F4F7FC`; barra de título `#0E2D8C`; imagem `#D1D8E5`; linhas `#D1D8E5` |
| **Fatia** (a tarefa que viaja) | 40×50 | 36×45 | — | 0,08 × largura | papel `#F4F7FC`, sem conteúdo |
| **Balão** (o pedido, sua voz) | 680 de largura · texto 48 · cauda 44×24 no eixo | 760 · texto 44 | 768 · texto 34 | 28 / 28 / 20 · sem borda | papel + texto `#0E2D8C`; selo `EXEMPLO ILUSTRATIVO` dentro, mono (32 / 40 / 28), `#3F5482` (6,98:1 no papel), alinhado à direita |
| **Mini-balão** (pergunta / resposta) | mín. 360×88 · texto 40 | 360×88 · 40 | — | 24 · do diretor: 3 px | **do diretor:** preenchimento `#0B1D4C`, borda `#4A7FF3`, texto `#F4F7FC` · **seu:** papel, texto `#0E2D8C`. Sem cauda: quem fala é dito pela cor e pela direção do movimento |
| **Botão** | 480×112 · texto 52 · gap 24 | 280×80 · 40 · gap 24 (empilhados dentro do anel) | — | pílula · 4 px | **Aprovar:** borda e texto teal → tocado: preenchimento teal, texto `#061335` (9,79:1) · **Pedir ajuste:** borda e texto `#BFCBE2` · anel de toque +24 px, some em 0,3 s |
| **Pílula bloqueada "Publicar"** | 480×112 + cadeado 48 + linha "aguardando você" 36 | 280×80 + cadeado 40 + linha 40 | 300×80 + cadeado 36 + linha 30 | pílula · 4 px | borda, texto e cadeado `#4C67A3` (inativo, 3,28:1); linha `#BFCBE2`. Fica **no lugar dos botões**, nunca num terceiro ponto. Desenho calmo: sem vermelho, sem alerta |
| **Rótulo** | 44 (sub 36); "Você" 52 só no herói; nome em grupo 40, função 32 | 52 (sub 40); "Você" 64; nome 44, função 36 | 38 (sub 30); "Você" 40; nome 38, função 30; grupo 48 | — | **sempre abaixo do objeto, centrado, Inter 600**; sub Inter 400 `#BFCBE2`. Sem mono "PESSOA" / "AGENTE DE IA". Diretor = **"Diretor · agente de IA"** ("· agente de IA" em 400 `#BFCBE2`). Inativo: `#4C67A3`. Exceção: em lista (L3 do carrossel) o nome fica à direita do bloco, com a função embaixo dele |
| **Linhas** | 4 px | 4 px (o anel, que é a imagem e não um conector, segue 6 px) | 4 px | ponta redonda | **ativa:** `#4A7FF3` sólida · **o que chega a você:** teal sólida · **inativa ou possível:** `#4C67A3` tracejada `4 12` · **correção:** azul tracejada `4 12` |
| **Check de aprovação** | 64 | 72 | 48 | círculo · anel de 6 px na cor do fundo | teal, glifo `check` `#061335`. **Só um, só na aprovação, pousando na peça.** Nunca na pessoa (lia como "usuário verificado") |
| **Selo "Revisado"** | altura 56, texto 36 | 56 · 36 | 48 · 30 | pílula · sem borda | preenchimento `#4A7FF3`, texto `#061335` 600 (**4,88:1**). Adesivo no canto inferior direito da peça, entrando ~36 px nela |
| **Checklist** (revisão) | itens 40, glifo 36, 16 entre itens | itens 44, glifo 40, 16 | (não usado; se usar, 34 / 30) | — | ✓ `#4A7FF3`; texto `#F4F7FC`; "ajustar" em `#4A7FF3` com glifo `volta`. Sem vermelho, sem "X" |
| **Erro ilustrativo** ("ajustar") | título da peça vaza 10% da margem; contorno tracejado `4 12`, 4 px, 10 px de afastamento | igual, proporcional | — | — | azul `#4A7FF3`. Corrigido = duas barras dentro da margem (80% e 52% da largura útil) |
| **Indicador de 4 etapas** (Entender · Planejar · Criar · Revisar) | nós 20 (atual 28), nomes 36, faixa suave y 1388 (rodada 2); x 150–930 | os 4 nós do próprio anel (80 px, número mono 44); sem sobretítulo | nós do anel da capa numerados 1–4 (mono 28) | círculo · 4 px | **feita:** nó 20 preenchido `#4A7FF3`, nome `#BFCBE2` · **atual:** nó 28 preenchido `#4A7FF3`, nome `#F4F7FC` 600 · **futura:** contorno `#4C67A3`, nome `#4C67A3`. Teal nunca (é só de você); trecho entre nós feito = linha ativa, por fazer = linha inativa |
| **Cartela** (texto de cena) | 88 / destaque 104; centrada no eixo 540, base y 628 (rodada 2), largura 780 | 80 / destaque 120; coluna x 96–696 | título 72 / capa 104 | — | Display 600 `#F4F7FC`; palavra "sua"/"você" em teal |

Contrastes conferidos (WCAG): texto `#F4F7FC` no fundo 16,97:1; `#BFCBE2` 11,16:1; teal 9,79:1; azul `#4A7FF3` 4,88:1; `#95A5C5` no `#0B1D4C` 6,54:1; inativo 3,28:1 (só texto ≥ 30 px e objetos); teal sobre papel 1,73:1, por isso o check tem o anel de 6 px na cor do fundo; `#4A7FF3` sobre papel 3,48:1 (só traço e texto ≥ 30 px em negrito).

### 15.4 Glifos novos

`check` e `cadeado`, no mesmo desenho dos 13 existentes (grade 48, traço 4, pontas redondas). Desenho em `criacao/componentes.mjs`; o `graphic-designer` cria `producao/recursos/glifos/check.svg` e `cadeado.svg`. **Nota:** o cadeado foi pedido pelo CD e contraria o Faça/Não faça da §11 (cadeado = imaginário de rastreamento); por isso ele só aparece **dentro da pílula bloqueada**, em cor inativa, sem animação de alerta.

## 16. Carrossel v04 (C1–C7 + detector), 2026-12-09

Textos: `copy.md` v04. Comps: `criacao/comps-carrossel-v04/` (`L3-equipe-v04.png`, `L5-revisao-v04.png`, `folha-390.png`; gerados por `node criacao/comps-carrossel-v04/montar.mjs`). Zona de conteúdo: x 96–984, y 112–1200; ícone em (96, 1210). Fundo liso em todas as lâminas.

| # | Achado | Instrução de produção |
|---|---|---|
| **C1** | Corpo ~30 e descrições ~26 ficam 9–11 px no feed | **Corpo (apoio) 34 px**, lh 1,36, `#BFCBE2`, medida 888 · **descrições 30 px** · nada essencial abaixo de 30 px. Cortes já feitos pela copy v04 (L2, L3 Designer, L4, L5 microtexto). Não dividir lâminas |
| **C1 / detector** | L3 com hierarquia achatada (< 1,25×) | Degraus **72 / 48 / 38 / 30** (título / grupo / nome / função = 1,5× · 1,26× · 1,27×). L3 conforme o comp: título 72 (y 112); apoio 34 (y 218–314); linha do diretor com bloco 112 em x 96, topo 345, "Diretor · agente de IA" 38 + "seu único contato; distribui o trabalho" 30; chave M152 473 V497 e M96 497 H984; duas colunas em x 96 e 556, largura 428, topo 525; grupo Display 500 48 `#4A7FF3`; item = bloco 80 + nome 38 + função 30, 16 px entre itens; Artista 3D com borda tracejada `4 12`; o conteúdo termina em y 1184 |
| **C2** | L5 sobrecarregada | **Fluxo vertical centrado no eixo x 540, 3 nós, 1 desvio, 5 textos** (comp): peça P 96×120, topo y 500 · seta azul 4 px, y 636 → 680 · Revisor bloco 112, centro (540, 756), rótulo "Revisor" 38 / "confere e dá nota" 30 em y 828 · desvio à direita, ida tracejada azul M612 740 H728 e volta M728 772 H616 · "quem fez" = blocos da Criação Redator e Diretor de arte, 80 px, centros (792, 756) e (888, 756), rótulo centrado em x 840, y 828: "Não passou:" / "quem fez corrige" / "(até 2 rodadas)" · seta teal y 930 → 1014 com "Passou: 85 ou mais," / "sem erro grave" (30 px) alinhado à direita em x 516, topo 944 · Você 96, topo y 1030, "Você" 40 · nota "Ainda não passou?" (30, `#BFCBE2`) / "Você decide." (30 600 teal) em x 620, topo 1046. Setas com ponta no destino. Rótulos a ≥ 54 px um do outro (não se leem como uma frase só) |
| **C3** | L2: leque de 8 blocos sem nome | Diretor bloco L 136 no centro (540, ~800); **4 grupos nomeados** (rótulo de grupo 48 Display 500 azul + blocos P 80 do grupo em fila, 16 px) em cruz, a 40 px das linhas: Estratégia acima à esquerda, Criação acima à direita, Produção abaixo à esquerda, Qualidade abaixo à direita, simétricos em torno do eixo 540 e do centro do diretor. Linhas 4 px do diretor a cada grupo. Sem nomes individuais (ficam na L3) |
| **C4** | Rótulo da pessoa e do diretor varia | Componente Rótulo da §15 em todas as lâminas: abaixo, centrado, Inter 600 38 (sub 30); "Você" 40 teal; "Diretor · agente de IA". Sai todo mono "PESSOA" / "AGENTE DE IA" |
| **C5** | L8 com dois checks e pílula solta | Peça M 128×160 sob o Você; **um** check 48 teal no centro da peça (com anel de 6 px na cor do fundo); nenhum selo na pessoa; **pílula bloqueada 300×80** centrada **24 px abaixo da peça**, com cadeado 36 e linha "aguardando você" 30 logo abaixo |
| **C6** | L7: ilustrações em escalas diferentes | **Caixa de ilustração 180×180** nas duas regras, mesmo alinhamento (topo do texto da regra = topo da caixa), glifo/objeto ocupando 0,55 da caixa |
| **C7** | Capa: nós vazios e balão invadindo o arco | Nós do anel com número 1–4, mono 500 28, `#BFCBE2` (discreto, sem preenchimento); balão afastado **≥ 40 px** do traço do anel (medir ao traço, não ao nó) |
| **Detector** | Brilho radial de destaque nas L1, 2, 3, 4 e 8 | Remover o brilho: fundo liso `--fundo-cena`. O diretor ganha destaque só pelo preenchimento `#0E2D8C` e pelo tamanho |
| **Detector** | L1: frase inteira em display | Aceitável numa capa de carrossel (é a pergunta que a peça responde). Manter 104 px, no máximo 3 linhas |

Produção: o `graphic-designer` cria `carrossel-linkedin-v04/` sem tocar na v03; reaproveita os componentes da §15. Conferência obrigatória a 390 px.

### 16.1 Carrossel v05 — ciclo de correção 1 do CD (2026-12-09)

Fonte `producao/arquivos-fonte/design/carrossel-linkedin-v05/` (v04 intacta). Substitui as linhas C2 e C6 acima onde divergirem.

| # | Instrução (v05, como produzida) |
|---|---|
| **C2 (v05)** | L5: conjunto 24 px acima da v04 (peça topo 476, Revisor 112 centro (540, 712), blocos da Criação no mesmo y). Rótulo "Não passou: / quem fez corrige / (até 2 rodadas)" **acima** dos blocos da Criação (base 16 px acima deles, x 719–961). As **duas saídas nascem do mesmo ponto** S (540, 898), 32 px abaixo do rótulo do Revisor: à esquerda, teal sólida, "Passou: / 85 ou mais, / sem erro grave" → peça P com o **selo azul "Revisado"** (48, texto 30, no canto inferior direito) → seta até Você; à direita, teal tracejada `4 12`, espelhada, "Não passou em / 2 rodadas? / **Você decide.**" → Você. Seguindo "Você decide" para trás chega-se ao Revisor, nunca à Criação. Texto do ramo direito = a nota da copy ("Ainda não passou? Você decide.") reorganizada pelo CD como "Não passou em 2 rodadas? Você decide." (registrar na copy) |
| **C6 (v05)** | L7: caixa de ilustração 180×180 em x 96; **topo da caixa = topo do texto** nas duas regras; objeto = 0,55 da caixa centrado nela (Você 99; peça 80×100 com a área pendente tracejada). Texto das regras Display 500 **52/1,2** em x 316. As duas regras formam um bloco único (64 px entre elas, divisor 4 px `#4C67A3` no meio), no centro óptico da zona y 230–1200 |
| **L4 (v05)** | Os 4 rótulos de fase ancorados do mesmo jeito: ao lado do nó, para fora, a 20 px dele, nome na altura do número. "Revisar" fica com a função em 3 linhas (coluna de 181 px à esquerda do nó 4) |
| **PDF** | `carrossel-linkedin-v05.pdf` com **texto vivo** (impressão direta das lâminas HTML, fontes do projeto embutidas), gerado por `exportar-pdf-vivo.mjs` na pasta da fonte; PNGs pelo `ferramentas/exportar-design.mjs` |

**Desvios aceitos pelo CD (v04 → v05):** capa em 96 px (104 não cabe em 3 linhas); L8 sem diretor, anel r 240; L4 com diretor M 112, rótulo "Diretor" / "agente de IA" em 2 linhas e sem raios tracejados; L6 sem a pessoa no topo e passo 5 tracejado com a pílula abaixo; L2 com nomes dos grupos acima (grupos de cima) e abaixo (grupos de baixo); corpo com entrelinha 1,36; "Deslize" em Inter 30 (sem mono).

## 17. Motion horizontal v04 (resumo), 2026-12-09

Detalhe com números no adendo v04 de `criacao/storyboard-motion-horizontal.md`. Em uma linha cada:

- **H1** a pergunta da abertura já composta no quadro 0 (capa = quadro 0).
- **H2** sem sobretítulo "① Entender"; o progresso é o anel: nó feito e nó atual azuis (o atual com anel externo), futuro inativo; teal só no trecho que chega a você.
- **H3** na cena 5 o diretor sai e a decisão acontece dentro do anel, sob a pessoa: peça P 160×200, 24 px abaixo dela os botões 280×80 empilhados; a pílula bloqueada entra no lugar do "Aprovar".
- **H4** grupo a 40 px do seu nó, na direção radial do nó; só o grupo ativo mostra blocos (104); os outros ficam só com o nome, inativo.
- **H5** revisão na bancada (coluna da esquerda), com a linguagem do vertical: peça G 240×300, revisor 136 encostado, checklist, erro "ajustar", fatia até a Criação e de volta, correção visível, selo "Revisado".
- **H6** um único check teal, na peça, na aprovação.
- **H7** frase final à esquerda, na coluna de texto (sem trocar de alinhamento no fim).
- **H8** conjunto do anel desce 16 px (centro y 500 → 516).
- **Motion:** cartões Texto/Visual por fora do anel, 0,8 s, `power2.inOut`, sem desfoque; empurrão de câmera separado da viagem da peça.
