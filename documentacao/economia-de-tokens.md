# Economia de tokens

Como o estúdio reduz o consumo de tokens por publicação sem baixar a qualidade, e como medir.

## 1. Modelo e esforço por agente

Definidos no frontmatter de cada agente (`model`, `effort`). O validador avisa quando um agente fica sem modelo próprio ou foge desta política.

| Agente | Modelo | Effort | Por quê |
|---|---|---|---|
| Creative Director (conversa principal) | o da sessão | o da sessão | Coordena e conversa com o usuário |
| `copywriter` | opus | medium | O texto é o que o público lê |
| `art-director` | opus | medium | Decide o conceito e o sistema visual |
| `creative-qa` | opus | medium | O juiz precisa ser o mais exigente |
| `brand-researcher` | sonnet | medium | Leitura e síntese de fontes |
| `marketing-strategist` | sonnet | medium | Estrutura a partir do briefing e da pesquisa |
| `graphic-designer` | sonnet | medium | Executa direção já decidida |
| `motion-director` | opus | medium | Voltou para Opus em 2026-12-14: em Sonnet gerou ciclo extra de QA no Reels (falha crítica de zona segura); decisão do usuário |
| `3d-artist` | sonnet | medium | Executa cena especificada |
| `impeccable-*` | sonnet | medium | Revisões e documentação de acabamento |

Para mudar um agente de modelo, meça antes e depois (seção 4) e registre o resultado aqui. Se uma troca gerar mais ciclos de QA, volte o agente para `opus`: o custo que importa é o da publicação aprovada.

## 2. Regras de contexto

Estão na skill `orquestracao-criativa` (seção *Economia de tokens*) e nos agentes:

- **Brief de produção** (`criacao/brief-producao.md`, até 4 KB por peça, escrito pelo `art-director`): única leitura completa dos produtores. Os documentos longos são consultados por seção.
- **Versão vigente só**: rodadas anteriores vão para `_versoes/`; ciclos anteriores de QA para `qualidade/_ciclos/`.
- **`estado.md` curto**, com histórico antigo em `historico.md`.
- **Modo expresso** para peças simples: sem pesquisa e estratégia novas.
- **Edição em vez de reescrita** nos HTML de design e motion; sem leitura de `_versoes/`.
- **QA incremental** a partir do ciclo 2.

## 3. Contexto fixo

Cada turno de cada agente carrega CLAUDE.md, as descrições das skills e as do plugin Blender (~4,4 mil tokens). Em fases sem 3D, o plugin pode ser desligado no projeto:

```bash
claude plugin disable blender-agent-skills@blender-agent-skills --scope project   # sem 3D
claude plugin enable  blender-agent-skills@blender-agent-skills --scope project   # antes de produção 3D
```

Ele continua habilitado por padrão (o validador exige), porque o `3d-artist` depende dele.

O hook do Impeccable em `.claude/settings.local.json` roda a cada Edit/Write e devolve texto ao contexto; mantenha-o, mas evite reescrever arquivos inteiros para não disparar verificações longas sem necessidade.

## 3b. Aprendizado sem custo extra

As lições do QA viram primeiro checagem automática (zero tokens) e, só quando não dá, uma linha na memória do agente, com teto de 12 regras / 2 KB por agente cobrado pelo validador. Ver `autoaprendizado.md`.

## 4. Medir antes e depois

1. **Conjunto fixo**: 3 briefings padrão (post estático, carrossel LinkedIn, Reels vertical), marcados `[DADOS DE DEMONSTRAÇÃO]`, em `documentacao/testes-tokens/briefings-padrao.md`. Não altere o texto entre rodadas.
2. **Rodada**: cada briefing numa sessão nova do Claude Code, do briefing à entrega.
3. **Consumo**: `node ferramentas/medir-tokens.mjs --sessao <id>` (ou `--desde/--ate`). Mostra tokens e custo estimado por agente e por modelo, lidos das transcrições locais em `~/.claude/projects/`.
4. **Métrica de custo**: custo por publicação **aprovada**, somando os ciclos de correção.
5. **Qualidade**: nota do `creative-qa` (sempre em Opus), falhas críticas, ciclos até aprovar, erros do `validar-midia.mjs` e comparação cega A/B feita pelo usuário.
6. **Aceite**: nota média cai no máximo 2 pontos, nenhuma falha crítica nova, nenhum ciclo extra e o usuário não prefere a versão antiga.

Registre cada rodada abaixo.

| Data | Configuração | Peça | Tokens | Custo est. | Nota QA | Ciclos | Observação |
|---|---|---|---:|---:|---:|---:|---|
| 2026-12-14 | linha de base (main, todos os agentes no modelo da sessão) | B1 post estático | 5.679.611 | US$ 5,40 | 87 | 1 | ~12 min · branch `claude/teste-tokens-b1-linha-de-base` |
| 2026-12-14 | linha de base (main, todos os agentes no modelo da sessão) | B2 carrossel LinkedIn | 7.124.038 | US$ 6,07 | 92 | 1 | ~15 min · branch `claude/teste-tokens-b2-linha-de-base` |
| 2026-12-14 | linha de base (main, todos os agentes no modelo da sessão) | B3 Reels 15 s | 13.462.897 | US$ 8,85 | 89 | 1 | ~27 min · motion-director 35% do custo · branch `claude/teste-tokens-b3-reels` |
| 2026-12-14 | linha de base — média | 3 peças | 8.755.515 | US$ 6,77 | 89,3 | 1 | Aceite do "depois": nota média ≥ 87,3, 1 ciclo, 0 falha crítica |
| 2026-12-14 | depois (PR #4) | B1 post estático | 3.917.048 | US$ 3,22 | 92 | 1 | Modo expresso · −40% custo · branch `claude/teste-tokens-b1-depois-1797282952` |
| 2026-12-14 | depois (PR #4) | B2 carrossel LinkedIn | 4.489.106 | US$ 3,44 | 88 | 1 | Modo expresso · −43% custo · branch `claude/medicao-tokens-b2-depois-1797282445` |
| 2026-12-14 | depois (PR #4) | B3 Reels 15 s | 9.575.226 | US$ 6,02 | 96 | 2 | Sem modo expresso · −32% custo · ciclo 1 reprovado (89) por falha crítica: hook 5 px fora da zona segura (motion-director em Sonnet) · branch `claude/teste-tokens-b3-depois-1797282448` |
| 2026-12-14 | depois — média | 3 peças | 5.993.793 | US$ 4,23 | 92,0 | 1,33 | −38% custo · nota +2,7 · **aceite falha em "nenhum ciclo extra" (B3)** · comparação cega pendente |
| 2026-12-15 | depois v2 (motion-director em Opus + piso de carrossel) | B2 carrossel LinkedIn | 4.632.794 | US$ 3,96 | 91 | 1 | Modo expresso · −35% custo · âncora visual em toda lâmina · branch `claude/teste-tokens-b2-depois-v2-1797356120` |
| 2026-12-15 | depois v2 (motion-director em Opus + piso de carrossel) | B3 Reels 15 s | 11.327.836 | US$ 7,31 | 92 | 1 | Sem modo expresso · −17% custo · motion-director US$ 2,85 · branch `claude/teste-tokens-b3-depois-v2-1797356117` |
| 2026-12-15 | configuração final — média (B1 depois + B2 e B3 v2) | 3 peças | 6.625.893 | US$ 4,83 | 91,7 | 1 | **−29% custo · nota +2,4 · sem ciclo extra · sem falha crítica** · comparação cega pendente |
