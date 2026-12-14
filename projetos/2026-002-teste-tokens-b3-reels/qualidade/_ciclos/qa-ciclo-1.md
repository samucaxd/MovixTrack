# Relatório de QA — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste da medição de tokens (briefing B3). Nada aqui é publicação aprovada.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam
> Fontes lidas: `briefing/briefing.md`, `criacao/brief-producao.md`, `criacao/copy.md`, `production-plan.md`, `producao/recursos/LICENCAS.md`, `producao/arquivos-fonte/motion/reels-palma-da-mao/LEIAME.md`, `marca/tom-de-voz.md` (termos a evitar), `criacao/tokens.css` (escalas), `index.html` e `capa.html` (posições).

## Ciclo 1 — 2026-12-14

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1. Reels 15 s | `producao/renderizacoes/reels-palma-da-mao/reels-palma-da-mao-v01.mp4` | Sim | `node ferramentas/validar-midia.mjs <mp4> --formato instagram-reels` → **APROVADO** (1080×1920, h264 High, yuv420p, 30 fps, 15,000 s, 450 frames, 1,087 MB). Avisos: tamanho e duração máximos não verificados na spec (null); vídeo sem áudio (intencional, HIPÓTESE do CD). `ffmpeg -i <mp4> -f null -` → decodifica sem erro. |
| 1. Reels (fonte) | `producao/arquivos-fonte/motion/reels-palma-da-mao/` | Sim | `npx hyperframes@0.10.23 check` → **Check passed**, 0 erros. Avisos: 7× `nested_structure_needs_subcomposition`, 1× `timeline_track_too_dense` (lint estrutural, sem efeito no render); 2× `outside_safe_zone` (hook, margem Shorts/TikTok, t=0,833 s); 1× `first_frame_empty`; `audio_none` (info). Contraste: 9/9 textos passam WCAG AA. Relatório: `.hyperframes/artifacts/checks/0dcc1061-1417-46ad-a302-c353ad65babf.json`. |
| 2. Capa | `producao/renderizacoes/reels-palma-da-mao/capa-reels-v01.png` | Sim | `node ferramentas/validar-midia.mjs <png> --formato tiktok-capa` → **APROVADO** (1080×1920, PNG, 1,124 MB). Aviso: tamanho máximo não verificado. |
| 3. Legenda | `criacao/copy.md` § "Legenda — Instagram" | Sim (texto) | Sem validador. 202 caracteres com quebras, 4 hashtags, 1 CTA. O arquivo `entrega/legendas/legenda-reels.txt` do plano ainda não existe (cópia prevista pelo Creative Director na entrega; ver item 5). |

Specs: `ferramentas/formatos.json` com `verificado_em: 2026-12-08` (6 dias, dentro do prazo de 90 dias).

Inspeção visual: frames a 1 fps (`qualidade/frames/f1s-01..15.png`, folha `contato-1fps.png`), momentos-chave (`t-0`, `t-0.1`, `t-0.3`, `t-3.0`, `t-3.7`, `t-5.9`, `t-8.5`, `t-9.5`, `t-11.0`, `t-12.0`, `t-12.4`, `t-12.9`, `t-13.5`, `t-ultimo`; folha `contato-momentos.png`), zoom da borda direita do hook (`zoom-hook-borda-direita.png`, linha vermelha = x 888) e a capa em tamanho real.

### Medições de zona segura (estúdio: x 120–888 / y 288–1248)

Medição por pixels sólidos (R+G+B > 600 para branco; G > 150 e R < 120 para teal), resolução total:

| Peça / momento | Elemento | Extensão medida | Situação |
|---|---|---|---|
| Vídeo, 0,3–2,25 s (`t-0.3.png`, `f1s-02.png`) | Hook, linha 1 "Onde está o seu" | x 187–**893**, y 677–871 | **Fora em 5 px à direita** (colunas x 889–893 com 52 px sólidos cada, haste do "u" de "seu") |
| Capa (`capa-reels-v01.png`) | Hook, linha 1 | x 187–**893**, y 430–620 | **Fora em 5 px à direita** (mesma escala de 96 px) |
| Vídeo, cenas 2–3 | Texto + objeto + concha | x 196–882, y 330–912 (texto a partir de y 320) | Dentro |
| Vídeo, cena 4 | Texto + horizonte | x 270–808, y 572–890 | Dentro |
| Vídeo, cenas 5–6 | Logo + tagline/CTA + traço | x 208–870, y 590–930 | Dentro |
| Capa | Objeto, ponto, logo | até y 1173 | Dentro |

Causa: o hook é centrado em x 540; com a zona do estúdio assimétrica (120–888), a largura útil de um bloco centrado é 2 × (888 − 540) = **696 px**. A linha 1 a 96 px mede ≈ 706 px. O comentário de `criacao/tokens.css` ("mede aprox. 761 px de 768") compara com a largura total da zona (768), não com a largura útil centrada, e o `LEIAME.md` repete a premissa ("761 px; dentro de x 120-888 do brief"). A medição no render desmente as duas.

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os 3 entregáveis existem; 9:16, 15 s, motion sem filmagem e sem locução; hook literal do briefing legível até 0,3 s; CTA "Conheça o Movix Track" de 12,5 s ao último frame; nenhuma descrição técnica. −1: composição "segura para a interface do Reels" não cumprida no hook (5 px, ver item 1). |
| Identidade da marca | 20 | 17 | Paleta e tokens aplicados (fundo noite, texto branco, teal só em "?", ponto, interruptor, horizonte e traço); Inter OFL conforme a HIPÓTESE do CD; logo `logo-preto.png` sem alteração (SHA-256 idêntico ao de `marca/`), contraste do "Movix" azul (75,126,242) sobre o fundo (10,28,95) ≈ 4,2:1; nenhum "rastreador", nenhum medo, nenhuma promessa absoluta; sem pin, mapa, radar ou HUD no vídeo. −3: na capa, o ponto teal com brilho fica sozinho no centro da tela do objeto logo abaixo de "Onde está o seu carro agora?" e, sem o interruptor que o desambigua no vídeo (cena 3), lê como o "ponto de localização" de um app de mapa (item 2). |
| Qualidade visual | 20 | 17 | Hierarquia clara, uma ideia por cena, contraste AA em 9/9 textos, movimento contido sem glitch nem corte seco, CTA imóvel de 12,9 s ao fim (diferença máxima 5/255 entre `t-12.9` e `t-ultimo`, só ruído de compressão). −2: hook transborda a coluna segura (item 1). −1: nas cenas 4–6, a metade inferior (y ≈ 950–1920) fica vazia e o peso visual sobe demais; aceitável pela UI do Reels, mas a cena 4 parece incompleta depois que o objeto some (`f1s-09.png`). |
| Qualidade da comunicação | 15 | 14 | Ortografia e acentuação corretas em todas as cartelas, na capa e na legenda ("está", "mão", "Você", "veículo", "Conheça"). Hook forte e sem alarme; CTA único. Nenhum número, cliente, depoimento ou função técnica. −1: "A calma de quem sabe." é ambíguo fora de contexto (o próprio `copy.md` prevê reserva); não bloqueia. |
| Qualidade técnica | 15 | 14 | MP4 H.264 High, yuv420p, 30 fps constantes, 450 frames, 15,000 s, 1,09 MB; decodifica sem erro; capa PNG 1080×1920; fontes locais sem `local()` e iguais às de `producao/recursos/fontes/` (hash); fonte editável HyperFrames presente e com check aprovado. −1: frame 0 vazio (`t-0.png`, `first_frame_empty`), aceito pelo brief (hook até 0,3 s) porque a capa serve de miniatura, mas depende de a capa ser enviada na publicação; lint estrutural com 8 avisos. |
| Adequação à plataforma | 5 | 3 | Specs atuais (verificadas há 6 dias); texto de capa dentro do recorte 3:4 da grade (y 240–1680); legenda com hook de 28 caracteres antes do "mais", sem @ nem link. −2: hook 5 px fora da zona segura do estúdio no vídeo e na capa. |
| **Total** | **100** | **89** | |

### Falhas críticas

- [x] **FC-4 — Texto essencial fora da zona segura.** O hook (texto essencial: é a mensagem do briefing e o título da capa) ultrapassa x 888 em 5 px no vídeo (0,3–2,25 s) e na capa. Valor medido: borda direita em x 893. Evidência: `qualidade/frames/zoom-hook-borda-direita.png`, `t-0.3.png`, `capa-reels-v01.png`. O impacto prático é pequeno (os botões do Reels começam bem à direita disso) e a correção é trivial, mas a regra é objetiva e a nota não compensa.
- Demais falhas críticas verificadas e ausentes: nenhum dado inventado; ortografia correta em headline, CTA e marca; dimensões e arquivos íntegros; licenças registradas (Inter OFL com texto integral, logo da marca, GSAP em nota); sem cópia de concorrente; nenhuma credencial nos arquivos do projeto; marcação `[DADOS DE DEMONSTRAÇÃO]` presente nos documentos do projeto; nada publicado nem agendado.

### Problemas encontrados

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1a | Sistema visual (tokens) | `criacao/tokens.css` linha 51: `--escala-hook: 96px` com comentário "761px de 768". Bloco centrado em x 540 só tem 696 px úteis dentro de x 120–888; a linha 1 renderiza com 706 px | CRÍTICA | art-director | Redefinir a escala do hook (ou o tracking) para a linha "Onde está o seu" caber em ≤ 696 px com folga (ex.: ≤ 92 px, ≈ 676 px estimados) e corrigir o comentário do token para a largura útil centrada. |
| 1b | Reels + capa | `reels-palma-da-mao-v01.mp4` 0,3–2,25 s e `capa-reels-v01.png`: hook x 187–893 (5 px além de x 888) | CRÍTICA | motion-director | Aplicar o token corrigido em `index.html` e `capa.html`; renderizar como `reels-palma-da-mao-v02.mp4` e `capa-reels-v02.png` (sem sobrescrever v01); medir a borda direita do hook (≤ 888) antes de devolver. |
| 2 | Capa | `capa-reels-v01.png`: ponto teal de 28 px com brilho, sozinho no centro do objeto (x 526–554, y 846–874), abaixo da pergunta "Onde está…": lê como marcador de localização de mapa | MÉDIA | art-director (decisão) → motion-director (execução) | Mudar o estado do ponto na capa para um que não pareça localizador. Exemplos: o interruptor da cena 3 com o ponto já deslizado, ou o traço/horizonte da cena 4. Manter hook, objeto e logo. |
| 3 | Documentação de motion | `LEIAME.md`: "`outside_safe_zone` do hook (761 px; dentro de x 120-888 do brief…)" — afirmação desmentida pela medição (x 893) | BAIXA | motion-director | Atualizar o LEIAME com a medição real após a correção. |
| 4 | Licenças | `producao/recursos/LICENCAS.md`: GSAP 3.15.0 está só na nota de rodapé, fora da tabela | BAIXA | motion-director | Incluir GSAP como linha da tabela (origem npm, licença padrão GreenSock/Webflow, link, onde é usado). |
| 5 | Legenda (entrega) | `entrega/legendas/` só contém `.gitkeep`; `production-plan.md` prevê `legenda-reels.txt` | BAIXA | creative-director (dono pelo plano) | Copiar a legenda de `copy.md` na montagem da entrega. Texto aprovado neste QA, sem alterações. |
| 6 | Reels (publicação) | `t-0.png` vazio (`first_frame_empty`) | BAIXA | creative-director (instrução de entrega) | No pacote final, avisar que a capa precisa ser enviada como miniatura; sem ela, a prévia automática pode pegar o frame vazio. Sem mudança na peça. |

Não exigem correção: lint `nested_structure_needs_subcomposition` e `timeline_track_too_dense` (estrutura do projeto, sem efeito no render); ausência de trilha (decisão do CD registrada; validador só avisa).

### Decisão

**REPROVADO** — nota 89/100, mas com 1 falha crítica (FC-4: hook 5 px fora da zona segura no vídeo e na capa). Correções obrigatórias para o ciclo 2: itens 1a (art-director) e 1b (motion-director). Item 2 é recomendado no mesmo ciclo porque também mexe na capa. Itens 3–6 são baixos. No ciclo 2 o QA reavalia vídeo (cena 1 e regressões de layout em todas as cenas que usam a escala) e capa; legenda e licenças mantêm as notas deste ciclo se não mudarem.
