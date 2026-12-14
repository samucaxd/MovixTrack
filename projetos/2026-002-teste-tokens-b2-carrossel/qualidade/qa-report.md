# Relatório de QA — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — teste de medição de tokens (briefing B2). Nada foi publicado nem agendado.
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam · Modo expresso

## Ciclo 1 — 2026-12-14

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| Carrossel PDF (6 p.) | `producao/renderizacoes/carrossel-5-sinais-v01.pdf` | Sim | `node ferramentas/validar-midia.mjs … --formato linkedin-documento-retrato` → **APROVADO** (0,281 MB; 6 páginas; 810×1013,04 pt = 1080×1350 px a 96 dpi). Avisos: limite de tamanho e de páginas não verificados no `formatos.json`. `pdfinfo`: PDF 1.4, não criptografado, abre normalmente. `pdfimages`: 6 imagens 1080×1350 (uma por página) |
| L1 PNG | `producao/renderizacoes/carrossel-5-sinais/slide-01.png` | Sim | `--formato linkedin-imagem-retrato` → **APROVADO** (1080×1350, 0,092 MB) |
| L2 PNG | `…/slide-02.png` | Sim | **APROVADO** (1080×1350, 0,065 MB) |
| L3 PNG | `…/slide-03.png` | Sim | **APROVADO** (1080×1350, 0,066 MB) |
| L4 PNG | `…/slide-04.png` | Sim | **APROVADO** (1080×1350, 0,081 MB) |
| L5 PNG | `…/slide-05.png` | Sim | **APROVADO** (1080×1350, 0,089 MB) |
| L6 PNG | `…/slide-06.png` | Sim | **APROVADO** (1080×1350, 0,136 MB) |
| Legenda LinkedIn | `criacao/copy.md` (bloco "Legenda do post LinkedIn") | Sim (texto) | Sem validador automático. 787 caracteres; 1ª linha ≈ 120 caracteres. Arquivo final `entrega/legendas/legenda-linkedin.md` (previsto no `production-plan.md`) ainda não criado — etapa 7 |
| Fontes editáveis | `producao/arquivos-fonte/carrossel-5-sinais/` (6 HTML + `estilos.css` + `peca.json`) | Sim | Textos das lâminas conferidos contra `brief-producao.md`: idênticos |

Avisos dos PNG: dimensões "de referência" (confirmar em fonte oficial). `ferramentas/formatos.json` verificado em 2026-12-08 (6 dias; dentro do prazo de 90 dias).

### Verificações de restrição do briefing

| Restrição | Resultado | Evidência |
|---|---|---|
| Sem estatísticas | OK | Nenhum número além da contagem "5" e dos numerais 01–05 (L1–L6, legenda) |
| Sem Movix Fleet | OK | `grep -i fleet` nos HTML e na legenda: 0 ocorrências |
| Sem "rastreador"/"rastreamento" | OK | 0 ocorrências nas peças e na legenda |
| Sem promessa absoluta | OK | Sem "100%", "garantido", "seguro", "roubo", "à prova de". "Sempre" aparece só na tagline CONFIRMADA "Seu carro. Seu controle. Sempre." (legenda) |
| Só funções CONFIRMADAS | OK | L6 e legenda citam localização, histórico, rotas, comandos, bloqueio/desbloqueio — todas CONFIRMADO em `marca/perfil-da-marca.md` (l. 45). Nenhum "tempo real", precisão, cobertura ou app |
| CTA literal | OK na lâmina · desvio na legenda | L6 (`slide-06.html` l. 14 e PNG): "Comente 'controle' para receber mais informações." (U+0027, literal). Legenda (`copy.md` l. 62): `Comente "controle"…` com aspas duplas — ver problema #1 |
| `[DADOS DE DEMONSTRAÇÃO]` | OK | Presente em briefing, estado, copy, brief-producao, art-direction, creative-concept, tokens, production-plan, LICENCAS, 6 HTML, `estilos.css`, `peca.json`. Sem marcação: `estrategia/strategy.md` e `research.md` (modelos vazios, etapa pulada — sem dado), `entrega/relatorio-de-entrega.md` (modelo vazio), `renderizacoes/LEIAME.md` (genérico). Nenhum arquivo com dado sem marcação |
| Licenças registradas | OK | `LICENCAS.md` cobre logo, Inter, Inter Display, JetBrains Mono e elementos próprios. `cmp` conferido pelo QA: logo = `marca/logotipos/movix-track/logo-preto.png`; 5 OTF = `/usr/share/fonts/opentype/inter/`; TTF = `/usr/share/fonts/truetype/jetbrains-mono/`. Textos integrais OFL 1.1 e Apache 2.0 ao lado das fontes. `tokens.css` sem `local()`. Lufga e Iconsax não usadas |

### Contraste medido (WCAG)

| Texto / fundo | Razão | Mínimo |
|---|---:|---|
| Título `#F4F7FC` / `#061335` | 16,97:1 | 3:1 |
| Apoio `#BFCBE2` / `#061335` | 11,16:1 | 4,5:1 |
| CTA `#2DD4BF` / `#061335` | 9,79:1 | 4,5:1 |
| Numerais `#4A7FF3` / `#061335` | 4,88:1 | 3:1 (texto grande) |
| Capa título `#F4F7FC` / `#0E2D8C` | 11,03:1 | 3:1 |
| Capa apoio `#BFCBE2` / `#0E2D8C` | 7,25:1 | 4,5:1 |

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | 6 lâminas 4:5, capa + 5 sinais + fechamento Movix Track; objetivo de educação e público atendidos; todas as restrições respeitadas. −2: legenda ainda só em `copy.md` (arquivo de entrega previsto não existe) e CTA da legenda não literal |
| Identidade da marca | 20 | 17 | Paleta da marca (azul principal, azul secundário, teal reservado), 2ª pessoa e frases curtas conforme `tom-de-voz.md`; anti-referência evitada (sem pin, mapa, sirene). −3: Inter Display no lugar da Lufga (HIPÓTESE registrada, aceitável); ícone do logo com quadrado branco sobre fundo escuro (pendência do usuário); "Movix Track" repetido no logo e na linha logo abaixo (L6) |
| Qualidade visual | 20 | 17 | Hierarquia clara, grid consistente (margem 96 px), zona segura respeitada, contraste alto em todas as camadas, sistema de pontos coerente da L1 à pílula da L6. −3: redundância logo/virada na L6; bloco final da L6 termina em y ≈ 1185 em vez de y 1254 (brief), deixando base vazia e o fecho visualmente "suspenso"; L2–L5 com grande vazio central (intencional, mas sem tensão) |
| Qualidade da comunicação | 15 | 13 | Hook claro, sinais cotidianos e reconhecíveis, virada lógica do sinal 5 para "em um único lugar", sem erro ortográfico ou gramatical, nenhum fato não confirmado. −2: aspas do CTA divergentes entre lâmina e legenda; "Quantos você reconhece?" funciona como segundo pedido leve de interação |
| Qualidade técnica | 15 | 13 | 7 arquivos APROVADOS no validador; PDF íntegro; fontes editáveis e licenças completas. −2: PDF 100 % rasterizado (`pdffonts` vazio, `pdftotext` sem texto) — sem camada de texto selecionável/acessível; PNG sem versão no nome (`slide-01.png` em vez de `…-v01`), divergindo do brief (`carrossel-l01-v01.png`) e da regra de versionamento |
| Adequação à plataforma | 5 | 5 | Formato documento 4:5 nativo do LinkedIn, specs verificadas há 6 dias, 1ª linha da legenda cabe antes do "ver mais", 2 hashtags, sem link externo, CTA por comentário |
| **Total** | **100** | **88** | |

### Falhas críticas

- [x] Nenhuma

### Problemas encontrados (não bloqueantes)

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Legenda | `criacao/copy.md` l. 62: `Comente "controle" para receber mais informações.` — briefing exige literal `Comente 'controle' para receber mais informações` | MÉDIA | copywriter | Trocar para aspas simples, idêntico à L6 e ao briefing |
| 2 | Legenda (entrega) | `production-plan.md` entregável 2 → `entrega/legendas/legenda-linkedin.md`: arquivo inexistente (só `.gitkeep`) | MÉDIA | copywriter (texto) / Creative Director (etapa 7) | Gerar o arquivo da legenda final (com a correção #1 e marcação `[DADOS DE DEMONSTRAÇÃO]`) na entrega |
| 3 | L6 | `slide-06.png`: logo "Movix Track" (y ≈ 688–757) seguido de "Movix Track. Seu veículo na palma da mão." (y ≈ 805) — nome da marca lido duas vezes em ~120 px | MÉDIA | copywriter + art-director | Avaliar virada sem o nome ("Seu veículo na palma da mão.") já que o logo nomeia o produto |
| 4 | L6 | `slide-06.png`: última linha do CTA termina em y ≈ 1185; brief pede bloco ancorado com fim em y 1254 (≈ 70 px de diferença) | BAIXA | graphic-designer | Ancorar o bloco `.fecho` na base (fim y 1254) ou redistribuir respiro |
| 5 | PDF | `carrossel-5-sinais-v01.pdf`: `pdffonts` sem fontes, `pdftotext` vazio — páginas são imagens | BAIXA | graphic-designer | Se possível, exportar o PDF com texto vetorial (camada selecionável/acessível); não bloqueia |
| 6 | PNG | `producao/renderizacoes/carrossel-5-sinais/slide-0N.png` sem sufixo de versão; brief previa `carrossel-l0N-v01.png` | BAIXA | graphic-designer | Na entrega, nomear com versão (`…-v01.png`) para não sobrescrever em ciclos futuros |
| 7 | L1 | `slide-01.png`: apoio "Quantos você reconhece?" pode ser lido como 2º pedido de interação (dúvida 2 do copy) | BAIXA | copywriter | Opcional; QA aceita como gancho de leitura |

Pendências do usuário (não pontuadas como erro de produção, já registradas em `estado.md`): Lufga, logo em SVG / ícone sem fundo branco, quem publica no LinkedIn.

### Decisão

**APROVADO** — 88/100, nenhuma falha crítica. Os problemas 1 e 2 (MÉDIA) devem ser resolvidos na montagem da entrega (etapa 7), sem novo ciclo de QA obrigatório; 3–7 são recomendações. Nada foi publicado ou agendado.
