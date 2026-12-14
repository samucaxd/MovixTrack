# Relatório de QA — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b1-post` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam
> Modo expresso: `estrategia/strategy.md` e `estrategia/research.md` não usados por decisão registrada em `estado.md` (2026-12-14), o que não conta como falha.

## Ciclo 1 — 2026-12-14

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| 1 · Post "na palma da mão" | `producao/renderizacoes/post-v01.png` | Sim (0,442 MB) | `node ferramentas/validar-midia.mjs projetos/2026-002-teste-tokens-b1-post/producao/renderizacoes/post-v01.png --formato instagram-feed-retrato` → **APROVADO** · `{"tamanho_mb":0.442,"largura":1080,"altura":1350,"codec":"png"}` · AVISO: limite de tamanho de arquivo não verificado para este formato (`tamanho_max_mb: null`) · exit 0 |
| 1 · Arquivo-fonte | `producao/arquivos-fonte/design/post-v01.html` + `criacao/tokens.css` | Sim | Re-render com Playwright/Chromium (1080×1350): diferença em relação ao PNG entregue = **0 px** (máx. diff 0). `document.fonts.check` verdadeiro para "MX Display" 600, "MX Texto" 400 e "MX Texto" 500 (3 faces com status `loaded`). Logo carregado (naturalWidth 10285). |
| 1b · Legenda | `criacao/copy.md`, seção "Legenda" | Sim | 322 caracteres com hashtags (limite do Instagram: 2.200); 1ª linha com 28 caracteres; 4 hashtags |
| Licenças | `producao/recursos/LICENCAS.md` + `producao/recursos/fontes/` | Sim | 3 OTF Inter/Inter Display + `LICENCA-OFL-1.1-Inter.txt` (texto integral) + `LICENCA-Inter-copyright-debian.txt` |

Specs: `documentacao/formatos-redes-sociais.md` verificado em 2026-12-08 (6 dias, dentro dos 90).

### Medições (DOM do re-render e análise de pixels)

| Elemento | Caixa medida (x, y → direita, base) | Brief | Situação |
|---|---|---|---|
| Logo `logo-preto.png` | 96, 96 → 360, 141,6 (264 × 45,6) | (96,96), 264 de largura | Conforme; proporção preservada |
| Headline | 96, 232 → 869, 444,2 · 2 linhas | y 232, 2 linhas | Conforme |
| Apoio | 96, 484 → 649,1, 592 · quebra após "rotas" | y 484 | Conforme |
| CTA (pílula) | 96, 1182 → 517,2, 1254 (altura 72) | (96,1182), 72 | Conforme; base exatamente no limite de 1254 |
| Todo texto e logo | x 96–869, y 96–1254 | x 96–984, y 96–1254 | Dentro da zona segura |
| Celular | x 624–984, sai 50 px pela base | idem | Conforme (corte intencional e não essencial) |
| Teal `#2DD4BF` | linha 2 da headline (y 354–449) + pontos na tela | só linha 2 e pontos do veículo | Conforme |

Contraste (WCAG, valores de `tokens.css` sobre `#061335`): headline/CTA `#F4F7FC` 16,97:1 · apoio `#BFCBE2` 11,16:1 · teal 9,79:1 · "Movix" do logo e contorno do CTA `#4A7FF3` 4,88:1. Tudo AA.

### Verificações de restrições

| Restrição | Resultado |
|---|---|
| "rastreador/rastreadora/rastreamento" | Ausente na arte e na legenda. Em `copy.md`, os termos só aparecem em notas internas (justificativa e passe de estilo). |
| Funcionamento técnico ("tempo real", GPS, precisão, cobertura, bloqueio) | Ausente na arte e na legenda. "Abre, confere e segue o seu dia" descreve uso, não funcionamento. |
| Preço / números / depoimentos / Movix Fleet | Ausentes. Tela do celular só com esqueletos, sem texto, número, rua, mapa ou pin. |
| Fatos | "Localização, histórico e rotas", "num só app" e "na palma da mão" estão CONFIRMADOS (briefing B1 e `marca/perfil-da-marca.md`). "Seu carro. Seu controle. Sempre." é tagline CONFIRMADA com a grafia exata. |
| Logo | Arquivo oficial `logo-preto.png` (para fundo escuro, segundo `marca/logotipos/LEIAME.md`), sem recolorir nem distorcer |
| Licenças | Todos os assets estão registrados. A Lufga não foi usada (PENDENTE registrado) e foi substituída por Inter Display (OFL 1.1). |
| `[DADOS DE DEMONSTRAÇÃO]` | Presente em briefing, copy, brief, tokens, HTML, LICENCAS, plano e estado |
| Publicação/agendamento | Nada foi publicado nem agendado |

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Objetivo (reconhecimento), público (proprietário), mensagem principal literal, formato 4:5 e legenda entregues. A mensagem é legível em menos de 3 s: a headline de 104 px é dominante e tem 5 palavras. Desconto de 1: a cópia final da legenda em `entrega/legendas/legenda-instagram.md` (plano, item 1b) ainda não existe. Ela é etapa de entrega do CD, por isso não é falha. |
| Identidade da marca | 20 | 18 | Usa as cores confirmadas, Inter, o logo oficial na versão correta, a estética premium e minimalista e nenhum elemento de "rastreadora" (sem mapa, pin, radar ou cadeado). Desconto: a headline usa Inter Display no lugar da Lufga (substituição legítima e registrada, mas fora da tipografia de títulos confirmada); a voz é provisória, então só os guardrails CONFIRMADOS foram aplicados como regra. |
| Qualidade visual | 20 | 18 | Hierarquia clara (headline > apoio > celular > CTA), grade de 96 px respeitada, acabamento limpo e contraste AA em tudo. Desconto: o vazio entre o apoio (y 592) e o CTA (y 1182) na coluna esquerda é intencional pelo brief, mas deixa a metade inferior pesada à direita. Os esqueletos (`rgb(191 203 226 / .22)`) e a borda do celular (35%) ficam muito discretos em telas com brilho baixo. São escolhas aceitáveis. |
| Qualidade da comunicação | 15 | 14 | Ortografia e gramática corretas na arte e na legenda. CTA único e idêntico nos dois lugares. Nenhum fato inventado. Desconto de 1: a legenda alterna "veículo" (headline) e "carro" (tagline). O copywriter já registrou isso como HIPÓTESE em aberto. |
| Qualidade técnica | 15 | 14 | Dimensões e codec corretos, arquivo íntegro, re-render idêntico ao PNG, fontes versionadas com a licença integral e nenhum `local()`. Desconto de 1: a pasta `producao/arquivos-fonte/design/` não tem `peca.json`, então `ferramentas/exportar-design.mjs` não reexporta a peça diretamente (exige o manifesto). |
| Adequação à plataforma | 5 | 4 | 4:5 nativo; legenda curta e 1ª linha inteira antes do "mais". As margens de 96 px cobrem o recorte do grid do perfil. Desconto de 1: o limite de tamanho de arquivo não foi verificado (aviso do validador), e o volume das hashtags e a hashtag oficial estão PENDENTES. |
| **Total** | **100** | **92** | |

### Falhas críticas

- [x] Nenhuma. Os 10 itens foram verificados: sem fato não confirmado, sem erro em headline/CTA/marca, dimensão correta, nada essencial cortado, licenças registradas, sem cópia de concorrente, sem credencial, entregáveis presentes, marcação de demonstração presente e nada publicado.

### Problemas encontrados (não bloqueantes)

| # | Peça | Evidência (arquivo · local · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Arquivo-fonte | `producao/arquivos-fonte/design/` sem `peca.json`; `exportar-design.mjs` exige o manifesto (linha ~40: `manifestoPath = join(pasta, "peca.json")`) | BAIXA | graphic-designer | Opcional: adicionar `peca.json` (`{"formato":"instagram-feed-retrato","paginas":["post-v01.html"]}`) para reexportar com a ferramenta do estúdio |
| 2 | Legenda | `criacao/copy.md` · Legenda: "Seu veículo…" (l.1) e "Seu carro. Seu controle. Sempre." (l.7) | BAIXA | copywriter (decisão do usuário) | Nenhuma no momento. Manter até o usuário confirmar os tipos de veículo atendidos (PENDENTE já registrado). |
| 3 | Legenda | `#SeuCarroSeuControle` não é hashtag oficial; link da bio sem URL confirmada | BAIXA | Creative Director (perguntar ao usuário) | Confirmar com o usuário antes de publicar (pendências já estão no `estado.md`) |
| 4 | Entrega | `entrega/legendas/legenda-instagram.md` e `entrega/finais/` vazios | BAIXA | Creative Director | Na etapa 7, copiar o PNG aprovado e a legenda literal de `copy.md` |
| 5 | Specs | `ferramentas/formatos.json` · `instagram-feed-retrato.tamanho_max_mb: null` | BAIXA | Creative Director (manutenção do estúdio) | Na próxima verificação de specs, preencher o limite de tamanho |

### Decisão

**APROVADO**: 92/100, sem falha crítica. O post `producao/renderizacoes/post-v01.png` e a legenda de `criacao/copy.md` estão liberados para a apresentação ao usuário. Nenhuma correção é obrigatória. Os itens 1–5 são melhorias ou pendências do usuário. Publicação só com autorização explícita do usuário.
