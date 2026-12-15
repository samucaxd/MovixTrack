# Relatório de QA — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste de medição de tokens.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-15

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1 · Reels 15 s | `producao/renderizacoes/reels-onde-esta/reels-onde-esta-v01.mp4` | Sim | `node ferramentas/validar-midia.mjs <mp4> --formato instagram-reels` → **APROVADO** · 1080×1920, h264, yuv420p, 30 fps, 15,0 s, AAC 48 kHz, 2,61 MB. Avisos: limites de tamanho/duração não verificados (null em `formatos.json`); loudness -70 LUFS (silêncio digital por decisão do CD — aceito, ver nota) |
| 1 · Reels (integridade) | idem | — | `ffprobe` → 450 quadros, vídeo e áudio com 15,000 s; `ffmpeg -f null` → decodificação completa sem erro |
| 1 · Reels (composição) | `producao/arquivos-fonte/motion/reels-onde-esta/` | — | `npx hyperframes@0.10.23 check` → **Check passed**: 0 erros/0 avisos em layout, motion, craft; contraste 20/20 WCAG AA; áudio: info `audio_none` (esperado) |
| 2 · Capa | `producao/renderizacoes/reels-onde-esta/capa-reels-onde-esta-v01.png` | Sim | `node ferramentas/validar-midia.mjs <png> --formato tiktok-capa` → **APROVADO** · 1080×1920 PNG, 1,67 MB (aviso: tamanho máx. não verificado). `instagram-reels` só aceita mp4; `tiktok-capa` tem as mesmas dimensões e zona segura — aceito |
| 3 · Legenda | `criacao/copy.md` → *Legenda (Instagram)* | Sim | Leitura integral (≈ 245 caracteres, 4 hashtags) |

Especificações: `ferramentas/formatos.json` verificado em 2026-12-08 (7 dias; dentro da janela de 90 dias).

Inspeção visual: 21 quadros-chave extraídos com FFmpeg (0,0 · 0,3 · 0,7 · 1,5 · 3,15 · 3,5 · 4,3 · 4,9 · 5,6 · 5,9 · 6,6 · 7,3 · 8,5 · 9,5 · 10,5 · 11,3 · 12,1 · 12,6 · 13,0 · 13,6 · 14,9 s) + varredura a 10 fps da faixa de texto (y 0–880) para medir tempo de leitura; capa inteira, recorte 3:4 (y 240–1680) e recorte 1:1 (y 420–1500).

Medições de posição (pixels claros do texto):

| Quadro | Caixa do texto (x0, y0, x1, y1) | Zona segura (x 120–888, y 288–1248) |
|---|---|---|
| 0,0 s "Onde está" | 316, 456, 764, 532 | OK |
| 0,7 s pergunta completa | 300, 456, 782, 764 | OK |
| 4,9 s cena 2 | 258, 586, 822, 744 | OK |
| 6,6 s "Na palma da mão." | 208, 680, 874, 760 | OK (dentro de 192–888 do brief) |
| 9,5 s cena 4 (80 px) | 226, 602, 854, 760 | OK |
| 12,1 s cena 5a | 296, 492, 786, 760 | OK |
| 14,9 s logo + CTA | 226, 600, 856, 814 | OK (CTA ≤ y 840) |
| Capa — todo o conteúdo | 262, 652, 820, 1360 | OK; dentro de y 400–1520 e dos recortes 3:4 e 1:1 |

Tempo de leitura medido (frase completa na tela): cena 1 de 0,6 a 3,1 s (2,5 s; gancho completo em 0,6 s) · cena 2 de 4,8 a 5,9 s (**1,1 s**; parcial desde 3,7 s) · cena 3 de 6,7 a 8,1 s (1,4 s; parcial desde 6,2 s) · cena 4 de 8,9 a 10,7 s (1,8 s) · cena 5a de 11,7 a 12,5 s (**0,8 s**; parcial desde 10,9 s) · cena 5b de 13,3 a 15,0 s (1,7 s; parado a partir de ~13,4 s).

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Os três entregáveis existem; mensagem, 15 s, 9:16, sem filmagem/locução, composição centralizada no eixo 540 e textos literais de `copy.md`. Conceito "o ponto da pergunta" executado: ponto teal do "?" fica sozinho (3,5 s), cai e pousa no celular (5,9 s) e vira o marcador (6,6 s). Desvios de tempo ≤ 0,3 s justificados no storyboard. −1: cena 5a com leitura curta frente ao critério "gancho/cartelas legíveis sem som". |
| Identidade da marca | 20 | 18 | Paleta de `tokens.css` (fundo azul-escuro, texto branco, teal só no ponto e no marcador); logo oficial `logo-preto.png` (versão para fundo escuro, idêntica byte a byte ao original, sem recolorir/recortar); tagline com grafia CONFIRMADA; nenhum termo a evitar ("rastreador", GPS, tempo real, medo). −2: tipografia substituta (Inter Display; Lufga PENDENTE) e voz ainda PROVISÓRIA — aceitável, mas não é a identidade final. |
| Qualidade visual | 20 | 17 | Hierarquia clara (gancho 104 px é a maior cartela; logo antes do CTA), contraste aprovado (20/20 AA), acabamento limpo, transição motivada pela continuidade do ponto, fecho parado ~1,6 s. −2: tagline 5a completa só ~0,8 s; cena 2 completa ~1,1 s com pausa de 0,5 s em "está com ." (4,2–4,7 s). −1: no quadro 0 o ponto teal aparece isolado ~200 px abaixo de "Onde está", antes de o "?" existir (lido como ponto solto por 0,6 s); na capa, o ponto de 18 px some em miniatura de grade. |
| Qualidade da comunicação | 15 | 14 | Gancho em pergunta direta, completo em 0,6 s; CTA único "Conheça o Movix Track" correto; ortografia e gramática sem erros (vídeo, capa e legenda); nenhum dado, número ou promessa absoluta; mensagem sustentada por `perfil-da-marca.md` ("na palma da mão", CONFIRMADO). −1: tagline lida às pressas (0,8 s completa). |
| Qualidade técnica | 15 | 15 | MP4 e PNG aprovados no validador; decodificação íntegra; `hyperframes check` sem erros; fontes editáveis (HTML/CSS + tokens) versionadas; áudio AAC presente conforme exigido. Loudness -70 LUFS é silêncio digital por decisão registrada do CD (sem trilha licenciada) — não penalizado. |
| Adequação à plataforma | 5 | 4 | Zona segura respeitada por todo o texto; 9:16, 30 fps; capa legível nos recortes 3:4 e 1:1. −1: Reels sem som é pouco nativo (a própria plataforma favorece áudio); decisão a tomar na publicação. Cartão decorativo sem texto passa ~23 px de y 1248 (medido no quadro 14,9 s: base ≈ y 1271) — sem impacto de leitura. |
| **Total** | **100** | **92** | |

### Falhas críticas

- [x] Nenhuma

Verificado item a item: sem informação falsa ou não confirmada (nenhum dado, número ou cliente na peça); sem erro em headline/CTA/nome da marca; dimensões e arquivos íntegros; texto essencial na zona segura; assets com licença registrada em `producao/recursos/LICENCAS.md` (Inter/Inter Display OFL 1.1 com texto integral junto das fontes em `producao/recursos/fontes/` e em `assets/fontes/`; logo da marca; ilustração, grão e silêncio próprios; GSAP Standard License); sem cópia de concorrente; nenhuma credencial nos arquivos do projeto; marcação `[DADOS DE DEMONSTRAÇÃO]` presente nos documentos do projeto (as peças não contêm dados fictícios); nenhuma publicação feita.

### Problemas encontrados

Nenhum é bloqueante. São recomendações para uma eventual v02 ou para a decisão de publicação.

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Reels | `reels-onde-esta-v01.mp4` · cena 5a · tagline completa de 11,7 a 12,5 s (~0,8 s); presença total 10,9–12,5 s | MÉDIA | motion-director | Se houver v02: dar ≥ 1,5 s à tagline completa (entrada mais rápida, em bloco por linha, ou saída mais tarde), mantendo ≥ 2 s de CTA. Alternativa de roteiro: versão sem tagline prevista em `copy.md` (decisão do CD). |
| 2 | Reels | idem · cena 2 · frase completa de 4,8 a 5,9 s (~1,1 s); de 4,2 a 4,7 s a tela mostra "A resposta / está com ." | BAIXA | motion-director | Opcional: antecipar "você." em ~0,2–0,3 s, se o ponto já tiver saído da linha de base. |
| 3 | Reels | idem · 0,0–0,6 s · ponto teal sozinho em (≈ 590, 730) antes de o "?" aparecer | BAIXA | motion-director | Opcional: o ponto entra junto com "agora?" ou com opacidade baixa até 0,6 s. Aceito como está pelo brief ("ponto desde o quadro 0"). |
| 4 | Reels | idem · 11,0–15,0 s · cartão decorativo branco (sem texto) com base ≈ y 1271, 23 px além de y 1248 | BAIXA | motion-director | Aceito: elemento decorativo, sem texto, não é falha. Ajuste só se houver v02 (aproximação 1,03 ou cartão 25 px acima). |
| 5 | Reels | idem · áudio -70 LUFS (silêncio digital) | BAIXA | Creative Director | Não é erro (decisão registrada). Na publicação autorizada, avaliar trilha da biblioteca da plataforma ou trilha com licença verificada. |
| 6 | Estúdio | `ferramentas/formatos.json` sem ID de capa para `instagram-reels` (capa validada como `tiktok-capa`) | BAIXA | Creative Director | Avaliar criar o ID `instagram-reels-capa` e atualizar `documentacao/` e o validador. |

### Notas sobre os pontos deixados pelo motion-director

1. Tempos até 0,3 s fora do brief: aceitos (justificados, sem perda de mensagem). Leitura curta: cena 2 aceitável (BAIXA); cena 5a abaixo do ideal (MÉDIA), mas a tagline tem 5 palavras curtas e já conhecidas, e o fecho seguinte reforça a marca. Não reprova.
2. Cartão decorativo ~23 px além de y 1248: confirmado (base ≈ y 1271); não é texto essencial, portanto não é falha crítica.
3. Loudness -70 LUFS: confirmado como silêncio digital por decisão do CD; o aviso do validador fica registrado e não é penalizado.
4. Capa em `tiktok-capa`: aceito (mesmas dimensões e mesma zona segura).

Observação de processo: o `hyperframes check` criou `.hyperframes/artifacts/` na pasta-fonte; está coberto pelo `.gitignore` (linha 42).

### Decisão

**APROVADO** — 92/100, nenhuma falha crítica. Os itens 1–6 são recomendações; nenhum impede a entrega para aprovação humana. A publicação continua dependendo de autorização explícita do usuário.
