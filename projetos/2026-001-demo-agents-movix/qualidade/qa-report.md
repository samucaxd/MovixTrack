# Relatório de QA — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-08

Base lida: `estado.md`, `briefing/briefing.md`, `estrategia/research.md`, `estrategia/strategy.md`, `criacao/copy.md`, `criacao/roteiro-motion.md`, `criacao/creative-concept.md`, `criacao/art-direction.md`, `criacao/storyboard-motion-horizontal.md`, `production-plan.md`, `producao/recursos/LICENCAS.md`, `marca/logotipos/LEIAME.md`, `marca/brandbook/02-identidade-visual.md`. Fatos conferidos em `CLAUDE.md`, `documentacao/agentes.md`, `.claude/skills/orquestracao-criativa/SKILL.md` e `.claude/skills/controle-de-qualidade/SKILL.md`.
Specs: `ferramentas/formatos.json` com `verificado_em` 2026-12-08 (0 dias, dentro dos 90).
Inspeção visual: 8 PNGs lidos em tamanho real e reduzidos a 390 px de largura (celular); 30 quadros do MP4 (0; 1; 2,5; 4,5; 6; 7,5; 9,5; 10,5; 12,5; 14,5; 16; 17,5; 19,5; 21; 23; 24,5; 26,5; 28; 30; 31,5; 33,5; 35; 37,2; 38; 39,8; 40,6; 41,2; 42,5; 44; 45,9 s) mais 22,5 / 25,9 / 37,9 s, em tamanho real e reduzidos a 390 px. Quadros em `/tmp/claude-0/s/748292194660/scratchpad/qa-movix/` (descartáveis).

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1 · Carrossel PDF | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v01.pdf` | Sim | `node ferramentas/validar-midia.mjs … --formato linkedin-documento-retrato` → **APROVADO** (8 páginas, 1,227 MB, página 810×1013,04 pt; avisos: limites de tamanho e de páginas não verificados). `pdfinfo`: 8 páginas, não criptografado, PDF 1.4. `pdffonts`: nenhuma fonte (PDF rasterizado, risco já aceito no plano) |
| 1 · Lâminas PNG | `entrega/finais/carrossel-linkedin/slide-01…08.png` | Sim (8) | `--formato linkedin-imagem-retrato` → **APROVADO** nas 8 (1080×1350, PNG, 0,095–0,599 MB; avisos: dimensões de referência e limite de tamanho não verificado) |
| 2 · Motion | `entrega/finais/motion-horizontal/motion-horizontal-v01.mp4` | Sim | `--formato video-horizontal-1080p --sem-loudness` → **APROVADO** (1920×1080, H.264 High, yuv420p, 30 fps, 46,0 s, 1380 quadros, 13,9 MB; aviso: sem áudio, intencional). `ffprobe`: `moov` antes de `mdat` (faststart). `ffmpeg -f null`: decodifica sem erro. Idêntico ao render em `producao/renderizacoes/` (`cmp`). Sem quadro preto no início (0 s mostra a figura desfocada) nem no fim (logo parado) |
| 2 · Composição | `producao/arquivos-fonte/motion/motion-horizontal/` | Sim | `npx hyperframes@0.10.23 check` → **Check passed**: Lint 0 erros / 2 avisos (arquivo grande, timeline densa: aceitos no storyboard); Runtime, Layout (9 amostras), Motion: 0 problemas; Contraste 48/48 WCAG AA; Craft: `film_silent` (sem som por decisão). Relatório: `.hyperframes/artifacts/checks/ea1c71a0-…json` |
| 2 · Capa | `entrega/finais/motion-horizontal/motion-horizontal-capa-v01.png` | Sim | `--formato video-horizontal-1080p` → REPROVADO por extensão (o formato só aceita `.mp4`; não existe ID de imagem 16:9 no validador). `ffprobe`: PNG 1920×1080 — **dimensão correta**. Não é defeito da peça; ver problema 12 |
| + Legendas dos posts | `entrega/legendas/*.txt` | **Não** (só `.gitkeep`) | Texto existe em `criacao/copy.md`; o plano atribui a exportação ao Creative Director na etapa de entrega. Ver problema 11 |
| + `.srt` | — | Não aplicável | Decisão registrada (vídeo sem fala; todo texto já está na tela) |

Outras verificações:

- Logos: `cmp` confirma cópias byte a byte de `marca/logotipos/movix-track/logo-preto.png` e `icon-preto.png` no carrossel e no motion. Versão para fundo escuro (`-preto`) em todas as peças. Carrossel: 320 px (mín. 240) em x 96, base 1254; ícone 44 px nas internas. Motion: 640 px (mín. 360), centralizado, respiro ≥ 55 px, entrada só com opacidade, desfoque e escala uniforme (`assinatura.html` l. 56). Sem recoloração ou recorte.
- Fontes: `@font-face` "MX Display/Texto/Mono" sem `local()` (`criacao/tokens.css`); cópias do motion idênticas às de `producao/recursos/fontes/`; `LICENCA-OFL-1.1-Inter.txt` com texto integral da OFL 1.1 (preâmbulo, condições, término, isenção); `LICENCA-Apache-2.0.txt` integral (11 358 bytes) + copyright Debian da JetBrains Mono. Renderização visual compatível com Inter Display / Inter / JetBrains Mono.
- Iconsax: nenhuma ocorrência nos fontes (`grep -i iconsax` só no comentário de estilos); glifos próprios registrados em LICENCAS.md.
- GSAP 3.15.0 local, registrado com licença "Standard no charge" e link.
- Credenciais: varredura por `api key|token|secret|password|senha` sem ocorrências fora de tokens CSS.
- Nada foi publicado ou agendado.

### Critério central (público não técnico)

| Pergunta | Carrossel | Motion |
|---|---|---|
| (1) Quem faz parte da equipe | **Sim.** L2 (você → diretor → especialistas) e L3 (diretor + 4 grupos + 8 papéis com função em 1 linha) | **Parcial, por desenho.** Só os 4 grupos, sem cargos (decisão do roteiro: visão geral). Glifos de 44 px viram ~9 px no celular |
| (2) Ordem das etapas | **Sim.** L4: anel com 1 Entender → 2 Planejar → 3 Criar → 4 Revisar, setas no sentido certo; L5 detalha a revisão | **Sim.** Indicador fixo no canto (1→4) e o cartão percorrendo os nós |
| (3) O que a pessoa faz | **Sim.** L6: pedir, responder (no máximo 3 por vez), receber, aprovar ou pedir ajuste; publicar é outro pedido | **Parcial.** Pedir (balão) e aprovar (botões) claros; "responder" só implícito em "e pergunta o que falta." + pílulas minúsculas (~12 px a 1920) |
| (4) Nada sai sem ela · diretor é IA | **Sim.** L1, L6, L7, L8; diretor com `AGENTE DE IA` nas L2, L3, L4 e frase explícita na L2 | **Sim, com ressalva de leitura.** "Publicar? Só com sua autorização." e "A palavra final é sua." estão claros. Que o diretor é IA depende só do rótulo mono `AGENTE DE IA` (48 px → ~10 px no celular); a frase diz apenas "Um diretor recebe o pedido" |

Jargão: nenhum termo técnico nas peças (sem subagente, skill, pipeline, QA, briefing, nomes de ferramentas). "Agente de IA" é definido na L2 do carrossel; no motion é explicado por "Especialistas de IA, cada um com uma função."

### Fidelidade e fatos

- Carrossel: texto das 8 lâminas idêntico à `copy.md` (o microdetalhe opcional "etapa 1 · etapas 3 a 5…" foi omitido, opção prevista). Motion: 91 palavras do roteiro, literais, nos tempos do storyboard.
- Fatos conferidos com o repositório: 1 diretor + 8 especialistas em 4 grupos (L3 tem exatamente 2/2/3/1); só o diretor fala com a pessoa e escolhe quem participa; até 3 perguntas por rodada; texto e visual em paralelo; revisão obrigatória; nota mínima 85/100; erro grave (falha crítica) reprova mesmo com nota alta; até 2 rodadas e depois a decisão volta para a pessoa; nada publicado ou agendado sem autorização; regra de não inventar e marcar pendente. **Todos batem.**
- Ausentes, como devem estar: tempo, custo, volume, produtividade, "autônomo", "publica sozinho", clientes, fornecedor da tecnologia, taglines da Movix, menção ao produto.
- Texto de interface criado na produção: "DESLIZE", "PESSOA", "AGENTE(S) DE IA", "Você", "pede", "aprova", "Equipe de especialistas", "Publicar" (pílula sempre apagada), "PENDENTE", "Aprovar", "Pedir ajuste", "Texto", "Visual", números 1–4. Nenhum claim, número ou ação que o estúdio não faça.
- Exemplo de pedido marcado `EXEMPLO ILUSTRATIVO` no carrossel (L6, mono 28 px) e no motion (5,3–8,5 s, mono 48 px). Não há dados de demonstração.
- Ortografia e gramática: sem erros (crase em "Responda às perguntas", "à parte", "à peça pronta" corretas).

### Pontuação — Peça 1 · Carrossel LinkedIn (8 lâminas)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Cumpre os 4 critérios de sucesso com folga; 8 lâminas, PDF 4:5. Perde por ambiguidades de leitura na L5 (ordem do ciclo e impasse) e na L4 (linha dupla sem explicação) |
| Identidade da marca | 20 | 18 | Paleta e derivadas corretas, teal só para a pessoa, Inter Display/Inter/JetBrains Mono, logo oficial na versão certa, respiro e tamanho mínimo, sem taglines, nada de imaginário de rastreamento. Perde: voz ainda PROVISÓRIA e logo "Movix Track" numa peça sobre o estúdio (decisão revisável registrada) |
| Qualidade visual | 20 | 17 | Hierarquia limpa e consistente, contraste alto, bom respiro. L5: bloco "quem fez" vazio parece inacabado e a leitura espacial dos rótulos não segue a ordem do ciclo; L3 densa (9 papéis em 2 colunas, aceito), legível a 390 px; L4 com trecho duplo 3→4 que parece falha de traço |
| Qualidade da comunicação | 15 | 14 | Claro, sem jargão, CTA único, fatos corretos, sem erros. Leve tensão entre L4 ("participa no começo e no fim") e L5 ("a decisão volta para você" no impasse) |
| Qualidade técnica | 15 | 14 | Dimensões e páginas corretas, arquivos íntegros, fontes editáveis (HTML + `montar.mjs`). PDF rasterizado (texto não selecionável, sem fontes embutidas): risco aceito no plano, mas reduz acessibilidade |
| Adequação à plataforma | 5 | 5 | Documento 4:5 nativo do LinkedIn, texto dentro da zona segura, sem numeração desenhada (o leitor já mostra) |
| **Total** | **100** | **91** | |

### Pontuação — Peça 2 · Motion horizontal 16:9 (46 s, mudo)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 21 | Visão geral do pedido à aprovação em 46 s (≈ 45 s pedidos; +1 s aceito). Perde: "responder às perguntas" só implícito; ~4,8 s (21,8–26,6 s) sem frase explicativa, só "3 Criar" e os cartões "Texto"/"Visual"; o fato de o diretor ser IA não aparece em frase |
| Identidade da marca | 20 | 18 | Mesmo sistema do carrossel (anel, glifos, cores, fontes); logo oficial `-preto` a 640 px com respiro e entrada permitida; sem taglines; movimento sereno, sem loops nem efeitos de "IA". Perde pelos mesmos pontos de voz provisória e logo "Track" |
| Qualidade visual | 20 | 16 | Acabamento premium, câmera contínua, transições com causa, sem banding visível. Perde na leitura em celular: rótulos de 48 px ≈ 9,8 px, mono `PESSOA` 40 px ≈ 8 px, glifos dos blocos de 72 px ≈ 9 px; cena 3 cheia de elementos pequenos quando vista no feed |
| Qualidade da comunicação | 15 | 12 | Fatos corretos, sem claims, CTA único, ortografia correta. Cena 5 (o clímax: você decide, aprova, publicar só com autorização) concentra 3 ideias em 8 s; "E decide: [Aprovar] [Pedir ajuste]" fica 2,0 s (≈ 2,5 palavras/s, acima da meta de ~2 do briefing); "A única pessoa nesta história é você." tem ~2,5 s úteis após a entrada palavra a palavra (≈ 2,8 palavras/s) |
| Qualidade técnica | 15 | 15 | Specs corretas, faststart, decodificação limpa, 30 fps constantes, `check` sem erros, contraste 48/48, fontes do projeto, fonte editável e reprodutível; capa 1920×1080 |
| Adequação à plataforma | 5 | 4 | Funciona no mudo (texto na tela), 16:9 serve LinkedIn/YouTube/site. Só a versão com CTA do LinkedIn foi renderizada; para YouTube/site/apresentações a linha "Passo a passo completo no carrossel." não serve (versão sem CTA prevista no roteiro, não exportada) |
| **Total** | **100** | **86** | |

### Pontuação — Pacote

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 22 | Os dois formatos pedidos existem e se complementam (motion = visão geral; carrossel = consulta). Legendas `.txt` ainda não exportadas para `entrega/legendas/` |
| Identidade da marca | 20 | 18 | Sistema único e coerente nas duas peças; logo e fontes corretos; pendências de marca (Lufga, logo "Movix", Iconsax, voz) registradas |
| Qualidade visual | 20 | 16 | Média das peças; o carrossel é mais legível que o motion no celular |
| Qualidade da comunicação | 15 | 13 | Mensagem central idêntica e verdadeira nas duas peças; ritmo do motion apertado na cena 5 |
| Qualidade técnica | 15 | 15 | Todas as validações técnicas passaram; arquivos-fonte e licenças completos |
| Adequação à plataforma | 5 | 4 | Falta a versão sem CTA do motion para os destinos fora do LinkedIn |
| **Total** | **100** | **88** | |

### Falhas críticas

- [x] Nenhuma

Verificação das 10: (1) nenhum fato falso ou não confirmado; (2) sem erro em headline, CTA ou marca; (3) dimensões corretas, arquivos íntegros; (4) nenhum texto cortado nem fora da zona segura (o arco da L5 sai da lâmina por desenho e é gráfico); (5) todos os assets com licença registrada e textos integrais; (6) sem cópia de concorrente; (7) sem credenciais; (8) os dois entregáveis principais existem (as legendas `.txt` são exportação da etapa de entrega, com texto pronto na `copy.md`: ver item 11); (9) não há dados de demonstração; o exemplo está marcado; (10) nada publicado.

### Problemas encontrados

Nenhum problema é bloqueante para a aprovação deste ciclo. Os itens 1–6 são recomendados antes da entrega ao usuário. Se forem aplicados (v02), exigem o ciclo 2 de QA para checar correções e regressões.

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Bloqueante | Correção pedida |
|---|---|---|---|---|---|---|
| 1 | Carrossel | `slide-05.png`: rótulos do ciclo dispostos em "Confere" (topo), "Aponta o que corrigir" (esq.), "Confere de novo" (dir., y 950), "Quem fez corrige" (base, y 1096). Na leitura natural (cima→baixo, esq.→dir.) "Confere de novo" vem antes de "Quem fez corrige". O bloco "quem fez" (x 474–566, y 1052–1144) está vazio, sem glifo, e parece inacabado. A linha teal revisor → Você é a mesma para a entrega normal e para o impasse ("Não passou em duas rodadas?"), sem distinção visual | MÉDIA | graphic-designer | Não | Numerar ou ordenar os passos do ciclo na ordem de leitura (ex.: 1 Confere · 2 Aponta · 3 Quem fez corrige · 4 Confere de novo) ou reposicionar "Confere de novo" abaixo de "Quem fez corrige"; dar glifo genérico ou rótulo ao bloco "quem fez"; se couber, recuperar o tracejado teal do impasse previsto na art-direction §6 |
| 2 | Motion | Quadros 22,5 s e 25,9 s: nenhuma frase na tela; entre 21,8 e 26,6 s só aparecem "3 Criar" e, de 23,75 a 25,5 s, os rótulos "Texto" e "Visual". Para um leigo, os dois cartões não dizem que texto e visual são feitos ao mesmo tempo | MÉDIA | copywriter (frase) → motion-director (tempo) | Não | Incluir uma cartela curta no intervalo, ex.: "Texto e visual, ao mesmo tempo." (6 palavras; mesmo fato da L4 do carrossel), mantendo os rótulos |
| 3 | Motion | Cena 5 (33,0–41,0 s): três ideias em 8 s; "E decide:" + [Aprovar] [Pedir ajuste] em 2,0 s (storyboard: "no limite"); "A única pessoa nesta história é você." 7 palavras em 3,0 s, ~2,5 s úteis após a entrada palavra a palavra. É a mensagem principal do briefing (você decide; nada sai sem você) | MÉDIA | motion-director | Não | Dar +1 a 1,5 s à cena 5 (sobretudo a "E decide:" com os botões, ≥ 2,6 s), tirando tempo do vazio do item 2 ou da subida da cena 3, sem passar de ~47 s |
| 4 | Motion | Diretor = agente de IA só no rótulo mono `AGENTE DE IA` (48 px; ≈ 9,8 px com o vídeo a 390 px de largura no feed). A frase diz "Um diretor recebe o pedido" (8,75–11,4 s). É um dos pontos centrais do briefing e da estratégia | MÉDIA | copywriter | Não | Trocar a frase por "Um diretor de IA recebe o pedido" (6 palavras; 2,65 s em tela atende o mínimo de 2,3 s) ou equivalente aprovado pelo Creative Director |
| 5 | Motion | Leitura em celular (16:9 a 390 px, fator ≈ 0,2): rótulos de grupo e indicador de fase 48 px → ≈ 9,8 px; `PESSOA` mono 40 px → ≈ 8 px; glifos dos blocos de 72 px → ≈ 9 px (ilegíveis como ícone); pílulas de pergunta/resposta (10–14 s) quase invisíveis. As frases de 72–88 px (≈ 15–18 px) leem bem | BAIXA | motion-director | Não | Se houver v02: subir rótulos de grupo e indicador para 56–60 px e o mono para 44–48 px onde houver espaço; aumentar as pílulas da troca de perguntas. Alternativa futura de canal: versão 4:5 ou 1:1 para o feed móvel (decisão do Creative Director) |
| 6 | Motion | Só existe a versão com CTA "Passo a passo completo no carrossel." (43,6–46 s). O briefing e o plano listam YouTube, site e apresentações, onde o roteiro prevê a versão sem CTA | BAIXA | motion-director | Não | Renderizar `motion-horizontal-sem-cta-v01.mp4` (apagar `#a-cta` em `compositions/assinatura.html`, conforme o storyboard) e validar com o mesmo formato |
| 7 | Carrossel | `slide-04.png`: o trecho entre os nós 3 e 4 é desenhado como duas linhas paralelas (`montar.mjs`, índice `duplo`), sem os blocos Redator/Diretor de arte que a art-direction §6 previa. Sem rótulo, o leigo não entende como "paralelo"; parece falha de traço | BAIXA | graphic-designer | Não | Remover a linha dupla ou movê-la para o trecho 2→3 com dois mini-rótulos ("texto" · "visual") |
| 8 | Carrossel | `slide-04.png` "Você participa no começo e no fim" × `slide-05.png` "Não passou em duas rodadas? A decisão volta para você." O leitor pode achar que as duas frases se contradizem | BAIXA | copywriter | Não | Opcional: "Você participa no começo e no fim (e se a revisão empacar)." ou deixar como está; decisão do Creative Director |
| 9 | Carrossel | PDF rasterizado: `pdffonts` sem fontes, texto não selecionável nem lido por leitor de tela; página 810×1013,04 pt | BAIXA | graphic-designer | Não | Risco já aceito no plano. Se o exportador permitir, gerar PDF com texto vivo; senão, manter e registrar na entrega |
| 10 | Pacote | Logo da submarca **Movix Track** ("Track" lembra rastreamento) assina peças sobre o estúdio; o logo "Movix" sozinho está PENDENTE | BAIXA (risco de marca) | Creative Director → usuário | Não | Manter a decisão registrada e perguntar ao usuário na entrega; trocar quando houver logo "Movix" |
| 11 | Pacote | `entrega/legendas/` contém só `.gitkeep`; o plano prevê `entrega/legendas/*.txt` (legendas dos posts do carrossel e do motion). Texto revisado neste QA em `criacao/copy.md`: correto, sem claims, CTA único, links como `[LINK PENDENTE]` | MÉDIA | Creative Director (exportação literal da `copy.md`) | Não para o QA; **sim para a entrega** | Exportar as duas legendas sem reescrita antes de apresentar ao usuário |
| 12 | Ferramenta | `validar-midia.mjs` reprova a capa PNG no formato `video-horizontal-1080p` só pela extensão; não existe ID de imagem 16:9 (capa de vídeo horizontal) em `ferramentas/formatos.json` | BAIXA | Creative Director (ferramentas do estúdio) | Não | Criar um formato de imagem 1920×1080 (ex.: `video-horizontal-capa`) em `formatos.json` e `documentacao/formatos-redes-sociais.md` |

Observações sem correção pedida:

- Desvios aceitos pelo Creative Director (estado, 2026-12-08) conferidos e sem impacto negativo relevante: anel à direita no motion, blocos de 72 px, sem rótulo "Diretor Criativo" no motion, capa 96 px, L3 em 2 colunas, L4 sem "ETAPA n", L8 sem raios.
- `--traco-glifo` 3 px no `tokens.css` × 3,5 px usado (art-direction §5): divergência de documentação, não visível. Alinhar quando o art-director revisar os tokens.
- O `hyperframes check` deste ciclo gravou um novo relatório em `producao/arquivos-fonte/motion/motion-horizontal/.hyperframes/artifacts/checks/` (efeito da ferramenta, não edição da peça).

### Decisão

**APROVADO** — Carrossel **91/100**, Motion **86/100**, Pacote **88/100**, nenhuma falha crítica. Todas as validações técnicas passaram. Os fatos batem com o repositório e as licenças estão completas.

O motion passa perto do mínimo. Os itens 2, 3 e 4 (ritmo e clareza para leigos) e o item 1 do carrossel são as melhorias mais úteis, todas não bloqueantes. Se o Creative Director decidir aplicá-las (v02, sem sobrescrever a v01), é preciso abrir o ciclo 2 de QA (o último automático) para checar as correções e as regressões. Antes de apresentar ao usuário, é obrigatório exportar as legendas (item 11).

---

## Ciclo 2 — 2026-12-08 (último ciclo automático)

Escopo: reverificar o que mudou depois do ciclo 1 e checar regressões. Lidos: `criacao/copy.md` v02, `criacao/roteiro-motion.md` v02, `criacao/storyboard-motion-horizontal.md` v02, `entrega/legendas/`, `ferramentas/formatos.json` (novo `capa-video-horizontal`). Quadros extraídos em `/tmp/claude-0/s/748292194660/scratchpad/qa-movix/c2/` (descartáveis): 8,7 · 10,0 · 11,5 · 12,4 · 13,2 · 13,9 · 21,0 · 22,0 · 22,6 · 24,0 · 25,2 · 26,3 · 35,0 · 36,6 · 38,0 · 39,5 · 40,5 · 42,0 · 42,6 · 44,5 · 47,1 s e último quadro das duas versões, mais 8,3–8,75 s (v01 × v02) e reduções a 390 px.

Correção do próprio QA: no ciclo 1 (item 4) a frase "Um diretor de IA recebe o pedido" foi contada como 6 palavras. São **7**. O copywriter e o motion-director usaram a contagem certa: mínimo de 2,6 s, e a frase fica 3,0 s na tela.

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| Carrossel v02 (PDF) | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v02.pdf` | Sim | `validar-midia.mjs --formato linkedin-documento-retrato` → **APROVADO** (8 páginas, 1,228 MB, 810×1013,04 pt). Páginas 4 e 5 rasterizadas e comparadas com os PNGs: diferença média 1,3 e 1,1 (iguais à v02), contra 3,0 e 7,2 em relação à v01 |
| Carrossel v02 (PNG) | `entrega/finais/carrossel-linkedin/slide-01…08.png` | Sim (8) | `--formato linkedin-imagem-retrato` → **APROVADO** nas 8 (1080×1350). `cmp` com `v01/`: só as lâminas 4 e 5 mudaram; 1–3 e 6–8 são idênticas byte a byte (sem regressão) |
| Carrossel v01 preservado | `carrossel-linkedin-v01.pdf` + `v01/slide-01…08.png`; fonte em `producao/arquivos-fonte/design/carrossel-linkedin/` (a v02 em `…/carrossel-linkedin-v02/`) | Sim | Preservado |
| Motion v02 (LinkedIn) | `entrega/finais/motion-horizontal/motion-horizontal-v02.mp4` | Sim | `--formato video-horizontal-1080p --sem-loudness` → **APROVADO** (1920×1080, H.264 High, yuv420p, 30 fps, 47,2 s, 1416 quadros, 14,4 MB; aviso: sem áudio, intencional). Faststart ok; `ffmpeg -f null` decodifica sem erro |
| Motion v02 sem CTA | `entrega/finais/motion-horizontal/motion-horizontal-v02-sem-cta.mp4` | Sim | Idem → **APROVADO** (47,2 s, 14,3 MB). Faststart ok; decodifica sem erro. Último quadro: só o logo, sem a linha do carrossel |
| Capas | `motion-horizontal-capa-v01.png`, `motion-horizontal-capa-v02.png` | Sim | `--formato capa-video-horizontal` → **APROVADO** as duas (1920×1080 PNG) |
| Composição | `producao/arquivos-fonte/motion/motion-horizontal/` (v01 preservada em `_versoes/motion-horizontal-v01/`) | Sim | `npx hyperframes@0.10.23 check` → **Check passed**. Lint: 0 erros e 2 avisos (já aceitos). Runtime, Layout e Motion: 0 problemas. Contraste: 2 avisos nos números "1" e "2" dos nós a 1,5:1 em t = 34,09 s, quando o anel recua a 28% de propósito na cena 5 (o mesmo recuo existia na v01; a diferença é o instante amostrado). Craft: `film_silent` (sem som por decisão) |
| Legendas | `entrega/legendas/carrossel-linkedin.txt`, `motion-linkedin.txt`, `LEIAME.md` | Sim | Comparação por script: `carrossel-linkedin.txt` é **idêntico** ao bloco da legenda do carrossel na `copy.md`. `motion-linkedin.txt` é **idêntico** ao bloco da legenda do motion + "--- Primeiro comentário ---" + o bloco do primeiro comentário. `[LINK PENDENTE]` mantido, sem URL inventada |

### Status das correções do ciclo 1

| # | Correção pedida | Status | Evidência |
|---|---|---|---|
| 1 | L5: ordem do ciclo, bloco "quem fez", impasse | **Corrigido** | `slide-05.png` v02: leitura de cima para baixo em ordem (peça → Confere → Aponta o que corrigir → Quem fez corrige → Confere de novo), com setas tracejadas no sentido certo; o bloco "quem fez" tem glifo. O impasse continua sem desenho próprio (escolha do designer). O texto de apoio já explica o caso, e a L4 v02 o anuncia: aceitável |
| 2 | Motion: frase na fase Criar | **Corrigido** | "Texto e visual, ao mesmo tempo." de 22,3 a 25,9 s (quadros 22,6 / 24,0 / 25,2 s), acima dos cartões, sem sobreposição. O vazio sem frase caiu de ~4,8 s para ~0,7 s (25,9–26,6 s, transição para a revisão) |
| 3 | Motion: tempo de "E decide" | **Corrigido** | De 36,5 a 39,7 s (3,2 s; mínimo 2,0 s): toque em Aprovar visível em 38,0 s e selo na figura em 39,5 s. "Publicar? Só com sua autorização." de 39,85 a 42,2 s (2,35 s) |
| 4 | Motion: diretor de IA em frase | **Corrigido** | "Um diretor de IA recebe o pedido" de 8,6 a 11,6 s (quadros 10,0 e 11,5 s), mais o rótulo `AGENTE DE IA` |
| 5 | Motion: legibilidade no celular | **Corrigido** | Indicador 60 px, grupos 56 px, `PESSOA` 48 px, `AGENTE DE IA` 52 px. A 390 px de largura, rótulos e indicador leem bem (≈ 11–12 px). Os glifos dos blocos de 72 px continuam pequenos (≈ 9 px), mas não carregam texto essencial |
| 6 | Motion sem CTA | **Corrigido** | `motion-horizontal-v02-sem-cta.mp4` validado; o CTA virou variável de composição (`cta`) |
| 7 | L4: linha dupla | **Corrigido** | `slide-04.png` v02: anel com traço simples, setas no sentido horário mantidas |
| 8 | L4 × L5 (impasse) | **Corrigido** | L4 v02: "Você participa no começo, no fim e num impasse." Igual à `copy.md` v02 (22 palavras) |
| 9 | PDF rasterizado | **Não corrigido (pendência aceita)** | `pdffonts` continua sem fontes. Vai como pendência da entrega |
| 10 | Logo Movix Track sobre o estúdio | **Não corrigido (decisão do usuário)** | O Creative Director vai perguntar na entrega |
| 11 | Legendas `.txt` | **Corrigido** | Ver tabela acima: fiéis à copy |
| 12 | Formato de capa 16:9 no validador | **Corrigido** | `capa-video-horizontal` em `formatos.json`; as duas capas foram aprovadas |

### Fidelidade, leitura e regressões

- **Roteiro v02 × vídeo:** as 99 palavras do roteiro (93 na versão sem CTA) aparecem literais. Tempos conferidos no storyboard v02 e nos quadros: diretor 8,6–11,6 s, "e pergunta o que falta." 11,7–14,0 s (pílulas de pergunta e resposta visíveis em 12,4 e 13,2 s), "Texto e visual…" 22,3–25,9 s, "E decide" 36,5–39,7 s, assinatura 42,5–47,2 s (logo e CTA parados ≥ 2 s no fim).
- **Leitura:** média de 99 palavras em 47,2 s ≈ 2,1 palavras/s. Todas as cartelas atendem a regra do storyboard (0,5 s + 0,3 s por palavra). As mais densas são as de 7 palavras ("Um diretor de IA…", "A única pessoa…"), com ≈ 2,3 palavras/s em tela, abaixo do teto de 3. "E decide" agora tem folga (≈ 1,6 palavra/s).
- **Duração:** 47,2 s (+1,2 s sobre o roteiro). Dentro do limite de ~48 s autorizado pelo Creative Director e registrado no storyboard. O roteiro v02 ainda mostra as cenas 5–6 em 0:33–0:46 e o total de ~46 s (tempos indicativos; divergência só de documento).
- **Sem regressões nas peças:** lâminas 1–3 e 6–8 idênticas; cenas 1, 4 e 6 do motion iguais às da v01, só deslocadas no tempo; marca, logo (`logo-preto.png`, 640 px, respiro) e fontes sem alteração; nenhum texto novo de interface; nenhum claim, número ou termo técnico novo; os dois MP4 são iguais até a assinatura.
- **Achado que já existia na v01 (não é regressão):** entre ≈ 8,5 e 8,75 s, a marca `EXEMPLO ILUSTRATIVO` sai alguns quadros antes do balão "Quero um post de boas-vindas.", que continua legível enquanto viaja até o diretor (comparação v01 × v02 nos quadros 8,3 / 8,5 / 8,6 / 8,75 s). São ~0,25 s, em movimento e com desfoque: não é falha crítica (o exemplo fica marcado durante os 3,1 s de leitura), mas o ideal é a marca sair junto com o balão.
- **Documento:** `copy.md` (lâmina 8, "Assinatura") e `roteiro-motion.md` (cena 6) dizem "`logo-branco.png` em fundo escuro, `logo-preto.png` em fundo claro". É o inverso do `marca/logotipos/LEIAME.md`. As peças usam a versão certa (`logo-preto.png` no fundo escuro); o erro está só no texto de referência, e já existia no ciclo 1.

### Pontuação — Peça 1 · Carrossel v02

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os 4 critérios de sucesso estão claros; L4 e L5 resolveram as ambiguidades de leitura |
| Identidade da marca | 20 | 18 | Sem mudança: voz PROVISÓRIA e logo "Movix Track" sobre o estúdio (decisão do usuário pendente) |
| Qualidade visual | 20 | 18 | L5 limpa e em ordem; L4 sem o traço que parecia falha. Ressalva leve: o glifo de imagem no "quem fez" sugere só o designer, quando quem corrige pode ser qualquer especialista |
| Qualidade da comunicação | 15 | 14 | A L4 agora anuncia o impasse; sem erros; CTA único |
| Qualidade técnica | 15 | 14 | Arquivos válidos e v01 preservada; PDF ainda rasterizado (pendência aceita) |
| Adequação à plataforma | 5 | 5 | Sem mudança |
| **Total** | **100** | **93** | Ciclo 1: 91 |

### Pontuação — Peça 2 · Motion v02 (com e sem CTA)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Diretor de IA dito em frase, paralelismo explicado, decisão com tempo. "Responder às perguntas" continua implícito (o vídeo é a visão geral e o carrossel detalha). 47,2 s, autorizado |
| Identidade da marca | 20 | 18 | Sem mudança |
| Qualidade visual | 20 | 17 | Rótulos legíveis no celular; composição da fase Criar sem sobreposição. Ressalvas: glifos de 72 px pequenos no celular; marca do exemplo sai ~0,25 s antes do balão |
| Qualidade da comunicação | 15 | 14 | Ritmo ≈ 2,1 palavras/s; clímax com tempo; sem erros nem claims |
| Qualidade técnica | 15 | 15 | As duas versões válidas e íntegras; `check` aprovado; fonte da v01 preservada |
| Adequação à plataforma | 5 | 5 | Versão com CTA para o LinkedIn e sem CTA para YouTube/site/apresentações; capas validadas |
| **Total** | **100** | **92** | Ciclo 1: 86 |

### Pontuação — Pacote

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Todos os entregáveis existem: carrossel, motion em duas versões, capas e legendas |
| Identidade da marca | 20 | 18 | Sistema coerente; pendências de marca do usuário (logo "Movix", Lufga, Iconsax, voz) |
| Qualidade visual | 20 | 17 | Média das peças |
| Qualidade da comunicação | 15 | 14 | Mensagem igual e verdadeira nas peças e nas legendas |
| Qualidade técnica | 15 | 14 | Tudo validado; PDF rasterizado pendente |
| Adequação à plataforma | 5 | 5 | Versões por destino entregues |
| **Total** | **100** | **92** | Ciclo 1: 88 |

### Falhas críticas

- [x] Nenhuma

As 10 foram reverificadas: nenhum fato novo; nenhum erro de português; dimensões certas; nada cortado; nenhum asset novo; sem cópia; sem credenciais; nenhum entregável faltando (legendas agora presentes); sem dados de demonstração; nada publicado.

### Problemas restantes (nenhum bloqueante)

| # | Peça | Evidência | Severidade | Agente responsável | Bloqueante | Correção sugerida |
|---|---|---|---|---|---|---|
| C2-1 | Carrossel | PDF rasterizado (`pdffonts` vazio): texto não selecionável nem lido por leitor de tela (= item 9) | BAIXA | graphic-designer | Não | Pendência da entrega; resolver numa versão futura, se o exportador permitir |
| C2-2 | Pacote | Logo Movix Track ("Track") assinando peças sobre o estúdio (= item 10) | BAIXA (risco de marca) | Creative Director → usuário | Não | Perguntar ao usuário na entrega |
| C2-3 | Motion | 8,5–8,75 s: `EXEMPLO ILUSTRATIVO` some ~0,25 s antes do balão do exemplo (já existia na v01) | BAIXA | motion-director | Não | Numa versão futura, tirar a marca junto com o balão (mesma saída) |
| C2-4 | Documentos | `copy.md` (L8) e `roteiro-motion.md` (cena 6) trocam o uso do logo ("`logo-branco` em fundo escuro"), ao contrário do `marca/logotipos/LEIAME.md`; as peças estão certas | BAIXA | copywriter | Não | Corrigir o texto de referência para "`logo-preto.png` em fundo escuro" |
| C2-5 | Documentos | `roteiro-motion.md` v02 mantém as cenas 5–6 em 0:33–0:46 e o total de ~46 s; o vídeo tem 47,2 s (storyboard v02 documenta) | BAIXA | copywriter | Não | Alinhar os tempos indicativos do roteiro com o storyboard v02 |
| C2-6 | Carrossel | L5: o glifo "designer" no bloco "quem fez" particulariza quem corrige | BAIXA | graphic-designer | Não | Opcional: glifo neutro (bloco de agente genérico) |

### Decisão

**APROVADO** — Carrossel **93/100**, Motion **92/100**, Pacote **92/100**, nenhuma falha crítica. As correções de 1 a 8, 11 e 12 foram verificadas. As peças não regrediram. Os únicos problemas encontrados são documentais ou de acabamento de baixa severidade. Este foi o último ciclo automático: os itens restantes seguem como pendências da entrega e não abrem novo ciclo.

Pendências que seguem para a entrega (relatório de entrega do Creative Director):

1. Logo "Movix Track" sobre o estúdio: confirmar com o usuário ou aguardar o logo "Movix" (C2-2).
2. PDF rasterizado (texto não selecionável): registrar como limitação conhecida (C2-1).
3. Voz da marca PROVISÓRIA: toda a copy é RECOMENDAÇÃO (não aprovada) até o usuário aprovar.
4. Lufga (substituta Inter Display), Iconsax (glifos próprios) e SVG do logo: PENDENTES do usuário.
5. Link do carrossel para o primeiro comentário do motion: `[LINK PENDENTE]`. Quem publica (página ou perfil pessoal): HIPÓTESE.
6. Ajustes de baixa severidade opcionais: C2-3, C2-4, C2-5, C2-6.
7. Nada foi publicado ou agendado. Publicar exige pedido explícito do usuário.

---

## Rodada v03 — ciclo 1 — 2026-12-09

Escopo: pedidos do usuário na rodada v03. No carrossel: (a) tirar o CTA de comentário da L8, (b) refazer o desenho da L5, (c) usar um pedido realista na L6. No motion horizontal: melhorar espaçamento e visibilidade. Novo: motion vertical didático, que aproveite a tela sem apertar conteúdo, para um público não técnico.

Lidos: `estado.md` (histórico da v03 e decisões do CD), `briefing/briefing.md`, `criacao/copy.md` v03, `criacao/roteiro-motion.md` v03, `criacao/roteiro-motion-vertical.md` v01, `criacao/art-direction.md` (§14), `criacao/storyboard-motion-horizontal.md` (adendo v03), `criacao/storyboard-motion-vertical.md`, `producao/recursos/LICENCAS.md` e os ciclos 1 e 2 deste relatório. Também conferi as fontes das composições (`motion-horizontal/compositions/circuito.html`, `motion-vertical/compositions/historia.html`, `index.html`) para tirar tempos e tamanhos reais.

Specs: `ferramentas/formatos.json`, `verificado_em` 2026-12-08 (1 dia, dentro dos 90). Zona segura vertical: x 120–888, y 288–1248; abaixo de y 840, x ≤ 780.

Inspeção visual (arquivos descartáveis em `/tmp/claude-0/s/748292194660/scratchpad/qa-v03/`):
- Carrossel: as 8 lâminas v03 em tamanho real. L5, L6 e L8 lado a lado com a v02 e reduzidas a 390 px. Páginas do PDF rasterizadas e comparadas com os PNGs.
- Horizontal v03: 26 quadros (0; 2; 4,5; 6; 7,5; 9,0; 9,6; 11; 13,2; 16; 17,5; 19; 20; 21,5; 23; 24,5; 26,5; 28; 29; 31; 35; 38,5; 41; 43,5; 46,5; 47,1 s) e o último quadro da versão sem CTA. Comparação com a v02 em 24,5, 28 e 38,5 s. Reduções a 390 px.
- Vertical v01: 20 quadros, um por tela (0; 2,5; 5; 7; 9,3; 10,8; 13,3; 15,9; 18,8; 22,3; 25,3; 28; 31,2; 34; 35,4; 37,4; 40; 43,5; 44,95 s, mais o fim da versão sem CTA), com a zona segura desenhada por cima. Reduções a 390 px. Varredura automática de 180 quadros (4 por segundo) procurando pixel claro fora da zona segura.

### Entregáveis verificados (comando → resultado)

| Peça | Arquivo | Validação |
|---|---|---|
| Carrossel v03 (PDF) | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v03.pdf` | `validar-midia.mjs --formato linkedin-documento-retrato` → **APROVADO** (8 páginas; 1,275 MB; 810×1013,04 pt). `pdfinfo`: PDF 1.4, sem criptografia. `pdffonts`: nenhuma fonte (continua rasterizado). Páginas × PNGs: diferença média de 0,95 a 2,02, o que indica conteúdo igual |
| Carrossel v03 (PNG) | `slide-01…08.png` (raiz) | `--formato linkedin-imagem-retrato` → **APROVADO** nas 8 (1080×1350). `cmp` com `v02/`: só a **5, a 6 e a 8** mudaram; 1–4 e 7 são idênticas byte a byte, sem regressão. v01 e v02 preservadas (`v01/`, `v02/` e os dois PDFs) |
| Horizontal v03 | `motion-horizontal/motion-horizontal-v03.mp4` | `--formato video-horizontal-1080p --sem-loudness` → **APROVADO** (1920×1080; H.264 High; yuv420p; 30 fps; 47,2 s; 1416 quadros; 14,1 MB; aviso de vídeo sem áudio, intencional). `moov` antes de `mdat`; `ffmpeg -f null` decodifica sem erro |
| Horizontal v03 sem CTA | `motion-horizontal-v03-sem-cta.mp4` | Mesmo formato → **APROVADO** (47,2 s; 14,0 MB); faststart; decodifica sem erro. O último quadro tem só o logo |
| Capa horizontal v03 | `motion-horizontal-capa-v03.png` | `--formato capa-video-horizontal` → **APROVADO** (1920×1080) |
| Vertical v01 (LinkedIn) | `motion-vertical/motion-vertical-v01.mp4` | `--formato linkedin-video-vertical`, `instagram-reels` e `tiktok-video` (`--sem-loudness`) → **APROVADO** nos 3 (1080×1920; H.264 High; yuv420p; 30 fps; 45,0 s; 1350 quadros; 10,5 MB). Faststart; decodifica sem erro |
| Vertical v01 sem CTA | `motion-vertical-v01-sem-cta.mp4` | Os mesmos 3 formatos → **APROVADO** (45,0 s; 10,4 MB). Faststart; decodifica sem erro |
| Capa vertical | `motion-vertical-capa-v01.png` | `--formato tiktok-capa` → **APROVADO** (1080×1920). Igual ao quadro 0 do vídeo (diferença média 1,49) |
| Composição horizontal | `producao/arquivos-fonte/motion/motion-horizontal/` (v01 e v02 em `_versoes/`) | `npx hyperframes@0.10.23 check` → **Check passed**. Lint: 0 erros, 2 avisos (arquivo grande e trilha densa, já aceitos). Runtime, Layout (9 amostras) e Motion: 0. Contraste: 3 avisos nos números 1, 2 e 4 dos nós (1,5:1 em t = 34,09 s), por causa do recuo proposital a 28% na cena 5, igual à v02. Craft: `film_silent` |
| Composição vertical | `producao/arquivos-fonte/motion/motion-vertical/` | `npx hyperframes@0.10.23 check` → **Check passed**. Lint: 0 erros, 2 avisos (arquivo grande e trilha densa). Runtime, Layout (9 amostras) e Motion: 0. **Contraste: 29/29 AA.** Craft: `film_silent` e `text_below_floor` (`EXEMPLO ILUSTRATIVO` chega a 6 px por 0,5 s em t = 9,375 s, enquanto o balão inteiro encolhe até virar o cartão; é transição, não leitura; ver V3-8) |
| Estúdio | — | `node ferramentas/validar-estudio.mjs` → **0 erros, 1 aviso** (Blender não instalado; não se aplica) |
| Zona segura vertical | `motion-vertical-v01.mp4` | Varredura dos 180 quadros (luminância > 70 fora de x 120–888 / y 288–1248 / x ≤ 780 abaixo de y 840): **0 quadros com conteúdo fora da zona**. O conteúdo ocupa de x 120 a 859 e de y 296 a 1240 |

Assets do vertical: fontes e textos de licença, `logo-preto.png` e os 13 glifos são cópias exatas, conferidas com `cmp`, de `producao/recursos/` e `marca/logotipos/movix-track/`. `local()` só aparece em comentários. GSAP 3.15.0 fica local (`package.json`). Nenhuma credencial nos fontes (o "token" encontrado está em código minificado de preview gerado pela ferramenta). `corrige.svg` só é usado na L5, registrado em LICENCAS.md. Nada foi publicado nem agendado.

### Os pedidos do usuário foram atendidos?

| Pedido | Atendido | Evidência |
|---|---|---|
| (a) L8 sem a frase de comentário | **Sim** | Em `slide-08.png` v03 a linha "Que parte você quer ver em detalhe? Conte nos comentários." sumiu. O título subiu para 104 px ("A palavra / final é **sua**.") e o anel cresceu (raio 200). Não há buraco: o apoio fica em y ~1000–1100 e o logo em y 1199–1254. A pergunta continua só na legenda do post (decisão do CD; `entrega/legendas/carrossel-linkedin.txt` é idêntico à `copy.md`) |
| (b) L5 menos confusa | **Sim** | `slide-05.png` v03 virou um fluxograma de cima para baixo: A peça → Revisor confere e dá nota → **Passou** (85 ou mais, sem erro grave) → Você. O laço à direita traz Não passou → Quem fez corrige → Confere de novo, com "até 2 rodadas" dentro. Uma saída teal tracejada leva a "Ainda não passou? Você decide.". Toda seta tem rótulo e ponta no destino, nenhuma linha cruza outra, e "85" e "2" agora aparecem no desenho. "Erro grave reprova…" foi para o cabeçalho. O glifo novo `corrige` (folha + caneta) entrou no lugar do glifo de imagem (resolve C2-6). A 390 px, o menor texto tem ≈ 10,8 px. Ressalva de lógica na saída do impasse: V3-2 |
| (c) L6 com prompt realista | **Sim** | Balão de 768 px com o texto: "Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta." É literal da `copy.md` v03 (24 palavras, 4 linhas, Inter 500 28 px). O selo `EXEMPLO ILUSTRATIVO` fica **dentro** do balão (mono 28 px, #3F5482 sobre papel, 6,98:1; ≈ 10 px no celular). O ritmo dos passos 2–5 ficou uniforme e a pílula "Publicar" foi para a linha do passo 5 |
| Horizontal: espaçamento e visibilidade | **Sim** | Comparação v02 × v03 nos mesmos tempos. Os blocos de agente passaram de 72 para 104 px, e os glifos agora se reconhecem a 390 px. O anel cresceu (raio 280). Os grupos estão separados: Estratégia à direita do nó 2, Criação e Produção abaixo do nó 3, Qualidade fora do anel. "Você · PESSOA" foi para cima da figura e não cai mais sobre o anel. Indicador com 64 px e números dos nós com 44 px. A coluna de texto encostou na margem (x 96) e as frases cresceram para 80 px. O balão tem texto de 44 px com o selo dentro, e o selo agora sai junto com o balão (**C2-3 resolvido**). Duração mantida em 47,2 s |
| Vertical novo: didático, intuitivo, espaço bem usado, sem apertar | **Sim** | São 14 telas com uma ideia cada, sempre com a frase em cima e o objeto embaixo. O texto é igual ao horizontal. A pessoa aparece no mesmo lugar na abertura, na volta e no fim (laço). Escala grande: cartela 80 px, destaque 96, balão 48, rótulos 52, mono 44, diretor ≈ 220 px na tela 2b, botões empilhados. Tudo dentro da zona segura e ocupando quase toda a largura útil. A faixa de baixo (y > 1248) fica vazia de propósito, para a interface da rede. Pontos de acabamento: V3-6 e V3-7 |

### Coerência do exemplo de pedido entre as 3 peças

| Peça | Texto | Selo | Legível? |
|---|---|---|---|
| Carrossel L6 | "Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta." | `EXEMPLO ILUSTRATIVO` dentro do balão, mono 28 px | Sim (≈ 10 px no celular, 6,98:1) |
| Horizontal | "Quero um carrossel do / Movix Track no Instagram. / Até sexta." (5,2–9,3 s) | Dentro do balão, mono 40 px no mundo (≈ 46 px na tela em C2); entra em 5,5 s e sai com o balão | Sim (≈ 9 px em caixa alta no feed 16:9; o menor texto do vídeo, mas nítido) |
| Vertical | "Quero um carrossel / do Movix Track / no Instagram. / Até sexta." (4,7–9,0 s) | Dentro do balão, mono 32 px | Sim (≈ 11,5 px no celular) |

O pedido é o mesmo, encurtado nos motions como o CD decidiu, e tem selo nas três peças.

**Afirmações:** as únicas funções citadas são localização, rotas e bloqueio, e "num só lugar" equivale a "gestão em um único lugar". Todas estão na lista que o usuário enviou (briefing §2: "localização, histórico, rotas, comandos, bloqueio/desbloqueio e gestão em um único lugar"). Não há número, promessa de resultado, cliente, "rastreador" ou comparação. Canal, público ("quem tem carro"), tom e prazo fazem parte da ilustração e estão registrados assim na `copy.md`. O exemplo não afirma nada além das funções confirmadas.

### Leitura (tempos medidos nas composições)

Regra: 0,5 s + 0,3 s por palavra; mínimo de 2 s; balão com selo, 4,1 s.

- **Horizontal v03** (`circuito.html`): balão 5,2–9,3 s = **4,1 s** (no mínimo; o texto fica legível a partir de ~5,4 s, por causa da entrada `expo.out`, e ainda se lê no começo da viagem, até ~9,5 s). Diretor de IA 9,4–12,4 (3,0 / mín. 2,6). Pergunta 12,5–14,8 (2,3 / 2,0). "Ele escolhe" 15,15–17,55 (2,4 / 2,0; o 0,8 s que o balão ganhou saiu daqui, como o roteiro recomendou). Especialistas 17,8–21,85 (4,05 / 2,9). Texto e visual 22,3–25,9 (3,6 / 2,3). Revisor 26,6–29,4 (2,8). Corrige 29,55–32,95 (3,4). Única pessoa 33,4–36,5 (3,1 / 2,6). E decide 36,5–39,7 (3,2). Publicar 39,85–42,2 (2,35). Palavra final 42,5–44,7 (2,2). CTA 44,8–47,2, com 2,0 s parado. Todas as cartelas atingem o mínimo. São 104 palavras em 47,2 s, ≈ 2,2 palavras/s.
- **Vertical v01** (`historia.html`): abertura 0–4,5 s, composta já no quadro 0 (decisão do CD). Balão 4,7–9,0 = **4,3 s** (mín. 4,1). Diretor 9,1–12,0 (2,9 / 2,6). Pergunta 12,1–14,45 (2,35). Escolhe 14,6–16,95 (2,35). Especialistas 17,1–20,45 (3,35 / 2,9). Texto e visual 20,6–23,95 (3,35 / 2,9 com os rótulos). Revisor 24,2–26,45 (2,25 / 2,0). Corrige 26,6–29,45 (2,85). Única pessoa 29,6–32,85 (3,25 / 2,6). E decide 32,9–36,15 (3,25). Publicar 36,2–38,65 (2,45). Palavra final 38,8–41,35 (2,55). CTA 41,6–45,0 (3,4), com o logo parado desde ~43 s. Todas atingem o mínimo. As menores folgas são as do roteiro, telas 2a e 4a (+0,2 s e +0,25 s). São 104 palavras em 45 s, ≈ 2,3 palavras/s, abaixo do teto de 3.

### Desvios registrados pelos agentes

- **Horizontal: 14 desvios de posição.** Eles existem só no relatório do motion-director, que não está no repositório. O `storyboard-motion-horizontal.md` continua com cabeçalho "Versão v02". A tabela "Leitura" ainda mostra o balão v02 ("Quero um post de boas-vindas.", 5,3–8,5 s). O "Histórico" só tem a entrada v03 do art-director (o adendo), sem a produção. Um desvio que encontrei só num comentário de código: a cartela "Texto e visual, ao mesmo tempo." tem **76 px** (`circuito.html` l. 125), abaixo do mínimo de 80 px do adendo; o motivo é deixar 48 px até "Qualidade". Por isso o QA conferiu o resultado nos quadros, e não cada desvio contra a justificativa. Visualmente não há sobreposição, texto fora da área de título nem linha cruzando rótulo nos quadros parados. Nos quadros de transição, o cartão passa por cima dos nós 2 e 3 (20,0 s e 26,5 s), o que é esperado num percurso pelo anel. Ver V3-1.
- **Vertical: grade 2×2 no lugar da árvore** (tela 3a, `v-15.9.png`). O roteiro permite "em coluna ou em grade 2×2". A ordem de leitura em Z (Estratégia → Criação / Produção → Qualidade) segue a ordem do processo. Um tronco tracejado sai do diretor e tem ramos curtos até cada grupo, e Qualidade aparece apagada. Para um leigo, a leitura é boa e mais compacta que a árvore, com rótulos de 52 px em vez de 44. A troca está no `estado.md`, mas o `storyboard-motion-vertical.md` ainda descreve a árvore e a escala antiga (diretor 160 px, rótulos 44, mono 32). Ver V3-3.

### Pontuação — Peça 1 · Carrossel LinkedIn v03

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os três pedidos foram atendidos. Os 4 critérios de sucesso estão claros, e a L5 agora se lê numa passada |
| Identidade da marca | 20 | 18 | Sistema sem mudança: teal só para a pessoa, glifo novo no mesmo traço e na mesma grade. Continuam a voz PROVISÓRIA e o logo "Movix Track" sobre o estúdio |
| Qualidade visual | 20 | 18 | L5 limpa, com setas rotuladas e sem cruzamentos. L6 com balão legível e ritmo uniforme. L8 com fechamento forte, espelhando a capa. Ressalva: a saída do impasse na L5 parte de "quem fez" (V3-2) |
| Qualidade da comunicação | 15 | 14 | Sem erros de português, CTA só na legenda, exemplo com selo e sem afirmações além do que o usuário confirmou |
| Qualidade técnica | 15 | 14 | Arquivos válidos, v01 e v02 preservadas, lâminas sem mudança idênticas. O PDF continua rasterizado (C2-1) |
| Adequação à plataforma | 5 | 5 | Documento 4:5 nativo, tudo dentro de x 96–984 |
| **Total** | **100** | **93** | v02: 93 |

### Pontuação — Peça 2 · Motion horizontal v03 (com e sem CTA)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | O pedido de espaçamento e visibilidade foi atendido de forma visível, e o balão realista é coerente com a L6. "Responder às perguntas" continua implícito, como nas versões anteriores, por ser a visão geral |
| Identidade da marca | 20 | 18 | Sem mudança; logo oficial a 720 px com respiro |
| Qualidade visual | 20 | 18 | No celular, blocos e glifos agora se leem; os grupos respiram; os rótulos não colidem mais com o anel. Ressalvas: o glifo `volta` fica solto em 31 s (V3-5); a cartela de 76 px é exceção, mas legível |
| Qualidade da comunicação | 15 | 14 | Todas as cartelas acima do mínimo, ≈ 2,2 palavras/s; o balão de 4,1 s está no limite da regra com selo |
| Qualidade técnica | 15 | 14 | As duas versões válidas e íntegras, `check` aprovado, v01 e v02 preservadas. Perde porque o storyboard não documenta a produção v03 e os 14 desvios (V3-1) |
| Adequação à plataforma | 5 | 5 | Texto dentro da área de título de 90%; versão com e sem CTA; capa válida |
| **Total** | **100** | **93** | v02: 92 |

### Pontuação — Peça 3 · Motion vertical v01 (com e sem CTA)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Uma ideia por tela, mesma história e mesmo texto do horizontal, pergunta no quadro 0, 45,0 s. Didático para leigos. "Responder" continua implícito (tela 2c, troca de pílulas) |
| Identidade da marca | 20 | 18 | Mesmo sistema, mesmos glifos e mesmas fontes; logo oficial a 540 px. Mesmas pendências de marca |
| Qualidade visual | 20 | 18 | Escala generosa e tudo dentro da zona segura, sem amontoado. Ressalvas: a tela 4b tem a alça pequena, com o cartão cobrindo o glifo `volta` e encostado em Criação (V3-6); algumas telas (4b, 6a) deixam metade da faixa útil vazia (V3-7) |
| Qualidade da comunicação | 15 | 14 | Todas as cartelas acima do mínimo, ≈ 2,3 palavras/s; sem erros; CTA só na versão do LinkedIn |
| Qualidade técnica | 15 | 15 | As duas versões válidas nos 3 formatos verticais, faststart, decodificação limpa, contraste 29/29, capa igual ao quadro 0, assets idênticos aos originais. Storyboard defasado (V3-3, documental) |
| Adequação à plataforma | 5 | 5 | Zona segura cumprida em 100% dos quadros; versão sem CTA para Reels, TikTok e Facebook; capa no formato `tiktok-capa` |
| **Total** | **100** | **94** | Primeira avaliação |

### Pontuação — Geral (pacote v03)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os cinco pedidos da rodada foram atendidos; todos os entregáveis existem (carrossel, 2 motions com e sem CTA, 2 capas, legendas) |
| Identidade da marca | 20 | 18 | Um sistema único nas três peças; pendências de marca do usuário (logo "Movix", Lufga, Iconsax, voz) |
| Qualidade visual | 20 | 18 | Média das peças |
| Qualidade da comunicação | 15 | 14 | Exemplo coerente nas três peças, com selo e só funções confirmadas; mensagem central igual |
| Qualidade técnica | 15 | 14 | Tudo validado; storyboards defasados e PDF rasterizado |
| Adequação à plataforma | 5 | 5 | Formatos e versões por destino corretos |
| **Total** | **100** | **93** | v02: 92 |

### Falhas críticas

- [x] Nenhuma

Verifiquei as 10:
1. Nenhum fato novo: o exemplo tem selo nas três peças e cita só funções confirmadas.
2. Nenhum erro de português em títulos, rótulos, balões ou CTA.
3. Dimensões, proporções e codecs corretos; todos os arquivos decodificam.
4. Nada cortado. O carrossel fica dentro da área segura. O vertical tem 0 quadros fora da zona segura e o horizontal fica dentro da área de título.
5. Nenhum asset novo sem licença (`corrige.svg` é produção própria, registrada).
6. Nenhuma cópia de concorrente.
7. Nenhuma credencial.
8. Nenhum entregável faltando.
9. Não há dados de demonstração; o exemplo está identificado.
10. Nada foi publicado.

### Apontamentos (nenhum bloqueante)

| # | Peça | Evidência | Severidade | Agente responsável | Bloqueante | Correção sugerida |
|---|---|---|---|---|---|---|
| V3-1 | Horizontal (documento) | `storyboard-motion-horizontal.md`: cabeçalho "Versão v02"; tabela "Leitura" com o balão v02 (5,3–8,5 s, "Quero um post de boas-vindas."); "Histórico" sem a produção v03. Os 14 desvios de posição só existem no relatório do agente; a cartela de 76 px só num comentário de `circuito.html` l. 125 | MÉDIA | motion-director | Não (recomendado antes da entrega final) | Registrar no storyboard a produção v03: tempos reais do balão (5,2–9,3 s) e de "Ele escolhe" (15,15–17,55 s), os 14 desvios com motivo e a exceção de 76 px. Atualizar a tabela de leitura e o histórico |
| V3-2 | Carrossel L5 | `slide-05.png`: a seta teal tracejada "Ainda não passou? Você decide." sai do bloco **"quem fez"** (x 888, y ~832) e vai até Você. Na lógica do processo, o impasse acontece depois de a **revisão** reprovar pela 2ª vez; do jeito que está, o desenho sugere que quem corrigiu entrega direto para você, sem conferir de novo | BAIXA | art-director (desenho §14.1, item 10) → graphic-designer | Não | Opcional: fazer a saída partir do arco "Confere de novo" ou do revisor (depois da 2ª conferência), sem cruzar linhas. Se não couber sem cruzamento, manter: o rótulo e o texto de apoio já explicam o caso |
| V3-3 | Vertical (documento) | `storyboard-motion-vertical.md` v01 descreve a equipe em árvore e a escala antiga (diretor 160 px, rótulos 44, mono 32). O vídeo usa grade 2×2, diretor ≈ 220 px, rótulos 52 e mono 44 (`historia.html` l. 62, 100), conforme o `estado.md` | BAIXA | motion-director (registro) / art-director (validação) | Não | Acrescentar uma entrada v01.1 ou "produção" no storyboard com a grade 2×2 e a passada de escala |
| V3-4 | Horizontal | Balão em tela de 5,2 a 9,3 s = 4,1 s, exatamente o mínimo com selo. A entrada `expo.out` de 0,8 s come ~0,2 s do começo da leitura | BAIXA | motion-director | Não | Opcional: +0,3 s de balão numa próxima versão, tirando do fim de "Especialistas…" (4,05 s, mínimo de 2,9) |
| V3-5 | Horizontal | Em 31,0 s, o glifo `volta` (≈ x 810, y 690) fica solto à esquerda do cartão, longe da alça tracejada. A alça se lê fraca perto de Produção | BAIXA | motion-director | Não | Opcional: centrar o glifo na alça ou aproximá-lo do trajeto do cartão |
| V3-6 | Vertical | Tela 4b (`v-28.0.png`): a alça oval tem ~260×90 px; o cartão cobre o glifo `volta` e fica a ~3 px dos blocos de Criação (cartão até y ~1122, blocos a partir de y ~1125) | BAIXA | motion-director | Não | Opcional: alça maior (largura útil de ~500 px), glifo fora do trajeto do cartão e ≥ 16 px entre cartão e blocos |
| V3-7 | Vertical | Telas 4a e 4b (revisão) e 6a (palavra final): o conteúdo ocupa a metade esquerda e a parte de cima da faixa do circuito (4b: x 120–712; 6a: nada abaixo de y 787 dentro da zona) | BAIXA | motion-director | Não | Opcional: centrar a composição da revisão no eixo x 470 e aumentar a escala; na 6a o vazio é proposital (rima com a capa) e pode ficar |
| V3-8 | Vertical | `hyperframes check`, `text_below_floor`: `EXEMPLO ILUSTRATIVO` com 6 px por 0,5 s em t = 9,375 s, enquanto o balão encolhe até virar o cartão. O selo é legível durante os 4,3 s de leitura | BAIXA | motion-director | Não | Aceitar como transição ou marcar `data-layout-ignore` durante o encolhimento, para o check ficar limpo |
| V3-9 | Documentos (= C2-4, não corrigido) | `copy.md` l. 144 (L8, Assinatura) e `roteiro-motion.md` l. 54 (cena 6) ainda dizem "`logo-branco.png` em fundo escuro", o inverso do `marca/logotipos/LEIAME.md`. As peças usam o arquivo certo (`logo-preto.png`, conferido com `cmp`) | BAIXA | copywriter | Não | Corrigir o texto de referência |
| V3-10 | Documentos (= C2-5, não corrigido) | `roteiro-motion.md` v03 ainda mostra as cenas 5–6 em 0:33–0:46 e total de ~46 s; o vídeo tem 47,2 s | BAIXA | copywriter | Não | Alinhar os tempos indicativos com o storyboard e o vídeo |
| V3-11 | Carrossel (= C2-1) | PDF v03 rasterizado (`pdffonts` vazio): o texto não é selecionável nem lido por leitor de tela | BAIXA | graphic-designer | Não | Pendência conhecida da entrega |
| V3-12 | LICENCAS.md | A linha das cópias de trabalho do horizontal ainda diz "Onde é usado: `motion-horizontal-v01.mp4` e capa". Os assets são os mesmos na v02 e na v03 | BAIXA | motion-director | Não | Atualizar o campo para v01–v03 |
| V3-13 | Pacote (= C2-2) | Logo "Movix Track" assina peças sobre o estúdio; o logo "Movix" sozinho está PENDENTE | BAIXA (risco de marca) | Creative Director → usuário | Não | Perguntar ao usuário na entrega |
| V3-14 | Pacote | O vertical sem CTA foi feito para Reels, TikTok e Facebook, mas não há legenda de post para essas redes (o roteiro vertical já registra isso como PENDENTE; não foi pedido nesta rodada) | BAIXA | Creative Director (decide) → copywriter | Não | Só se o usuário quiser publicar fora do LinkedIn |

Outras observações:
- Os renders `motion-vertical-v01*` entregues são os da passada de escala, como o CD decidiu no `estado.md` em 2026-12-09. Os renders anteriores à passada não foram preservados; o CD registrou que não tinham sido entregues nem avaliados.
- O `hyperframes check` deste ciclo gravou relatórios novos em `.hyperframes/artifacts/checks/` dos dois projetos de motion. É um efeito da ferramenta, não uma edição das peças.
- Correções de ciclos anteriores confirmadas nesta rodada: **C2-3** (selo some antes do balão) e **C2-6** (glifo "designer" no "quem fez") estão resolvidos.

### Decisão

**APROVADO**, com nota geral **93/100**: carrossel **93**, motion horizontal **93**, motion vertical **94**. Nenhuma falha crítica.

Todos os pedidos da rodada v03 foram atendidos e a melhora se vê nos quadros e nas lâminas. O exemplo de pedido é coerente entre as três peças, tem o selo legível e não afirma nada além das funções que o usuário confirmou. Todas as validações técnicas passaram: `validar-midia` em todos os arquivos e formatos, `validar-estudio`, `hyperframes check` nos dois projetos e a zona segura vertical em 100% dos quadros. Nenhum apontamento bloqueia. Antes da entrega final, recomendo resolver o V3-1 (registro da produção v03 e dos 14 desvios no storyboard horizontal), porque hoje o documento descreve uma versão que não existe mais. Os demais são opcionais ou documentais. Se o CD aplicar correções visuais (V3-2, V3-5, V3-6, V3-7), elas exigem o ciclo 2 desta rodada, que é o último automático.

---

## QA final — pacote v05/v05/v04 — 2026-12-10

Escopo: QA final das únicas peças que restam no repositório (as versões antigas foram removidas a pedido do usuário, `estado.md` 2026-12-10). São elas: carrossel LinkedIn **v05**, motion horizontal **v05** (61,3 s) e motion vertical **v04** (74,0 s). Conferi os pedidos do usuário das rodadas v03 e v04 e os P2 que a revisão Impeccable deixou em aberto.

Lidos: `estado.md` (histórico completo), `briefing/briefing.md`, `criacao/copy.md`, `criacao/roteiro-motion.md` (v04 + nota de produção v05), `criacao/roteiro-motion-vertical.md` (v02), `criacao/art-direction.md` §15–§17, `qualidade/critica-impeccable-2026-12-09.md`, os ciclos anteriores deste relatório, `producao/recursos/LICENCAS.md`, `entrega/legendas/`, `entrega/relatorio-de-entrega.md`, `ferramentas/formatos.json` e `documentacao/formatos-redes-sociais.md` (zona segura vertical).
Specs: `formatos.json` com `verificado_em` 2026-12-08 (2 dias, dentro dos 90).
Inspeção visual (arquivos descartáveis em `/tmp/claude-0/s/748292194660/scratchpad/qa-final/`):
- as 8 lâminas em tamanho real e o texto do PDF extraído com `pdftotext`;
- folhas de contato com 1 quadro por segundo dos dois vídeos (61 + 74 quadros);
- quadros em tamanho real nos pontos críticos: H 0; 17,5; 33,0; 33,1; 34,2; 38,0; 42,4; 44,6; 46,0; 47,0; 51,3; 61,2 s. V 0; 8,15; 26; 36,5; 41,5; 50,5; 51,6–53,2 (6 quadros); 62,5; 73,9 s; e o fim da versão sem CTA;
- varredura de pixels claros (> 70) a 4 qps nos dois vídeos e a 10 qps no vertical sem CTA.

### Validações automáticas (comando → resultado)

| Arquivo | Comando | Resultado |
|---|---|---|
| `carrossel-linkedin-v05.pdf` | `node ferramentas/validar-midia.mjs … --formato linkedin-documento-retrato` | **APROVADO**: 8 páginas, 0,618 MB, 810×1013,04 pt; avisos de tamanho e páginas não verificados. `pdfinfo`: PDF 1.4, sem criptografia, Skia. `pdffonts`: **fontes embutidas** (Inter Display, Inter e JetBrains Mono, subconjuntos). `pdftotext`: texto vivo e igual ao das lâminas. **C2-1/V3-11 resolvidos** |
| `slide-01…08.png` | `--formato linkedin-imagem-retrato` | **APROVADO** nas 8 (1080×1350, 0,094–0,223 MB) |
| `motion-horizontal-v05.mp4` e `-v05-sem-cta.mp4` | `--formato video-horizontal-1080p --sem-loudness` | **APROVADO** nos 2: 1920×1080, H.264 High, yuv420p, 30 fps, 61,3 s, 1839 quadros, 12,66 e 12,60 MB; aviso de vídeo sem áudio (intencional). `moov` antes de `mdat`; `ffmpeg -f null` sem erro |
| `motion-horizontal-capa-v05.png` | `--formato capa-video-horizontal` | **APROVADO** (1920×1080). Diferença média de 1,5 em relação ao quadro 0 |
| `motion-vertical-v04.mp4` e `-v04-sem-cta.mp4` | `--formato linkedin-video-vertical`, `instagram-reels`, `tiktok-video` (`--sem-loudness`) | **APROVADO** nos 6: 1080×1920, H.264 High, yuv420p, 30 fps, 74,0 s, 2220 quadros, 13,5 MB; avisos: sem áudio, duração e tamanho não verificados. Faststart ok; decodificam sem erro |
| `motion-vertical-capa-v04.png` | `--formato tiktok-capa` | **APROVADO** (1080×1920); idêntica ao quadro 0 (diferença 0,0) |
| Composição horizontal | `npx hyperframes@0.10.23 check` | **Check passed**. Lint 0 erros e 2 avisos, já aceitos. Runtime, Layout (9 amostras) e Motion: 0. Contraste: 44/44 AA. Craft: `film_silent` (decisão de projeto) |
| Composição vertical | `npx hyperframes@0.10.23 check` | **Check passed** com **42 avisos `outside_safe_zone`**: 31 na borda inferior do Reels, 30 no Shorts, 27 na borda inferior do TikTok, 9 na borda direita do TikTok e 5 na borda direita do Shorts (ver CF-1). Contraste 45/45 AA. Craft: `film_silent`; `line_unread` em "cria cenas em 3D, quando a peça pede" (1,77 s, inativo; decisão B do roteiro); `line_unread` em "Você" no fim (0,17 s, ponte do laço) |
| Estúdio | `node ferramentas/validar-estudio.mjs` | 0 erros, 1 aviso (Blender, não se aplica); segredos: 0 achados |
| Zona segura / eixo (varredura própria) | Pixels > 70, vertical a 4 qps (296 quadros) e sem CTA a 10 qps | Caixa do conteúdo: **x 154–927, y 323–1434**. **0 quadros** fora das margens 150/930 e de y 250–1460; trilho de ações (x ≥ 940, y 860–1600) livre em 100% dos quadros. **Eixo:** centro da caixa com mediana de **538**, entre 533 e 549 (pedido "alinhado à tela" atendido). Já contra a **zona segura documentada do estúdio** (y ≤ 1248; x ≤ 780 abaixo de y 840), há conteúdo fora em **61,3 s dos 74,0 s** abaixo de y 1248 e em **61,0 s** à direita de x 780 abaixo de y 840 |
| Horizontal (varredura) | Pixels > 70 a 4 qps | Conteúdo em x 80–1801 e y 114–1024. O único item antes de x 96 é a linha de leitura da revisão (35,75–36,5 s, gráfico). Sem quadro preto, exceto 1 a 2 quadros de corte em 58,6 s antes da assinatura (transição) |

### Pedidos do usuário

| Pedido | Atendido | Evidência |
|---|---|---|
| L8 sem a frase de comentário | **Sim** | `slide-08.png`: título, apoio e logo; não há CTA na lâmina. A pergunta continua só em `entrega/legendas/carrossel-linkedin.txt`, idêntica à `copy.md` |
| L5 menos confusa; "Você decide" sai da conferência | **Sim** | `slide-05.png`: peça → Revisor. O desvio "Não passou: quem fez corrige (até 2 rodadas)" vai e volta da Criação. As **duas saídas nascem do mesmo ponto sob o Revisor**: à esquerda, teal sólida, "Passou: 85 ou mais, sem erro grave" → peça "Revisado" → Você; à direita, teal tracejada, "Não passou em 2 rodadas? **Você decide.**" → Você. Seguindo a seta para trás, chega-se ao Revisor, nunca a "quem fez" (V3-2 resolvido). Não há cruzamento de linhas |
| L6 com prompt realista + EXEMPLO ILUSTRATIVO | **Sim** | Balão com "Quero um carrossel no Instagram apresentando o Movix Track para quem tem carro. Localização, rotas e bloqueio num só lugar. Tom premium, até sexta.", literal da copy. Selo dentro do balão. Só funções confirmadas no briefing §4 |
| Motion: espaçamento e visibilidade | **Sim, com P2** | Horizontal: grupos na direção do nó, só o grupo ativo com blocos, revisão na coluna esquerda com peça G, checklist de 44 px, controles sob a pessoa. Os P2 de acabamento estão abaixo (H-1 a H-7) |
| Vertical didático, intuitivo, alinhado em x 540 | **Sim** | Eixo com mediana de 538. Uma ideia por tela; você fixo no topo; o pedido desce e a peça sobe; indicador de 4 etapas |
| Revisão da peça clara (vertical) | **Sim, com P2** | Tela 7 (46–56 s): revisor + peça + checklist "Marca ✓ Formato ✓ Texto · ajustar". A peça desce até a Criação, o Redator refaz o título em 2 linhas, a peça volta, aparecem "Texto ✓" e o selo "Revisado". Achado novo: V-1 |
| Cena do diretor distribuindo tarefas = versão motion da L3 | **Sim** | 20–42 s: estrutura 5a → cartões por grupo com ícone + nome + função (textos da L3) → fatia saindo do diretor → Diretor de vídeo e Artista 3D inativos (tracejado no 3D, como na L3) → organograma completo parado (41–42 s) |
| Rigor de design e de componentes entre as três peças | **Sim, com desvios menores** | Mesmos componentes: Você teal, bloco 0,27, peça 4:5, balão com selo à direita, pílula "Publicar" com cadeado + "aguardando você", selo azul "Revisado", check teal só na peça. Desvios: rótulo do diretor em 2 linhas na L4 (aceito em §16.1); selo dos mini-balões no horizontal sob o rótulo do diretor (H-4) |

### Marcações, fatos, texto e licenças

- **Marcações:** `EXEMPLO ILUSTRATIVO` aparece em todo exemplo. No carrossel, na L6. No horizontal, no balão (5,8–10 s), nos mini-balões (17–19 s) e no erro da revisão (37–44 s). No vertical, no balão (tela 2), nos mini-balões (tela 4) e na revisão (tela 7). Não há dados de demonstração. As fontes (`copy.md`, roteiros) marcam a voz como RECOMENDAÇÃO e o público como HIPÓTESE.
- **Fatos:** nenhum número, cliente ou resultado novo. "Para qual público? / Quem tem carro." é ilustrativo, com selo. Diretor de vídeo e Artista 3D inativos num carrossel batem com o roteamento da `orquestracao-criativa`. Os itens do checklist (marca, formato, texto) batem com a skill de QA.
- **Consistência de texto:** o pedido é o mesmo nas três peças (versão curta nos motions). Os rótulos "Diretor · agente de IA", "Você", "Revisado", "aguardando você", "Aprovar / Pedir ajuste" são iguais nas três. As cartelas diferem entre horizontal e vertical de propósito ("Um revisor confere tudo." × "Um revisor confere."; "Ele escolhe quem participa." + "Especialistas de IA…" × "Ele escolhe os especialistas de IA."), conforme os roteiros.
- **Ortografia e gramática:** sem erros em títulos, cartelas, rótulos, balões e CTAs. As crases ("à peça pronta", "às perguntas", "à parte") estão corretas.
- **Licenças:** nenhum asset novo. Fontes OFL/Apache com o texto integral; a OFL permite embutir as fontes no PDF. GSAP local. Glifos e logo oficiais. Nada foi publicado nem agendado.

### Falhas críticas

- [ ] Nenhuma
- [x] **CF-1 (critério 4: texto essencial fora da zona segura)**: motion vertical v04, nos destinos Instagram/Facebook Reels e TikTok, que são o destino declarado da versão sem CTA (`roteiro-motion-vertical.md`, "Versões de assinatura"; `estado.md` 2026-12-08: "validar em … `instagram-reels` (zona segura)").

**Evidência de CF-1.** A zona segura documentada do estúdio (`ferramentas/formatos.json` `zona_segura_vertical`, usada pelos formatos `instagram-reels`, `tiktok-video` e `tiktok-capa`; `documentacao/formatos-redes-sociais.md`) é y 288–1248, x 120–888 e x ≤ 780 abaixo de y 840, com a regra "**Fora disso, só textura/decoração**". Texto essencial que fica fora dela por tela inteira, conforme o relatório do `hyperframes check` (`motion-vertical/.hyperframes/artifacts/checks/bc060580-…json`):
- `Diretor · agente de IA`, y 1282–1336 (telas 3–4; é o rótulo que diz que o diretor é IA);
- o selo `EXEMPLO ILUSTRATIVO` do balão, y 1267–1310 (tela 2), e o da revisão, y 1296–1339 (tela 7). É a marcação obrigatória da regra 3;
- o botão `Pedir ajuste`, y 1247–1310 (tela 9; é uma das duas decisões);
- os rótulos `Texto` / `Visual`, y 1281–1335 (tela 6);
- as funções dos cartões, até y 1436 (5b–5d), e o indicador `Entender · Planejar · Criar · Revisar`, y 1387–1431 (telas 3–10);
- o checklist `Marca / Formato / Texto` e o selo `Revisado` em x 726–930, abaixo de y 840 (tela 7), na faixa da barra de ações do TikTok segundo a spec.

Em tempo, há conteúdo abaixo de y 1248 em **61,3 de 74,0 s**. O conteúdo respeita as margens 150/930 e y ≤ 1460 da crítica Impeccable, mas essas zonas estão registradas na própria crítica como **HIPÓTESE, "conferir nos gabaritos oficiais"**, e ninguém as conferiu. A decisão do CD de passar da zona (estado 2026-12-09 e 2026-12-10) não muda a spec do estúdio. Pela regra 2, uma hipótese não pode substituir a especificação documentada, e o QA não pode dispensar uma falha crítica. Na versão com CTA para o LinkedIn não há zona segura especificada (`linkedin-video-vertical` sem `zona_segura`): lá o risco é PENDENTE, não falha.

As outras 9 foram verificadas: (1) nenhum fato não confirmado; (2) sem erro em headline, CTA ou marca; (3) dimensões e proporções certas, arquivos íntegros; (5) licenças completas; (6) sem cópia; (7) sem credenciais (`validar-estudio`: segredos 0); (8) todos os entregáveis existem (PDF + 8 PNG, 2 + 2 MP4, 2 capas, legendas do LinkedIn); (9) sem dados de demonstração, exemplos marcados; (10) nada publicado.

### Pontuação — Peça 1 · Carrossel LinkedIn v05

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os três pedidos atendidos; os 4 critérios de sucesso claros; 8 lâminas 4:5 |
| Identidade da marca | 20 | 18 | Sistema de componentes da §15 aplicado, fundo liso, teal só para você, logo oficial. Perde pela voz PROVISÓRIA e pelo logo "Movix Track" sobre o estúdio (decisão do usuário pendente) |
| Qualidade visual | 20 | 18 | L5 resolvida, L3 com hierarquia 72/48/38/30, L7 com caixas iguais, L8 com um check só. Ressalvas: rótulo do diretor em 2 linhas só na L4 (aceito); L7 com muito vazio acima e abaixo do bloco |
| Qualidade da comunicação | 15 | 14 | Sem erros; exemplo marcado; CTA só na legenda |
| Qualidade técnica | 15 | 14 | PDF agora com texto vivo e fontes embutidas; fonte editável presente. Perde pela documentação defasada (C-1, D-2) |
| Adequação à plataforma | 5 | 5 | Documento 4:5 nativo, tudo em x 96–984 |
| **Total** | **100** | **93** | Ciclo v03: 93 |

### Pontuação — Peça 2 · Motion horizontal v05 (com e sem CTA)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Visão geral completa; perguntas agora visíveis (mini-balões), revisão com correção visível. Perde: 61,3 s contra os ~45 s do briefing (aumento aceito pelo CD, mas pesa na retenção) |
| Identidade da marca | 20 | 18 | Mesmo sistema; logo oficial; voz provisória |
| Qualidade visual | 20 | 16 | Espaçamento e leitura melhores que na v03. Os P2 se confirmam nos quadros: H-1 a H-6. Nomes dos especialistas a 36 px (≈ 7 px no celular) |
| Qualidade da comunicação | 15 | 14 | Cartelas legíveis; atraso de ~2,4 s da cartela "Se precisar, quem fez corrige." enquanto a peça já viaja (H-5) |
| Qualidade técnica | 15 | 15 | As duas versões válidas e íntegras; `check` aprovado; contraste 44/44 |
| Adequação à plataforma | 5 | 4 | Versões com e sem CTA; no feed móvel o 16:9 fica pequeno |
| **Total** | **100** | **90** | Ciclo v03: 93 (v03 era outra composição) |

### Pontuação — Peça 3 · Motion vertical v04 (com e sem CTA)

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Didático, alinhado em x 540, cena da L3 em motion, revisão clara. Perde: 74 s para Reels/TikTok (retenção; o próprio roteiro registra o risco) |
| Identidade da marca | 20 | 18 | Componentes idênticos aos do carrossel; voz provisória |
| Qualidade visual | 20 | 17 | Eixo único e escala generosa. Ressalvas: V-1 (rótulo "Redator" encostado e coberto pela peça), V-2 (texto do balão cortado no encolhimento), revisão apertada entre o revisor e o indicador |
| Qualidade da comunicação | 15 | 14 | Leitura suficiente na maioria das telas; função do Artista 3D com 1,77 s (decisão B) |
| Qualidade técnica | 15 | 14 | Arquivos íntegros; `check` passou, mas com 42 avisos de zona segura e 2 de leitura |
| Adequação à plataforma | 5 | 1 | Texto essencial fora da zona segura do estúdio em ~83% do tempo nos destinos Reels/TikTok (CF-1) |
| **Total** | **100** | **87** | **Falha crítica CF-1 → REPROVADO** (destinos Reels/TikTok/Facebook) |

### Pontuação — Pacote

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Todos os entregáveis e pedidos atendidos; durações acima do pedido original |
| Identidade da marca | 20 | 18 | Um sistema nas três peças; pendências de marca do usuário |
| Qualidade visual | 20 | 17 | Média das peças |
| Qualidade da comunicação | 15 | 14 | Mensagem e exemplo coerentes; sem erros |
| Qualidade técnica | 15 | 14 | Tudo validado; documentação defasada (D-1 a D-5) |
| Adequação à plataforma | 5 | 3 | CF-1 no vertical |
| **Total** | **100** | **89** | Ciclo v03: 93 |

### Achados

| # | Peça | Evidência (arquivo · tempo/lâmina · valor) | Severidade | Agente responsável | Bloqueante |
|---|---|---|---|---|---|
| CF-1 | Vertical (Reels/TikTok/Facebook) | Ver "Falhas críticas": texto essencial em y 1247–1436 e em x até 930 abaixo de y 840; 61,3 s de 74 s fora da zona `zona_segura_vertical`; 42 avisos `outside_safe_zone` | **CRÍTICA** | motion-director (layout) / art-director (sistema 9:16) — **decisão do usuário** (ver Decisão) | **Sim** |
| V-1 | Vertical | 51,6–52,6 s: o rótulo "Redator" (x ~260–410, y ~1240–1290) fica a 0 px da peça, que sobe e cobre o "r" final ("Redato…" em 52,3–52,6 s). Viola "rótulo ↔ qualquer outra coisa ≥ 40 px" (§15.2) | MÉDIA | motion-director | Não |
| V-2 | Vertical | ≈ 8,0–8,3 s: o texto do balão é cortado pela caixa enquanto ela encolhe ("ero um carrossel / Movix Track"), e o selo já saiu (P2 confirmado). O texto do exemplo fica uns quadros sem o selo | BAIXA | motion-director | Não |
| V-3 | Vertical | Massa dos cartões 5b–5e em x 444–504 com a caixa centrada em 538 (P2 confirmado no quadro de 26 s): o bloco ícone + texto pesa à esquerda do eixo | BAIXA | motion-director | Não |
| V-4 | Vertical | Bordas finas de ~0,4 s nas trocas de escala da peça (P2; ex.: 52,3→52,6 s, a peça cresce de 220×275 para 320×400 durante a volta) | BAIXA | motion-director | Não |
| V-5 | Vertical | O último quadro das duas versões é "Você" sem logo (73,6–74,0 s; `line_unread` 0,17 s). É ponte do laço, intencional, mas o quadro final parado de quem não repete o vídeo não traz a marca | BAIXA | motion-director | Não |
| V-6 | Vertical | 74,0 s para Reels/TikTok; legenda de post dessas redes PENDENTE (= V3-14) | BAIXA | Creative Director → copywriter | Não |
| H-1 | Horizontal | 34,0–34,4 s e 44,4–44,8 s: o bloco do revisor cobre o nó 4 do anel (quadros de 34,2 e 44,6 s) | BAIXA | motion-director | Não |
| H-2 | Horizontal | 41,8–43,0 s: contorno tracejado vazio à direita do título já corrigido (quadro de 42,4 s); no mesmo quadro, o bloco do revisor fica sem o rótulo "Revisor" | BAIXA | motion-director | Não |
| H-3 | Horizontal | 33,0→33,1 s: troca brusca da peça (layout "Visual" → peça com título vazando), sem transição | BAIXA | motion-director | Não |
| H-4 | Horizontal | 17–19 s: selo `EXEMPLO ILUSTRATIVO` dos mini-balões aparece **abaixo de "Diretor · agente de IA"**, a ~400 px dos balões. Lê-se como rótulo do diretor | MÉDIA | motion-director | Não |
| H-5 | Horizontal | 39–41 s: a peça vai até a Criação enquanto a cartela ainda diz "Um revisor confere tudo."; "Se precisar, quem fez corrige." chega ~2,4 s depois da ação | BAIXA | motion-director | Não |
| H-6 | Horizontal | 46→48 s: o empurrão de câmera desloca o eixo do anel em ~+108 px e ele não volta | BAIXA | motion-director | Não |
| H-7 | Horizontal | 42,4–43,5 s: rótulo "Redator" branco (#F4F7FC) sob um bloco em estado inativo (#4C67A3). Estado inconsistente (§15.3: inativo = texto #4C67A3) | BAIXA | motion-director | Não |
| C-1 | Documentos | `copy.md`: cabeçalho "Versão v04"; o corpo da L5 (tabela de rótulos, linha 5) ainda traz a nota "Ainda não passou? Você decide." junto ao nó "Você", e não o rótulo v05 do ramo "Não passou em 2 rodadas? / Você decide."; a linha v05 do histórico está acima das v04 | BAIXA | copywriter | Não |
| D-1 | Documentos (= V3-9, não corrigido) | `copy.md` L8 e `roteiro-motion.md` cena 6: "`logo-branco.png` em fundo escuro" (o certo é `logo-preto`, como as peças usam) | BAIXA | copywriter | Não |
| D-2 | LICENCAS.md | Linhas do vertical v03 e v04 citam fontes "preservadas em `_versoes/…`", que foram removidas; o horizontal só tem linha da v01 ("Onde é usado: `motion-horizontal-v01.mp4`"); não há linha do carrossel v05 / PDF com fontes embutidas | BAIXA | motion-director e graphic-designer | Não |
| D-3 | `roteiro-motion-vertical.md` | Diz 72,6 s; o vídeo tem 74,0 s (v04: +1,4 s, registrado só no `estado.md`) | BAIXA | copywriter | Não |
| D-4 | `entrega/relatorio-de-entrega.md` | Atualizado pela última vez na rodada v03: lista arquivos v01/v03 que **não existem mais** e as versões preservadas que foram removidas; `entrega/legendas/LEIAME.md` cita a copy v02 | MÉDIA | Creative Director | **Sim para a entrega** (não para o QA) |
| D-5 | `estado.md` | "Situação atual" ainda diz "Etapa 3 … vertical reprovado pelo usuário"; as tabelas "Skills utilizadas" e "Arquivos produzidos" estão vazias | BAIXA | Creative Director | Não |
| D-6 | Repositório local | `producao/renderizacoes/` ainda guarda renders v01/v02 do carrossel e do horizontal no disco (ignorados pelo git, fora do repositório). Não contraria o pedido ("do repositório"), mas confunde | BAIXA | Creative Director | Não |
| P-1 | Pacote (= C2-2/V3-13) | Logo "Movix Track" assinando peças sobre o estúdio; logo "Movix" PENDENTE | BAIXA (risco de marca) | Creative Director → usuário | Não |

Correções de ciclos anteriores confirmadas: **C2-1/V3-11** (PDF com texto vivo), **V3-2** (o impasse parte da conferência), **V3-6/V3-7** (revisão do vertical centrada e em escala), **V3-8** (o selo não chega mais a 6 px: o check não acusa `text_below_floor`).

### Decisão

**REPROVADO**: carrossel **93/100**, motion horizontal **90/100**, motion vertical **87/100**, pacote **89/100**. Há **uma falha crítica (CF-1)**, no motion vertical, para os destinos Reels/TikTok/Facebook.

- **Carrossel v05 e motion horizontal v05:** sem falha crítica e acima de 85. Estão **aptos à liberação**. Os achados deles são de acabamento ou de documentação.
- **Motion vertical v04:** o pedido do usuário foi atendido (eixo 540, didático, revisão clara, versão motion da L3). Mas o layout usa a faixa y 1248–1436 e a direita abaixo de y 840 para texto essencial: o rótulo do diretor de IA, o selo `EXEMPLO ILUSTRATIVO`, "Pedir ajuste", as funções e o checklist. Isso contraria a zona segura documentada do estúdio para Reels/TikTok. As zonas mais amplas que justificaram o layout são HIPÓTESE não conferida.

**Este foi o 2º ciclo de correção do vertical (v03 = ciclo 1, v04 = ciclo 2). Não abro um 3º ciclo automático. Recomendo intervenção humana.** O usuário precisa escolher um caminho:
1. **Restringir o vertical ao LinkedIn** (a versão com CTA; não há zona segura especificada lá) até conferir os gabaritos oficiais. Nesse caso, a versão sem CTA não vai para Reels/TikTok/Facebook, e o pacote pode ser liberado sem refazer nada.
2. **Aceitar a exceção explicitamente** para Reels/TikTok, depois de conferir os gabaritos oficiais atuais e registrar a fonte. Se as zonas reais confirmarem o limite y ≈ 1460, atualizar `formatos.json` e `formatos-redes-sociais.md` (regra 11) e reavaliar o CF-1.
3. **Recompor o vertical** para manter o texto essencial em y ≤ 1248 e x ≤ 780 abaixo de y 840 (ciclo novo, só com autorização do usuário).

Seja qual for o caminho, antes da entrega o CD precisa atualizar `entrega/relatorio-de-entrega.md` (D-4). As correções recomendadas, nenhuma bloqueante: V-1 e H-4 (MÉDIA); depois H-1 a H-7, V-2 a V-6 e C-1, D-1 a D-3, D-5 e D-6.
