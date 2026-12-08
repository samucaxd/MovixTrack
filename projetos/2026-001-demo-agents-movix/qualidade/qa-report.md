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
