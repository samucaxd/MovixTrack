# Crítica Impeccable — 2026-12-09

> Projeto `2026-001-demo-agents-movix` · Pedido do usuário: "o video vertical ficou mt ruim, está desalinhado com a tela, não tá intuitivo e algumas telas como a que mostra a revisão da peça tá ruim. melhore isso. use a impeccable para revisar e validar tudo e os agents também, seja rigoroso com o design e com os componentes." + "a parte que mostra o diretor distribuindo as tasks pode ser melhor, parecido com a página do carrossel só que a versão motion".
>
> **Método:** skill `impeccable` (critique). Avaliações isoladas:
> - **Assessment A** (design, rubrica Nielsen + carga cognitiva + personas): agente `impeccable-finish-reviewer`.
> - **Revisão de motion** (continuidade, timing, craft): agente `impeccable-motion-reviewer`.
> - **Assessment B** (detector determinístico `impeccable detect --json` nas fontes HTML), rodado pelo Creative Director depois da A.
>
> **Síntese** do Creative Director abaixo. Evidências (folhas de quadros) em `/tmp/claude-0/s/748292194660/scratchpad/review/` (fora do repo).

## Notas

| Peça | Nielsen (aplicáveis, /20) | Veredito | Decisão |
|---|---|---|---|
| Motion vertical v01 | **9/20 — Ruim** | Conceito próprio, execução genérica; sistema de layout quebrado | **Refazer** (v02) |
| Carrossel v03 | 15/20 — Bom | Peça mais madura; específica da marca | Corrigir (v04) |
| Motion horizontal v03 | 12/20 — Aceitável | Anel persistente conta a história; meio denso | Corrigir (v04) |

## Causa raiz do "desalinhado" (vertical)

A `zona_segura_vertical` (x 120–888, y 288–1248, direita 780 abaixo de y 840) foi usada como **caixa para centralizar** objetos: eixo x 470, 70 px à esquerda do centro real da tela (540). Além disso, texto alinhado à esquerda em x 120 e objetos centrados em 470 → dois sistemas sem eixo comum; e, na prática, **cinco eixos** diferentes em 45 s (470, 450, 540, ≈384, 120). A faixa y 1250–1920 ficou vazia em todos os quadros (35% da tela).

**Regra corrigida:** a zona segura é **limite**, não caixa de composição. O eixo de composição é o **centro do canvas (x 540)**, com margens simétricas que já livram o trilho de ações (x ≥ 940).

## Sistema de layout do vertical v02 (decisão do CD, a partir da Assessment A)

Zonas cobertas pela interface (HIPÓTESE, conferir nos gabaritos oficiais): topo y 0–250; trilho de ações x ≥ 940, y ≈ 860–1600; legenda/conta/áudio y ≈ 1460–1800; barra y 1800–1920.

- **Eixo único:** x 540 para tudo (objetos, cartelas, rótulos, botões, logo, CTA).
- **Margens:** 150 / 150 simétricas (área viva x 150–930).
- **Faixa de texto:** y 300–590, cartela **centrada**, 88 px (destaque 104 px), `text-wrap: balance`, no máximo 3 linhas (ideal 2).
- **Gap** texto → palco: 80 px.
- **Palco:** y 640–1300, centro óptico (540, 970).
- **Faixa suave:** y 1300–1460 só atmosfera; nada de texto abaixo de y 1300, exceto o indicador de etapas (abaixo).
- **Ritmo:** base 8; 16 / 24 / 40 / 80 / 120; rótulo a 20 px do objeto; 40 px entre grupos.

**Escala de componentes** (canvas; celular ≈ ×0,36):

| Componente | Tamanhos | Regras |
|---|---|---|
| Você | 160 (herói) · 112 (coadjuvante) | rótulo "Você" 52 px teal **abaixo**; **sem "PESSOA" mono** |
| Bloco de agente | 240 (diretor como assunto) · 160 (agente assunto) · 112 (em grupo) | raio 0,27 × lado; borda 3 px; glifo 0,55 × lado; traço do glifo 4 px renderizado |
| Peça (papel) | 320×400 (herói) · 220×275 (coadjuvante) · 160×200 (mínimo) | raio 0,08 × largura; **a mesma peça** do começo ao fim |
| Balão | largura 680, texto 48 px, raio 28 | cauda no eixo |
| Mini-balão (pergunta/resposta) | ≥ 360×88, texto 40 px | `EXEMPLO ILUSTRATIVO` |
| Botão | 480×112, raio 56, texto 52 px, gap 24 | centrado em 540 |
| Rótulo | Inter 600 44 px + subtítulo 36 px | **sempre abaixo** do objeto, centrado |
| Linhas | 4 px; tracejado `4 12` | conectores, laço, cantoneiras |
| Check | teal **só** na sua aprovação, 64 px, pousa **na peça** | o revisor usa selo **azul** "Revisado" |

Estados inativos por **cor** sólida (≥ 3:1 em texto grande), nunca por opacidade baixa.

## Estrutura de motion do vertical v02 (a partir da revisão de motion)

- **Trilho vertical fixo no eixo 540:** "Você" ancorado no topo do palco o filme inteiro (160 → 112 quando coadjuvante; nunca sai, nunca é substituído pelo diretor). Abaixo, uma **estação** que troca de conteúdo: Diretor → Equipe → Texto/Visual → Revisão → Decisão.
- **Regra de direção:** o pedido **desce** da pessoa para a estação; a peça **sobe** de volta para a pessoa. A correção usa a mesma regra em escala menor (desce até Criação e sobe).
- **Um objeto viajante** (balão → peça), uma curva (`power2.inOut`, 0,55–0,9 s), sem blur em objetos que se deslocam (blur ≤ 4 px só em entrada de texto).
- **Uma novidade por vez:** primeiro o objeto chega, depois a cartela; encadear em degraus de 0,25–0,35 s; stagger total ≤ 0,5 s.
- **Entrada de texto por linha** (stagger 0,1 s, 0,35 s, `power2.out`), não palavra a palavra.
- **Leitura medida com a frase completa:** 0,5 s + 0,3 s/palavra, + 1,5 s por objeto novo a decodificar.
- **Família de easing mantida:** entradas `expo.out` 0,5–0,8 s; saídas `power3.in` ≤ 0,35 s; deslocamentos `power2.inOut`.
- **Anel:** sai do vertical (aparições pontuais confundiam). O progresso vira um **indicador de 4 etapas** com nomes (Entender · Planejar · Criar · Revisar), discreto, abaixo do palco — substitui o sobretítulo "① Entender" (proibido pelo piso Impeccable).
- **Final = capa:** mesma pessoa, mesmo tamanho e posição, para o loop.

## Cenas do vertical v02 (o que cada tela precisa comunicar em < 3 s)

1. **Capa (quadro 0):** pergunta 104 px centrada; você (160) no palco; trilho descendo até o diretor.
2. **O pedido:** balão de 680 px nasce de você com `EXEMPLO ILUSTRATIVO`.
3. **O diretor recebe:** conector desce de você; o balão vira peça e desce pela linha até o diretor (240), que acende no contato. Rótulo "Diretor · agente de IA".
4. **Perguntas:** dois mini-balões **com texto** (ilustrativos) alternando no conector — pergunta do diretor ↑, resposta sua ↓.
5. **Equipe — versão motion da lâmina 3 do carrossel** (pedido do usuário): diretor no topo da estação; conectores descem para os **4 grupos**; em cada grupo surgem os **especialistas nomeados com a função curta** (mesmos textos aprovados da L3: Pesquisador "levanta os fatos", Estrategista "define mensagem, público e canal", Redator "escreve títulos, legendas e roteiros", Diretor de arte "define como a peça vai parecer", Designer, Diretor de vídeo, Artista 3D "quando a peça pede", Revisor "confere tudo e dá nota"). O diretor **distribui tarefas**: fatias do pedido partem do diretor para cada grupo, um grupo de cada vez. Depois o organograma completo fica parado o bastante para ser lido.
6. **Texto e visual ao mesmo tempo:** só os blocos da Criação ficam e viram dois cartões 320×400; depois se juntam em **uma** peça 320×400 (sem troca de proporção).
7. **Revisão e correção (uma tela, ≥ 5 s):** peça 320×400; o revisor (160) encostado age sobre ela (linha de leitura/lupa); checklist ao lado com ✓ ✓ e uma marca azul "ajustar" (sem vermelho); a peça desce até a Criação, a parte marcada é refeita visivelmente, a peça sobe; a marca vira ✓ e surge o selo azul "Revisado".
8. **Volta para você:** a peça sobe em linha reta até você; fio teal se desenha atrás.
9. **Você decide:** botões 480×112 centrados; no toque de "Aprovar" (anel de toque), o check teal pousa **na peça**.
10. **Publicar:** a mesma peça; "Publicar" com cadeado + "aguardando você".
11. **Final:** "A palavra final é sua." 104 px; você igual à capa.
12. **Assinatura:** logo 540 px centrado em x 270–810; CTA centrado abaixo.

## Carrossel v03 → v04 (correções)

- **C1 · P1** Corpo ~30 px e descrições da L3 ~26 px ficam 9–11 px no feed → corpo ≥ 34 px, descrições ≥ 30 px; cortar texto ou dividir a L3 se não couber.
- **C2 · P1** L5 ainda sobrecarregada (9 rótulos, 3 caminhos tracejados; "Não passou" e "Quem fez corrige" na mesma linha de base; seta do impasse sai de "quem fez" — QA V3-2) → fluxo vertical centrado de 3 nós (Peça → Revisor confere, nota ≥ 85 → Você) com **um** desvio lateral ("não passou → quem fez corrige, até 2 vezes"), retorno final como nota de texto; ≤ 5 rótulos; usar os blocos da Criação como "quem fez".
- **C3 · P2** L2: leque de 8 blocos sem nome, apertado à direita → 4 grupos nomeados equilibrados em torno do diretor.
- **C4 · P2** Rótulo da pessoa/diretor varia entre lâminas e entre peças → componente único de rótulo (abaixo, centrado; sem "PESSOA" mono; "Diretor · agente de IA").
- **C5 · P2** L8: dois checks (peça e pessoa) e pílula "Publicar" solta no canto → check teal só na peça; pílula logo abaixo da peça.
- **C6 · P3** L7: ilustrações em escalas diferentes → caixa de ilustração 180×180 nas duas regras.
- **C7 · P3** Capa: nós do anel vazios e balão invadindo o arco → numerar 1–4 discretamente; afastar o balão 40 px.
- **Detector (B):** brilho radial "spotlight" de cor de destaque atrás das lâminas 1, 2, 3, 4 e 8 (padrão saturado) → trocar por fundo liso ou luz neutra sem halo de destaque; L3 com hierarquia de tamanho achatada (< 1,25× entre papéis) → reforçar um degrau; L1 headline de frase inteira em tamanho display (aceitável numa capa de carrossel; avaliar).

## Motion horizontal v03 → v04 (correções)

- **H1 · P2** Quadro 0 só com a pessoa → pergunta composta no quadro 0.
- **H2 · P1** Sobretítulo "① Entender" → remover; progresso pelos nós do próprio anel (que já existem).
- **H3 · P1** "Aprovar/Pedir ajuste" longe da pessoa e da peça; "Publicar" num terceiro lugar → controles ancorados sob a pessoa/peça, no mesmo ponto, um substituindo o outro.
- **H4 · P1** Anel sobrecarregado nas fases 2–4 (≈ 15 elementos; blocos ~48 px) → grupos na posição angular do seu nó (a 40 px); só o grupo ativo mostra blocos; blocos ≥ 72 px.
- **H5 · P1** Revisão em miniatura (peça ~70 px, laço curto) → mesma linguagem da revisão do vertical (checklist, correção visível, selo azul "Revisado"), peça ≥ 160×200 durante a revisão.
- **H6 · P2** Dois checks / "usuário verificado" → check teal só na peça, na aprovação.
- **H7 · P3** Frase final centrada após 40 s de frases à esquerda → motivar a mudança (anel recua antes) ou manter à esquerda.
- **H8 · P3** Respiros verticais diferentes no anel → descer o conjunto ~15 px.
- **Motion:** cartões Texto/Visual atravessam o anel em ~0,2 s (23,4→23,6 s) → caminho por fora do anel, 0,8 s, `power2.inOut`, sem blur; separar empurrão de câmera (33,0–33,8 s) da viagem da peça (a partir de 33,6 s).
- **Persona Casey:** no celular o 16:9 vira uma faixa de ~220 px de altura — reforça a necessidade de blocos ≥ 72 px e menos elementos simultâneos.

## Detector (Assessment B) — resultado bruto

| Alvo | Resultado |
|---|---|
| `motion-vertical/index.html`, `motion-horizontal/index.html` | 0 achados (o detector não julga layout de vídeo) |
| `motion-*/compositions/assinatura.html` | `buried-raster` no logo → **falso positivo**: o logo começa em opacidade 0 e é animado para 1 (visível nos renders) |
| `carrossel-linkedin-v03/` | brilho radial de destaque (L1, 2, 3, 4, 8); hierarquia achatada (L3); headline de frase inteira em display (L1) |

## Perguntas provocativas (registradas)

1. Se o anel é a imagem própria da marca, o vertical não deveria usá-lo como palco o tempo todo? — **Decisão do CD:** no vertical, trilho vertical com a pessoa fixa + indicador de 4 etapas (o anel em 9:16 ficava pequeno ou sumia); o anel continua sendo a imagem do horizontal e do carrossel.
2. A revisão deve mostrar um erro concreto sendo pego e corrigido? — **Sim**, marcado como ilustrativo e sem vermelho.
3. "PESSOA" e "AGENTE DE IA" em mono explicam ou enfeitam? — **Saem** como rótulos mono; "Diretor · agente de IA" vira subtítulo em Inter.
