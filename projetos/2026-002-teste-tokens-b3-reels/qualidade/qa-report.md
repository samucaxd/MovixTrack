# Relatório de QA — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste da medição de tokens (briefing B3). Nada aqui é publicação aprovada.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam
> Ciclo anterior: `qualidade/_ciclos/qa-ciclo-1.md` (89/100, REPROVADO por FC-4).
> Fontes lidas neste ciclo: `qualidade/_ciclos/qa-ciclo-1.md`, `producao/arquivos-fonte/motion/reels-palma-da-mao/LEIAME.md`, `criacao/brief-producao.md` (§Visual, §Capa, §Não fazer), `criacao/tokens.css` (escalas e tokens da capa), `index.html` (tamanhos das cartelas), `producao/recursos/LICENCAS.md`, `entrega/legendas/legenda-reels.txt`, `criacao/copy.md` § "Legenda — Instagram", `documentacao/formatos-redes-sociais.md` § "Zona segura vertical".

## Ciclo 2 — 2026-12-14 (incremental, último ciclo automático)

Escopo: verificar as correções do ciclo 1 (itens 1a, 1b, 2, 3, 4, 5) e o que elas podem afetar: todas as cenas com texto do vídeo, por causa dos tokens alterados, e a capa inteira. Partes sem mudança mantêm a avaliação do ciclo 1: copy das cartelas, ortografia, tom, fatos, movimento e timing, logo e licença da Inter.

### Validações automáticas (comando e resultado)

| Peça | Comando | Resultado |
|---|---|---|
| Reels v02 | `node ferramentas/validar-midia.mjs producao/renderizacoes/reels-palma-da-mao/reels-palma-da-mao-v02.mp4 --formato instagram-reels` | **APROVADO**: 1080×1920, h264, yuv420p, 30 fps, 15 s, 1,072 MB. Avisos: limites de tamanho e duração não verificados (null na spec); sem áudio (intencional). |
| Reels v02 | `ffprobe -count_frames` e `ffmpeg -v error -i <mp4> -f null -` | H.264 High, 450 frames, 15,000 s, 30/1. Decodifica sem erro (exit 0). |
| Capa v02 | `node ferramentas/validar-midia.mjs producao/renderizacoes/reels-palma-da-mao/capa-reels-v02.png --formato tiktok-capa` | **APROVADO**: 1080×1920, PNG, 1,119 MB. Aviso: tamanho máximo não verificado. |
| Fonte HyperFrames | `npx hyperframes@0.10.23 check` (em `producao/arquivos-fonte/motion/reels-palma-da-mao/`) | **Check passed**: 0 erros. Lint: os mesmos 8 avisos estruturais do ciclo 1 (7× `nested_structure_needs_subcomposition`, 1× `timeline_track_too_dense`). Layout: 1× `outside_safe_zone` (ver abaixo; o ciclo 1 tinha 2). Contraste: 9/9 AA. Craft: `first_frame_empty`. Áudio: `audio_none` (info). Relatório: `.hyperframes/artifacts/checks/f598b556-1e26-488f-91f8-4ec8bc2b0115.json`. |

Specs: `ferramentas/formatos.json` com `verificado_em: 2026-12-08`, 6 dias, dentro do prazo de 90.

### Medição por pixels (zona do estúdio: x 120–888 / y 288–1248, e x ≤ 780 abaixo de y 840)

Critério de tinta: branco quando R+G+B > 600; teal quando G > 150 e R < 120. Medido em resolução total. Frames de `reels-palma-da-mao-v02.mp4`: 0 · 0,1 · 0,3 · 0,833 · 2,0 · 2,3 · 3,7 · 4,4 · 5,9 · 7,2 · 8,5 · 9,7 · 11,0 · 12,2 · 12,9 · 14,8 · 14,966 s, mais `capa-reels-v02.png`. Evidência em `qualidade/frames/c2-*.png` (folha `c2-contato.png`).

Correção de escopo em relação ao ciclo 1: `documentacao/formatos-redes-sociais.md` e `formatos.json` (`x_max_abaixo_de_840: 780`) estreitam a zona para x ≤ 780 abaixo de y 840. O ciclo 1 não mediu esse estreitamento. Neste ciclo ele foi medido em todos os frames acima.

| Peça / momento | Elemento | Tinta medida | Folga mínima | Situação |
|---|---|---|---|---|
| Vídeo 0,3–2,3 s | Hook, linha 1 "Onde está o seu" (88 px) | x 216–**863**, y 677–774 | 25 px (dir.) | Dentro. Corrigido: era x 893. |
| Vídeo 0,3–2,3 s | Hook, linha 2 "carro agora?" | branco x 285–795; "?" teal x 756–796, y 771–**835** | 93 px de x 888. O "?" termina 5 px acima de y 840. Abaixo de y 840 só aparece o descendente do "g" (x 571–614, y 841–854): 166 px de folga até x 780 | Dentro |
| Vídeo 4,4 s | C2 "A resposta cabe / na palma da mão." | x 219–860, y 332–488 | 28 px (dir.); 44 px (topo) | Dentro, sem mudança |
| Vídeo 5,9 e 7,2 s | C3 "Você no comando." (78 px) | x 204–**873**, y 329–389 | 15 px (dir.) | Dentro |
| Vídeo 8,5 e 9,7 s | C4 + horizonte | texto x 270–808, y 572–728; horizonte x 300–779, y 879–880 | horizonte a 1 px de x 780 (decorativo) | Dentro |
| Vídeo 11,0 e 12,2 s | C5 logo + tagline + traço | x 208–870, y 589–930. Abaixo de y 840: x 310–**770** | 18 px (dir., linha 1); **10 px** de x 780 ("Nossa tecnologia.") | Dentro, folga apertada |
| Vídeo 12,9–14,966 s | C6 CTA + logo + traço | x 340–745, y 589–930 | 35 px de x 780 | Dentro |
| Capa | Hook | x 216–863, y 430–607 | 25 px (dir.) | Dentro. Corrigido: era x 893. |
| Capa | Objeto, interruptor, logo | até y 1173. Abaixo de y 840: nenhuma tinta além de x 780 | n/a | Dentro |
| Todos | Fora da zona | 0 px em x > 888, 0 px em x < 120, 0 px em y < 288, 0 px em x > 780 com y 841–1248 | n/a | n/a |

Os valores batem com a tabela do `LEIAME.md` (diferença ≤ 1 px).

Sobre o aviso `outside_safe_zone` que restou no check: ele mede a caixa CSS da linha "carro agora?" (bbox x 281–799, y 751,5–857,5), cuja parte de baixo cruza y 840 com a borda direita em 799. A tinta não passa de 780 abaixo de y 840: o "?" fica acima de y 835 e o descendente do "g" vai só até x 614. É falso positivo da caixa, sem texto na faixa da barra de ações. Isso não é falha crítica.

### Verificação das correções do ciclo 1

| # | Correção pedida | Verificação | Status |
|---|---|---|---|
| 1a | Token do hook ≤ 696 px úteis, com comentário corrigido | `criacao/tokens.css` l. 51–52: `--escala-hook: 88px`, comentário com a largura útil centrada (696) e a tinta medida (649 px). `--texto-max: 696px`. `assets/tokens.css` do motion é igual, exceto pelo caminho das fontes (`diff`). | **Resolvido** |
| 1b | Hook ≤ x 888 no v02 e na capa, sem sobrescrever o v01 | Tinta até x 863 nos dois. v01 preservados ao lado dos v02. | **Resolvido** (FC-4 eliminada) |
| 2 | Capa sem ponto sozinho com leitura de localizador | Ponto teal sólido x 556–573, y 851–868, centro (564,5; 859,5). Pílula com borda em x 490–589 e y ≈ 835–884. O ponto fica inteiro dentro da pílula, do lado direito ("ligado"), como no fim da cena 3. Spec do brief: centro (565, 860), pílula 100×50 em (540, 860). Visualmente lê como interruptor, não como pin (`c2-capa-zoom-interruptor.png`). | **Resolvido** |
| 3 | LEIAME com medidas reais | Premissa errada reconhecida e tabela de tinta por linha com folgas. Os valores conferem com este QA. Falta registrar o limite de 780 abaixo de y 840 (item B2). | **Resolvido** |
| 4 | GSAP na tabela de licenças | Linha GSAP 3.15.0: origem npm, licença padrão GSAP, link e uso. | **Resolvido** |
| 5 | Legenda em `entrega/legendas/legenda-reels.txt` | O texto é idêntico ao bloco de `copy.md` § "Legenda — Instagram" (5 parágrafos e 4 hashtags), com a linha `[DADOS DE DEMONSTRAÇÃO] — remover esta linha antes de usar a legenda` no topo. A marcação cumpre a regra 3. A remoção antes do uso fica com o CD na entrega. | **Resolvido** |
| 6 | Aviso de capa como miniatura | Sem mudança na peça, como combinado. `first_frame_empty` continua (frame 0 vazio, `t-0.png`). O CD vai declarar isso na entrega. | Aceito (pendente na entrega) |

### Regressões verificadas

- Cena 3 a 78 px (antes 80): sem corte, ortografia igual, hierarquia mantida. A diferença de 2 px para as cartelas de 80 px das cenas 2 e 4 não é perceptível, já que as cenas nunca aparecem juntas.
- Hook a 88 px: continua sendo o maior texto do vídeo e domina a cena 1. Entra inteiro até 0,3 s: em 0,1 s já está a 2 px da posição final.
- Capa: hierarquia hook → interruptor → logo mantida. Nada de pin, mapa, radar ou anel. O logo segue sem alteração.
- Cenas 2, 4, 5 e 6: extensões iguais às do ciclo 1. Sem regressão.

### Pontuação

| Critério | Peso | Ciclo 1 | Ciclo 2 | Justificativa |
|---|---:|---:|---:|---|
| Aderência ao briefing | 25 | 24 | **25** | O −1 do ciclo 1 (hook fora da composição segura) foi resolvido. Os 3 entregáveis existem e estão íntegros. Copy literal. |
| Identidade da marca | 20 | 17 | **20** | O −3 do ciclo 1 (ponto da capa lido como localizador) foi resolvido: a capa mostra o interruptor ligado, conforme o §Capa e o "Não fazer" do brief. O resto não mudou desde o ciclo 1 (paleta, Inter, logo sem alteração, tom sem medo nem absolutos). |
| Qualidade visual | 20 | 17 | **19** | O −2 do hook foi resolvido. Mantido o −1 do ciclo 1: metade inferior vazia nas cenas 4–6 (`f1s-09.png` do ciclo 1, igual no v02). |
| Qualidade da comunicação | 15 | 14 | **14** | Copy sem mudança. Mantida a nota do ciclo 1 (−1: "A calma de quem sabe." é ambíguo fora de contexto). A legenda entregue é idêntica à aprovada. |
| Qualidade técnica | 15 | 14 | **14** | v02 íntegro (450 frames, decodifica sem erro), capa PNG certa e check aprovado. Mantido o −1 do ciclo 1: frame 0 vazio, que depende de a capa ir como miniatura, e lint estrutural. A cena 3 usa 78 px literal fora do token (item B1), sem desconto adicional. |
| Adequação à plataforma | 5 | 3 | **4** | Hook dentro da zona no vídeo e na capa, e zona com estreitamento de 780 respeitada em todos os frames. −1: a prévia automática depende do envio da capa (frame 0 vazio), e a tagline da cena 5 fica a 10 px do limite de 780. |
| **Total** | **100** | **89** | **96** | |

### Falhas críticas

Nenhuma.

- FC-4 (ciclo 1) **eliminada**: hook com tinta até x 863 no vídeo e na capa. Nenhum pixel de texto fora da zona do estúdio, incluindo o estreitamento para 780 abaixo de y 840.
- As demais foram reconferidas no que mudou. Licenças: GSAP entrou na tabela, Inter OFL e logo sem mudança. A marcação `[DADOS DE DEMONSTRAÇÃO]` está em `qa-report.md`, `LEIAME.md`, `brief-producao.md` e `legenda-reels.txt`. Nenhuma credencial nos arquivos lidos. Nada publicado nem agendado. Nenhum dado novo inventado, porque a copy não mudou.

### Observações (não bloqueiam; registro para o próximo projeto)

| # | Peça | Evidência | Severidade | Agente responsável | Sugestão |
|---|---|---|---|---|---|
| B1 | Fonte de motion / tokens | `index.html` l. 18: `#t3 { font-size: 78px; }` literal, enquanto `brief-producao.md` §Visual e `tokens.css` dizem "cartela 80" | BAIXA | art-director (decisão) → motion-director | Registrar a exceção da cena 3 como token (ex.: `--escala-cartela-longa: 78px`) ou anotá-la no `art-direction.md` |
| B2 | Documentação de motion | `LEIAME.md`: a tabela mede folgas só contra x 888 e não cita o limite x 780 abaixo de y 840 (`documentacao/formatos-redes-sociais.md` l. 62). Este QA mediu e passou. A tagline da cena 5 fica a 10 px desse limite. | BAIXA | motion-director | Incluir a coluna "folga até 780 (y > 840)" nas próximas medições |
| B3 | Publicação | `first_frame_empty` (frame 0 vazio) | BAIXA | creative-director | Já previsto: avisar na entrega que a capa deve ir como miniatura |
| B4 | Legenda | Primeira linha `[DADOS DE DEMONSTRAÇÃO] — remover…` em `legenda-reels.txt` | BAIXA | creative-director | Remover só no uso real, com o projeto fora do modo demonstração |

### Decisão

**APROVADO**: nota **96/100**, sem falha crítica. Pacote liberado para o Creative Director apresentar ao usuário: `reels-palma-da-mao-v02.mp4`, `capa-reels-v02.png` e `entrega/legendas/legenda-reels.txt`. Os v01 ficam preservados e não devem ser entregues. Aprovação de QA não é autorização de publicação: publicar ou agendar exige pedido explícito do usuário.
