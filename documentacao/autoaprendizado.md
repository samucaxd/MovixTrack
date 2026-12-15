# Autoaprendizado dos especialistas

Como os agentes melhoram a cada revisão do QA **sem aumentar o consumo de tokens**.

## Princípio

Uma regra escrita para o agente ler custa tokens em toda chamada, para sempre. Uma checagem em script custa zero. Por isso, cada lição segue o caminho mais barato que resolve:

1. **Checagem automática** em `ferramentas/` (preferida).
2. **Memória curta do agente** em `aprendizado/<agente>.md`, quando não dá para automatizar.
3. **Absorção pela skill**, quando a regra é permanente: entra no texto da skill e sai da memória, sem duplicar.

## Ciclo

| Passo | Quem | Custo de tokens |
|---|---|---|
| 1. O QA registra uma **Lição** de uma linha em cada problema do `qa-report.md` (`[checagem]` quando um script puder verificar; `—` quando for específica da peça) | `creative-qa` | Mínimo: a tabela já é escrita |
| 2. `node ferramentas/aprender.mjs` lê todos os relatórios, agrupa lições, conta repetições e grava `aprendizado/historico.csv` (nota por critério) e `aprendizado/_candidatas.md` | script, sem IA | Zero |
| 3. Na entrega, o Creative Director apresenta ao usuário só as lições elegíveis (2+ projetos ou severidade MÉDIA ou maior), com a recomendação: AUTOMATIZAR ou MEMÓRIA | Creative Director | Poucas linhas na mensagem de entrega |
| 4. Com aprovação do usuário: `--promover <agente> "<regra>" --origem "<projeto, data>"`, ou uma checagem nova em `ferramentas/` | Creative Director | Zero |
| 5. Cada agente lê a própria memória no início da tarefa | especialista | ≤ ~500 tokens por agente (teto) |
| 6. Regra que não melhorou a nota em 3 projetos, que virou checagem ou que foi absorvida pela skill: `--aposentar` (vai para `_aposentadas.md`) | Creative Director, com aprovação | Zero |

## Orçamento (o validador cobra)

- **Máximo de 12 regras e 2 KB por agente** (cerca de 500 tokens). `aprender.mjs --promover` recusa acima do limite; `validar-estudio.mjs` acusa erro.
- Memória cheia: para uma regra entrar, outra sai (aposentada, automatizada ou absorvida pela skill).
- Arquivos que **nenhum agente lê**: `historico.csv`, `_candidatas.md`, `_aposentadas.md`. O Creative Director usa só a saída do comando.
- Comparação: um ciclo extra de QA custou mais de US$ 1 na medição de 2026-12-14 (`economia-de-tokens.md`); a memória cheia de um agente custa uma fração disso por chamada.

## Checagens automáticas (lições já transformadas em código)

| Ferramenta | O que verifica | Origem |
|---|---|---|
| `ferramentas/verificar-design.mjs <pasta-da-peca>` | ERRO: logo/ícone na variante errada para a cor do fundo (`marca/logotipos/LEIAME.md`); `peca.json` ausente. AVISO: aspas retas, palavra de 1–2 letras no fim da linha, última linha com uma palavra, corpo < 28 px ou rótulo < 20 px | QA dos testes de tokens, 2026-12-14/15 (B1 e B2) |
| `ferramentas/verificar-motion.mjs <pasta-da-composicao>` | ERRO: cartela legível por menos que max(1 s, palavras ÷ 3); AVISO: menos de 1,5 s. Percorre a timeline GSAP em passos de 50 ms | QA dos testes de tokens, 2026-12-14/15 (B3) |
| `ferramentas/validar-midia.mjs` | Limites oficiais de tamanho, duração e páginas (preenchidos em 2026-12-15) | QA: desconto recorrente em "Adequação à plataforma" |

Quando uma lição marcada `[checagem]` aparecer como AUTOMATIZAR, a melhoria é uma nova regra num desses scripts (ou um script novo, registrado aqui e no validador), não uma linha na memória.

## Medir o efeito

- `aprendizado/historico.csv`: nota por critério ao longo do tempo. Uma regra só fica se o critério correspondente melhorar ou parar de perder pontos.
- `node ferramentas/medir-tokens.mjs`: confirma que o custo por publicação aprovada não subiu.
