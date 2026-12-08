# Relatório de QA — Lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> Projeto: `2026-001-lancamento-solucao-ia-demo` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam
> **[DADOS DE DEMONSTRAÇÃO]**: DemoTech Soluções e Pulso IA são fictícios. Nada foi publicado nem agendado; nenhuma API de publicação foi chamada.

## Ciclo 1 — 2026-12-08

Documentos lidos: `estado.md`, `briefing/briefing.md`, `estrategia/strategy.md`, `criacao/copy.md`, `criacao/roteiro-motion.md`, `criacao/creative-concept.md`, `criacao/art-direction.md`, `criacao/storyboard-motion-vertical.md`, `production-plan.md`, `producao/recursos/LICENCAS.md`. Especificações: `ferramentas/formatos.json` com `verificado_em` 2026-12-08, ou seja, 0 dias, dentro do limite de 90.

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1 · Post Instagram | `entrega/finais/post-instagram/post-instagram.png` | Sim | `validar-midia.mjs … --formato instagram-feed-retrato` → **APROVADO**: 1080×1350, PNG, 0,164 MB. Aviso: limite de tamanho não verificado |
| 2 · Carrossel LinkedIn (PDF) | `entrega/finais/carrossel-linkedin/carrossel-linkedin.pdf` | Sim | `--formato linkedin-documento-retrato` → **APROVADO**: 6 páginas de 810×1013 pt (4:5), 0,536 MB. Avisos: limite de tamanho e de páginas não verificados |
| 2 · Carrossel (PNGs) | `entrega/finais/carrossel-linkedin/slide-01..06.png` | Sim (6) | `--formato linkedin-imagem-retrato` → **APROVADO** nas 6: 1080×1350 PNG, de 0,103 a 0,162 MB. Aviso: dimensão de referência |
| 2 · PDF × PNGs | — | — | `pdfimages` + PSNR contra cada `slide-NN.png` → **idênticos** (PSNR = inf nas 6). `pdffonts`: nenhuma fonte; `pdftotext`: 6 caracteres; uma imagem 1080×1350 a 96 ppi por página. PDF **rasterizado**, sem camada de texto e sem tags |
| 3 · Motion vertical | `entrega/finais/motion-vertical/motion-vertical-v01.mp4` | Sim | `--formato instagram-reels --sem-loudness`, `tiktok-video` e `linkedin-video-vertical` → **APROVADO** nos 3: 1080×1920, H.264 High, yuv420p, bt709, SAR 1:1, 30 fps, 471 quadros, 15,70 s, 0,991 MB (529 kbps). Aviso: sem áudio (intencional, decisão registrada) |
| 3 · Motion: integridade | — | — | `ffmpeg -v error -f null` → decodifica sem erro. `blackdetect` → nenhum quadro preto. `moov` antes de `mdat` (faststart). `freezedetect` → trechos parados em 0,77–2,43, 4,07–5,73, 10,53–12,40 e 13,2 s até o fim, todos coerentes com o storyboard (texto pousado e quadro final) |
| 3 · Motion: HyperFrames | `producao/arquivos-fonte/motion/motion-vertical/` | Sim | `npx hyperframes@0.10.23 check` → **Check passed**, 0 erros. Avisos: `composition_file_too_large` (fila.html, 301 linhas), `timeline_track_too_dense` (titulos.html), `film_silent`, 2× `line_unread` (textos brutos das tiras "Oi, esqueci minha senha…" e "Bom dia, como exporto o…" ficam 1,10 e 1,30 s na tela). Contraste: 81/81 checagens AA. Também rodei `check --safe-zone reels` e `check --safe-zone tiktok`: Layout com 0 problemas nas duas |
| 3 · Motion: zona segura (medida) | quadros 0; 7,0; 11,5; 15,65 s | — | Caixa delimitadora medida por pixel (Python/PIL) acima de y 1264: x 120–875, y 310–1243. Entre y 840 e 1264: x 120–779. Encerramento: x 120–873, y 450–1243. **Tudo dentro de** y 288–1248, x 120–888, e x ≤ 780 abaixo de y 840. Fora da zona só fica a textura de tiras sem texto (y 1264–1493) |
| 3 · Capa | `entrega/finais/motion-vertical/motion-vertical-capa-v01.png` | Sim | `--formato tiktok-capa` → **APROVADO**: 1080×1920 PNG, 0,194 MB |
| Finais × renderizações | `entrega/finais/**` × `producao/renderizacoes/**` | — | `cmp` → os 10 arquivos são idênticos ao render |
| Fontes editáveis | `producao/arquivos-fonte/design/{post-instagram,carrossel-linkedin}/`, `producao/arquivos-fonte/motion/motion-vertical/` | Sim | HTML/CSS com `@font-face` apontando para fontes locais do projeto; HyperFrames + GSAP 3.15.0 local (`node_modules`, ignorado pelo git) |
| Legendas | `entrega/legendas/` | **Não** (só `.gitkeep`) | Textos existem em `criacao/copy.md` (legenda IG, post LinkedIn, legenda Reels), mas não foram exportados para a pasta de entrega prevista no `production-plan.md` |
| Credenciais | projeto inteiro | — | `grep` por api key, secret, token, password, Bearer, sk-, AKIA → nenhuma ocorrência |
| Marcação de demonstração | fontes + peças | — | `[DADOS DE DEMONSTRAÇÃO]` presente em todos os HTML-fonte e documentos. Os `peca.json` têm `"demo": true`, e os JSON restantes são configuração, sem dado de demonstração. Aviso visível "Peça de demonstração · dados fictícios" encontrado no post, nas 6 lâminas, na capa e em todos os quadros amostrados do motion |

Inspeção visual: li os 8 PNGs estáticos e a capa. Do motion, extraí quadros em 0; 0,3; 1; 2; 3; 4; 5; 6; 7; 7,5; 8; 9; 9,5; 10,5; 11,5; 12; 12,5; 13; 14; 15,5 e 15,65 s, além de sequências quadro a quadro em 12,3–12,6 s (inundação) e 12,7–13,2 s (entrada do CTA) e ampliações 2× do texto em movimento (6,9 s).

### Conferências pedidas pelos produtores

| # | Ponto | Veredito |
|---|---|---|
| a | **Texto de interface ilustrativo** | **Post e carrossel:** sem claim indevido. E-mail do cliente (lâmina 2): "Olá, fui cobrado duas vezes na fatura deste mês. Já tentei pelo chat e não tive resposta. Preciso que estornem o valor duplicado." É fala de cliente fictício, sem número, nome, ID, horário ou empresa real. Rascunho (lâminas 4–5): "Sentimos muito… Vamos verificar o lançamento e avisamos você assim que o estorno for confirmado." Promete só ação futura do time humano. Os rótulos E-MAIL/RESUMO/ASSUNTO/PEDIDO/RESPOSTA SUGERIDA/MAIS URGENTE/PODE ESPERAR são descritivos e sem métrica. Todas as lâminas com interface levam "Interface ilustrativa". **Motion:** as tiras (texto bruto, resumos, canais e níveis) estão OK. O rascunho, porém, diz "Olá! Vimos a cobrança em dobro na sua fatura. **Já pedimos a correção** e avisamos por aqui quando concluir." (quadros 9,0–12,3 s). Ele afirma uma ação já executada no momento em que a IA só "sugere" e o time ainda não decidiu. Pode ser lido como ação autônoma, que a estratégia proíbe ("prometer autonomia") e que a nota do roteiro pede para evitar. Também diverge do rascunho do carrossel. Ver problema #1 |
| b | **PDF rasterizado** | Aceitável para o LinkedIn, que exibe o documento como imagens, e a nitidez de 1080 px por página é adequada. Mas contraria a `art-direction.md` (Ferramenta por peça: "o texto continua selecionável no PDF"). Também perde acessibilidade e busca de texto no uso de sustentação previsto na estratégia (carrossel como peça de referência para abordagem comercial). Não bloqueante. Ver problema #9 |
| c | **"Seu time decide" (selo) + "Seu time revisa e decide." (título)** | A redundância existe: "Seu time" aparece 2 vezes no mesmo quadro entre 10,75 e 12,3 s. Ainda assim, o selo é componente fixo do sistema visual (art-direction › Elementos gráficos), e o título é a copy aprovada. A repetição reforça o pilar "humano no comando" e não confunde. Aceito; ajuste opcional. Ver problema #10 |
| d | **Composição na coluna esquerda/terço superior; fila esmaecida abaixo dos avisos** | A coluna x 120–780 é exigência da zona segura, que medi e está correta. O lado direito vazio fica sob os botões da interface da plataforma, então é aceitável nas cenas 1–5. O **encerramento** ficou mais compacto que o planejado: herói, linha e CTA ocupam y ≈ 420–810, contra y 420–1200 na art-direction. Isso deixa um vazio laranja de y ≈ 820 a 1180 dentro da zona segura e o rodapé isolado embaixo. Ver problema #5. A fila esmaecida abaixo dos avisos (y ≥ 1264) funciona como textura e não carrega informação. Ressalva leve: há chamados "depois" do urgente, o que relativiza o literal "no fim da fila". A art-direction previa isso ("fila longa") e o foco seletivo de 0,45–1,05 s resolve a leitura. Aceito |
| e | **15,7 s em vez de 15 s** | Aceito. A duração era HIPÓTESE no briefing, "~15 s" na estratégia e na art-direction, e o `production-plan.md` autoriza +0,3–0,5 s nas cenas 2 e 3. O ajuste foi registrado no storyboard e no `estado.md`, e o texto do roteiro não mudou. Sem impacto de plataforma. Só falta alinhar a documentação: a linha do entregável no `production-plan.md` ainda diz "15 s" |
| f | **Bitrate 0,53 Mbps** | Aceito para a peça atual. Arte chapada, 468 quadros P com média de 1,9 kB, 3 quadros I. Na ampliação 2× do quadro de reordenação (6,9 s), bordas de texto limpas, sem blocagem nem banding. As plataformas reencodam de qualquer forma. RECOMENDAÇÃO (não bloqueante): exportar um master de upload com mais margem (CRF menor ou ~4–8 Mbps) para reduzir a perda de geração na recompressão, principalmente nos desfoques. Ver problema #12 |

### Pontuação por peça

| Critério | Peso | Post IG | Carrossel LinkedIn | Motion vertical |
|---|---:|---:|---:|---:|
| Aderência ao briefing | 25 | 24 | 25 | 24 |
| Identidade da marca | 20 | 19 | 19 | 18 |
| Qualidade visual | 20 | 18 | 17 | 17 |
| Qualidade da comunicação | 15 | 14 | 14 | 12 |
| Qualidade técnica | 15 | 14 | 13 | 14 |
| Adequação à plataforma | 5 | 5 | 5 | 4 |
| **Total** | **100** | **94** | **93** | **89** |

Justificativas por peça:

- **Post IG (94).**
  - Briefing: headline, linha de apoio, CTA e assinatura fiéis à copy, e a ideia central completa num relance. −1 porque a palavra "lançamento" saiu da arte junto com o sobretítulo, por decisão do CD, e o anúncio de lançamento depende só da legenda.
  - Marca: paleta, tipos, rastro tracejado, selo e laranja restrito à decisão humana, exatamente como na art-direction.
  - Visual: hierarquia clara, contraste AA (tinta-3 sobre papel 4,79:1 nos avisos). −2 pelo vazio entre a linha de apoio e a fila (y ≈ 450–528) e pelo rodapé com três camadas de texto pequeno disputando a base.
  - Comunicação: sem erro de ortografia e CTA único. −1 pelo mesmo ponto do "lançamento".
  - Técnica: −1 pela pendência de licença das fontes copiadas (#8).
- **Carrossel (93).**
  - Briefing: arco capa → 3 passos → decisão → CTA completo, nas 6 lâminas previstas, com o texto da copy idêntico.
  - Marca: sistema coerente com o post. −1 porque o bloco do CTA usa `--cor-noite`, um token do motion, no modo papel. É aceitável, mas não está especificado.
  - Visual: −3.
    - A lâmina 6 tem um vazio de ~630 px entre título e corpo, e o bloco escuro em forma de botão destaca "Link no primeiro comentário." em vez da ação "Agende uma demonstração" (#6).
    - Na lâmina 3 o rastro ocupa uma 5ª posição que não existia na capa, que tem 4 tiras (#11).
    - O espaçamento vertical da lâmina 2 é irregular.
  - Comunicação: −1 pela hierarquia do CTA (#6).
  - Técnica: −2 pelo PDF rasterizado, sem texto nem tags (#9), e pela licença das fontes (#8).
- **Motion (89).**
  - Briefing: 9:16, mudo, legível sem som, gancho completo no quadro 0, CTA no fim. −1 pela documentação da duração.
  - Marca: −2. O CTA fica na tela ~2,5 s, contra "CTA na tela ≥ 3 s" na art-direction (#4). O layout do encerramento não segue a especificação (#5).
  - Visual: −3. Encerramento compactado no topo (#5); 2 quadros (~12,43–12,47 s) em que o aviso de demonstração fica em tinta sobre a noite, quase invisível, durante a inundação (#7); redundância do selo (#10).
  - Comunicação: −3 pelo rascunho "Já pedimos a correção", que sugere ação já tomada antes da decisão humana e diverge do carrossel (#1).
  - Técnica: arquivo íntegro, determinístico e com `check` aprovado. −1 pelos avisos `line_unread` e pelo bitrate sem margem para recompressão.
  - Plataforma: zona segura correta. −1 porque a capa ("Ordena a fila por urgência.") não traz nome do produto nem o gancho sugerido pela copy (#13), e o vídeo mudo pode ter alcance menor, risco registrado.

### Pontuação do pacote

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | As 3 peças pedidas existem, com uma ideia central e um CTA. −1: legendas não exportadas para `entrega/legendas/` (#2) |
| Identidade da marca | 20 | 19 | Coerência alta entre papel e noite, mesma tira, mesma gramática (posição, tracejado, laranja). Desvios pontuais do spec no motion (#4, #5) |
| Qualidade visual | 20 | 17 | Acabamento limpo e contraste AA verificado (81/81 no motion; tokens calculados nos estáticos). Composições com vazios pontuais (#5, #6) |
| Qualidade da comunicação | 15 | 13 | Copy aprovada reproduzida sem desvio e nenhum número, cliente, depoimento ou concorrente. Rascunho do motion com implicação de ação autônoma (#1) |
| Qualidade técnica | 15 | 13 | Todas as validações aprovadas, arquivos íntegros, fontes editáveis presentes. PDF sem texto (#9); fontes OFL/Apache redistribuídas sem o texto da licença em `producao/recursos/fontes/` (#8) |
| Adequação à plataforma | 5 | 5 | Specs verificadas hoje, zona segura medida, 4:5 com margens para o corte 3:4 da grade |
| **Total** | **100** | **91** | |

### Falhas críticas

- [x] **Nenhuma.**
  1. Nenhuma informação falsa apresentada como fato.
  2. Nenhum erro em headline, CTA, "Pulso IA" ou "DemoTech".
  3. Dimensões e proporções corretas, e arquivos íntegros.
  4. Nenhum texto essencial fora da zona segura (medido).
  5. Licenças das fontes e do GSAP verificadas e registradas em `LICENCAS.md`. Não há imagem, áudio ou 3D de terceiros.
  6. Nenhuma cópia de concorrente.
  7. Nenhuma credencial.
  8. Os 3 entregáveis obrigatórios presentes. As legendas existem em `copy.md`; falta só exportá-las (#2).
  9. Marcação de demonstração presente.
  10. Nada publicado.

### Problemas encontrados

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Bloqueante | Correção pedida |
|---|---|---|---|---|---|---|
| 1 | Motion | `motion-vertical-v01.mp4` · 9,0–12,3 s · `compositions/fila.html` · rascunho "Olá! Vimos a cobrança em dobro na sua fatura. **Já pedimos a correção** e avisamos por aqui quando concluir." Afirma uma ação já executada enquanto a peça mostra que a IA só sugere e o time ainda decide. Diverge do rascunho do carrossel (lâminas 4–5) | MÉDIA | motion-director (texto validado pelo copywriter) | Não | Trocar por um rascunho que só prometa ação futura do time, de preferência o mesmo do carrossel ou uma versão curta dele, por exemplo "Olá! Sentimos muito pela cobrança em dobro. Vamos verificar e avisamos você assim que o estorno for confirmado." Reconferir 5 linhas a 36 px dentro da caixa de 596×304 |
| 2 | Pacote | `entrega/legendas/` contém só `.gitkeep`. O `production-plan.md` prevê `entrega/legendas/*.md`. Os textos existem em `criacao/copy.md` | MÉDIA | copywriter | Não para as peças; **sim para a etapa 7** | Exportar as 3 legendas aprovadas (IG, post LinkedIn + 1º comentário, Reels) para `entrega/legendas/`, com `[DADOS DE DEMONSTRAÇÃO]` |
| 3 | Pacote | `copy.md` (peça 3) e `strategy.md`: o motion também vai para o LinkedIn no D0 e para o TikTok, mas só existe a legenda do Reels | BAIXA | copywriter (escopo: Creative Director) | Não | Decidir se as legendas LinkedIn/TikTok do motion entram no escopo. Se entrarem, redigir |
| 4 | Motion | Quadros 12,7–13,2 s: o CTA "Agende uma demonstração." aparece em ≈ 13,15 s e fica na tela ≈ 2,55 s. A `art-direction.md` (Especificação por peça) pede "CTA na tela ≥ 3 s" | MÉDIA | motion-director | Não | Antecipar a entrada do CTA para junto do herói (~12,85 s) ou segurar o quadro final até ≥ 3 s de CTA. Se mudar a duração, atualizar o storyboard |
| 5 | Motion | Quadro 15,65 s: herói, linha e CTA ocupam y ≈ 420–810, contra herói y 420–580, headline y 620–820, CTA y 900–1040 e "DemoTech" y 1140–1200 na art-direction. Fica um vazio laranja de y ≈ 820 a 1180 dentro da zona segura | BAIXA | motion-director | Não | Redistribuir o encerramento conforme a grade da art-direction, ou registrar a mudança com o art-director |
| 6 | Carrossel | `slide-06.png` · título y ≈ 110–320, corpo y ≈ 950. O bloco escuro em forma de botão contém "Link no primeiro comentário.", e a ação "Agende uma demonstração" fica no corpo. Em PDF o "botão" não é clicável, e a rota "1º comentário" ainda é RECOMENDAÇÃO (não aprovada) | BAIXA | graphic-designer (rota: Creative Director) | Não | Dar o destaque principal à ação "Agende uma demonstração" e manter a rota como texto secundário. Avaliar subir o bloco de corpo e CTA para reduzir o vazio. Se a rota do link mudar, atualizar a lâmina |
| 7 | Motion | Quadros ≈ 12,43–12,47 s (2 quadros): durante a inundação, "Peça de demonstração · dados fictícios" já mudou para tinta, mas o círculo laranja ainda não cobre o rodapé. O texto fica escuro sobre a noite, quase invisível | BAIXA | motion-director | Não | Sincronizar a troca de cor do aviso com a passagem da borda do círculo, ou fazer a troca depois de 12,55 s |
| 8 | Pacote | `producao/recursos/fontes/` tem 7 arquivos de fonte (Inter OFL 1.1; JetBrains Mono Apache-2.0) versionados **sem** o texto da licença. A OFL (cond. 2) e a Apache-2.0 (4a) exigem a licença junto da redistribuição. Já `motion-vertical/assets/fontes/` tem `LICENCA-Inter.txt` e `LICENCA-JetBrainsMono.txt` | MÉDIA | Creative Director (dono da cópia na etapa 4; pode delegar ao graphic-designer) | Não | Copiar os textos de licença para `producao/recursos/fontes/` e citá-los em `LICENCAS.md` |
| 9 | Carrossel | `carrossel-linkedin.pdf`: `pdffonts` vazio, `pdftotext` = 6 caracteres, sem tags. Uma imagem de 96 ppi por página. A `art-direction.md` previa texto selecionável | BAIXA | graphic-designer | Não | Opcional: exportar o PDF vetorial, com texto e fontes embutidas, pelo Chromium/Playwright (`page.pdf`), mantendo o raster como alternativa. Se ficar só o raster, registrar a decisão com o art-director |
| 10 | Motion | 10,75–12,3 s: título "**Seu time** revisa e decide." e selo "**Seu time** decide" no mesmo quadro | BAIXA | art-director (dono do selo) | Não | Opcional: manter, porque a repetição é intencional pelo sistema, ou no motion reduzir o selo a ícone de check + "Decidido". Decisão do art-director |
| 11 | Carrossel | `slide-01.png`: 4 tiras, urgente na 4ª. `slide-03.png`: 4 tiras + rastro numa 5ª posição | BAIXA | graphic-designer | Não | Opcional: pôr o rastro sobre a posição de origem (4ª), com a fila descendo, como no post, ou aceitar como convenção |
| 12 | Motion | 529 kbps, 3 quadros I em 471. Sem artefato visível no arquivo, mas pouca margem para a recompressão das plataformas | BAIXA | motion-director | Não | Opcional: exportar um master de upload com qualidade maior (CRF ~16–18 ou 4–8 Mbps) como `v02`, sem sobrescrever a `v01` |
| 13 | Motion (capa) | `motion-vertical-capa-v01.png`: "Ordena a fila por urgência.", sem sujeito, nome do produto ou gancho. O `copy.md` sugere como texto de capa "Chamado urgente no fim da fila.", que é o quadro 0. A art-direction fala em "fim da batida 2", mas a fila só fica ordenada na batida 3 | BAIXA | Creative Director (escolha), motion-director (export) | Não | Escolher a capa: quadro 0 (gancho, como sugere a copy) ou a atual. Exportar a alternativa como nova versão |
| 14 | Documentação | `production-plan.md` (linha do entregável 3): "Motion 15 s"; o arquivo tem 15,7 s | BAIXA | Creative Director | Não | Atualizar o plano para 15,7 s, com referência ao ajuste do storyboard |
| 15 | Motion | `hyperframes check`: `line_unread` em "Oi, esqueci minha senha…" (1,10 s) e "Bom dia, como exporto o…" (1,30 s) | BAIXA | motion-director | Não | Aceitável: é texto bruto de textura, que vira resumo de propósito e fica desfocado no foco seletivo. Nenhuma ação obrigatória |

Observação de processo: as 3 execuções de `hyperframes check` gravaram relatórios em `producao/arquivos-fonte/motion/motion-vertical/.hyperframes/artifacts/checks/`, pasta ignorada pelo git. Nenhum arquivo de composição, peça, copy ou documento de outro agente foi alterado.

### Decisão

**APROVADO** — nota do pacote **91/100** (post 94, carrossel 93, motion 89), **sem falha crítica**.

Nenhum item é bloqueante para a aprovação das peças. Antes da entrega (etapa 7), são obrigatórios o **#2** (exportar as legendas) e o **#8** (texto de licença das fontes). Recomendo também corrigir o **#1** (rascunho do motion) e o **#4** (tempo do CTA) antes da apresentação ao usuário, porque são baratos e alinham o motion à estratégia e à art-direction. Os demais itens ficam a critério do Creative Director. Se o CD pedir correções nas peças, abre-se o **ciclo 2**, o último automático, em que o QA reverifica cada item corrigido e as regressões possíveis: zona segura, tempo de leitura e validação de mídia de qualquer novo `v02`.
