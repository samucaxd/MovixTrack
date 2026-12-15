# Relatório de QA — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste B2 (medição de tokens).
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: creative-qa · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-15

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| Carrossel "5 sinais" (PDF 6 pág.) | `producao/renderizacoes/carrossel-5-sinais-v01/carrossel-5-sinais-v01.pdf` | Sim | `node ferramentas/validar-midia.mjs …/carrossel-5-sinais-v01.pdf --formato linkedin-documento-retrato` → **APROVADO** (0,517 MB; 6 páginas; página 810×1013,04 pt). Avisos: limite de tamanho e de páginas não verificados no `formatos.json` |
| Lâminas 1–6 (PNG) | `…/slide-01.png` … `slide-06.png` | Sim (6/6) | `node ferramentas/validar-midia.mjs …/slide-0N.png --formato linkedin-imagem-retrato` (N = 1…6) → **APROVADO** nas 6 (1080×1350, PNG, 0,138–0,173 MB). Avisos: dimensões "de referência" e limite de tamanho não verificado |
| Integridade do PDF | idem | Sim | `pdfinfo` → 6 páginas, PDF 1.4, sem criptografia. `pdftoppm -r 96` + diferença de pixels contra os PNGs → média **0,0** nas 6 páginas (PDF idêntico às lâminas) |
| Legenda do post | `criacao/copy.md` § Legenda | Sim | 669 caracteres (contagem por script); 2 hashtags; CTA literal |
| Arquivos-fonte editáveis | `producao/arquivos-fonte/design/carrossel-5-sinais/` (6 HTML + `estilos.css` + `peca.json`) | Sim | Todos com `[DADOS DE DEMONSTRAÇÃO]`; fontes via `tokens.css` sem `local()` |
| Logo / ícone | `…/recursos/logo-preto.png`, `icon-branco.png` | Sim | `cmp` com `marca/logotipos/movix-track/` → idênticos (não recoloridos/redesenhados) |
| Licenças | `producao/recursos/LICENCAS.md` + `fontes/OFL-*.txt` | Sim | Inter e JetBrains Mono OFL 1.1 com texto integral; glifos SVG próprios; logo marca própria |
| Specs da plataforma | `documentacao/formatos-redes-sociais.md` | — | Última verificação 2026-12-08 (7 dias, < 90) |

Pendência de empacotamento (etapa 7, não pontuada): `entrega/finais/` e `entrega/legendas/` estão vazias. Conforme `producao/renderizacoes/LEIAME.md`, a cópia é feita após a aprovação.

### Pontos pedidos pelos especialistas

| Ponto | Verificação | Resultado |
|---|---|---|
| (a) Sinal 2 não pode soar como vigiar pessoas | Lâm. 3: a cena trata da falta de notícia ("A mensagem fica sem resposta… 'deu tudo certo'"). Não fala em saber onde a pessoa está nem em monitorá-la; o glifo é um balão sem resposta, sem pin ou mapa. A legenda repete a cena ("a mensagem sem resposta quando alguém da família sai com o carro") e, dois parágrafos depois, cita "localização, histórico". A associação existe, mas fica implícita. | **OK.** Tom de cuidado. Fica um risco residual de leitura (BAIXA, item 6) para o usuário validar. |
| (b) Densidade e legibilidade da lâm. 6 | Lâm. 6 tem cerca de 45 palavras em 5 blocos (sinal 5 → módulos 540–700 → virada → tagline → CTA → logo). Corpo menor é o CTA, 28px. Contrastes dos tokens: texto 17,46:1, apoio 10,18:1, teal 10,14:1, "Movix" #4A7FF3 sobre #070F2B 5,05:1. Respiro de cerca de 120px entre o CTA e o rodapé; nada corta. | **OK.** Legível no celular. Há uma ressalva de hierarquia: a copy pedia a virada como maior destaque, mas o título do sinal (56px) domina a virada (36px). Ver item 4. |
| (c) logo-preto.png na lâm. 6 em vez de logo-branco.png | `marca/logotipos/LEIAME.md`: o nome do arquivo indica a **cor do fundo**. `logo-preto.png` serve para fundos escuros ("Track" branco). O fundo é `#070F2B`. A folha de contato mostra a versão `logo-branco` com "Track" preto ilegível sobre o navy. | **Desvio correto.** O erro estava no brief (art-director). Pela mesma regra, porém, o ícone das lâm. 1–5 (`icon-branco.png`, de fundo claro) também está trocado. Ver item 1. |
| (d) Numeral decorativo e mini-trilho | Lâm. 2–5: numeral de 300px em `--cor-linha` com opacidade 0,75, só decorativo, ocupando o vazio à direita da âncora. Mini-trilho de 5 slots (72px) que se preenche a cada lâmina e reforça o conceito "peças soltas que se juntam". Nenhum dos dois está no brief. Nenhum é dado nem UI simulada e nenhum usa teal como texto. | **Aceitos.** Melhoram a âncora e a progressão. O numeral repete "Sinal n/5" e "n/6", o que dá 3 indicadores numéricos por lâmina, mas tem contraste baixo. Precisam ser ratificados pelo art-director (item 5). |
| (e) Números inventados / Movix Fleet / "rastreador" / CTA | Busca por "rastre*" e "fleet" nos HTML e na legenda: nenhuma ocorrência. Os únicos números são o "5" da lista, "piso 2 ou 3" e "duas quadras" (detalhes de cena, sem estatística). CTA na lâm. 6 e na legenda: "Comente 'controle' para receber mais informações", literal. Funções citadas: só as `CONFIRMADO` do perfil da marca. Tagline com a grafia exata. | **OK.** |

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 24 | Entrega os 6 slides e a legenda, com objetivo de consideração, título pedido, fechamento com Movix Track e CTA literal. Todas as restrições do briefing foram respeitadas. −1: a virada Movix Track não é o maior destaque da lâm. 6, contrariando a ordem pedida na copy (item 4). |
| Identidade da marca | 20 | 17 | Paleta confirmada; Inter e JetBrains Mono confirmadas (Lufga está PENDENTE e a substituição foi registrada); logo original sem alteração; sem estética de "rastreamento"; tom de voz respeitado. −2: o ícone das lâm. 1–5 usa a variante de fundo claro sobre fundo escuro e fica inconsistente com o logo da lâm. 6 (item 1). −1: adições visuais sem ratificação no sistema (item 5). |
| Qualidade visual | 20 | 18 | Cumpre o piso de carrossel: âncora própria em todas as lâminas, barra de progresso + n/6, "Deslize →" na capa, assinatura em todas e grade consistente (margem 96/88). A progressão das peças soltas até as encaixadas funciona. −1: hierarquia da lâm. 6 (item 4). −1: palavra órfã no fim da linha ("A" na lâm. 3, linha 1) e linha final curta ("a chave." na lâm. 2) (item 3). |
| Qualidade da comunicação | 15 | 14 | Títulos claros e paralelos, cenas concretas, CTA único e sem erro ortográfico ou gramatical. −0,5: aspas retas em "deu tudo certo" na lâm. 3 (item 3). −0,5: risco residual de leitura do sinal 2 (item 6). |
| Qualidade técnica | 15 | 14 | validar-midia aprovou as 7 saídas; PDF íntegro e idêntico aos PNGs; fontes editáveis; licenças com texto integral. −1: `qualidade/folha-de-contato-v01.png` está desatualizada e mostra a lâm. 6 com `logo-branco` ("Track" ilegível), diferente do `slide-06.png` final (item 2). Página do PDF com 1013,04 pt (≈ 1350,7 px, proporção 0,7996): desvio desprezível, sem desconto. |
| Adequação à plataforma | 5 | 4 | Documento 4:5 com título de upload definido. Legenda de 669 caracteres com o hook antes do "ver mais" e 2 hashtags (regra 0–3). Specs com 7 dias. −1: limites de tamanho e de páginas do documento LinkedIn seguem não verificados (`null` em `formatos.json`). |
| **Total** | **100** | **91** | |

### Falhas críticas

- [x] Nenhuma. Os 10 itens foram conferidos: fatos (só CONFIRMADO; as cenas são HIPÓTESE e não aparecem como dado), ortografia de headline, CTA e marca, dimensões, cortes e zona segura, licenças, cópia de concorrente, credenciais, entregáveis, marcação de demonstração nos arquivos (copy, brief, tokens, HTML, CSS, peca.json, LICENCAS) e publicação (nada publicado).

### Problemas encontrados (nenhum bloqueante)

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Lâm. 1–5, rodapé | `slide-0{1..5}.html`: `<img src="recursos/icon-branco.png">` sobre `--cor-fundo #070F2B`. O `LEIAME.md` define `icon-branco` para fundos claros e `icon-preto` para fundos escuros. A lâm. 6 usa a variante escura (quadrado branco), então o X da assinatura muda de cor entre as lâminas 5 e 6. | MÉDIA | art-director (corrigir o brief e a §assinatura da art-direction) → graphic-designer (trocar para `icon-preto.png` e reexportar a v02) | Usar `icon-preto.png` nas lâm. 1–5, registrar em LICENCAS.md e reexportar PNG/PDF como v02, sem sobrescrever a v01. |
| 2 | Folha de contato | `qualidade/folha-de-contato-v01.png`, célula 6: logo com quadrado azul e "Track" preto quase invisível. O `slide-06.png` final usa `logo-preto.png` ("Track" branco). A folha não corresponde à v01 entregue. | BAIXA | graphic-designer | Regerar a folha de contato a partir dos PNGs finais (na v02). |
| 3 | Lâm. 2 e 3, apoio | Lâm. 3: "…no sábado à noite. **A**" deixa o "A" sozinho no fim da linha 1, e "deu tudo certo" está com aspas retas (`&quot;`). Lâm. 2: última linha só com "a chave.". | BAIXA | graphic-designer (quebra com `text-wrap: pretty` ou `&nbsp;`); copywriter (aspas tipográficas “ ” na copy.md) | Ajustar as quebras e usar aspas tipográficas. Não mexer no CTA, que tem aspas simples literais do briefing. |
| 4 | Lâm. 6, hierarquia | Título do sinal 5 com 56px Inter 700 e virada Movix Track com 36px. A copy.md (ordem de leitura) pede a virada como "maior destaque da lâmina", mas o brief fixou 56/36. | BAIXA | art-director | Decidir e registrar: manter (o sinal 5 domina e o produto aparece como resposta) ou aproximar as escalas (ex.: título 48 / virada 40), cabendo na área. |
| 5 | Lâm. 2–5, adições | Numeral decorativo de 300px (`.num`, `--cor-linha` com opacidade 0,75) e mini-trilho de 5 slots (`.slots`) não constam no `brief-producao.md` nem na `art-direction.md`. | BAIXA | art-director | Ratificar as duas adições na art-direction (§5) para que futuras peças as reproduzam, ou pedir a remoção. Recomendação do QA: manter. |
| 6 | Lâm. 3 + legenda | A cena "alguém da família pegou o carro" combinada com "localização, histórico" na virada e na legenda pode ser lida como monitorar pessoas. O texto não afirma isso, e o copywriter registrou a dúvida (copy.md, Dúvidas abertas 2). | BAIXA | — (decisão do usuário na aprovação) | Na entrega, o Creative Director destaca a cena para o usuário validar. Não requer correção agora. |
| 7 | copy.md, legenda | A copy estima "≈ 780 caracteres"; a contagem por script dá 669. | BAIXA | copywriter | Atualizar a nota de contagem. |

### Decisão

**APROVADO — 91/100, nenhuma falha crítica.** O pacote v01 pode seguir para a etapa 7 (cópia para `entrega/finais/` e `entrega/legendas/`) e para a aprovação humana. Os itens 1–3 são recomendados antes da entrega final, como v02. Se forem aplicados, o ciclo 2 verifica só o rodapé das lâm. 1–6, as quebras das lâm. 2–3, a folha de contato e o validar-midia da v02. O item 1 (ícone) é o único com impacto de marca.
