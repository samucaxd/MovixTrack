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
| `motion-director` | sonnet | medium | Executa storyboard aprovado; é o maior consumidor |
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

## 4. Medir antes e depois

1. **Conjunto fixo**: 3 briefings padrão (post estático, carrossel LinkedIn, Reels vertical), marcados `[DADOS DE DEMONSTRAÇÃO]`.
2. **Rodada**: cada briefing numa sessão nova do Claude Code, do briefing à entrega.
3. **Consumo**: `node ferramentas/medir-tokens.mjs --sessao <id>` (ou `--desde/--ate`). Mostra tokens e custo estimado por agente e por modelo, lidos das transcrições locais em `~/.claude/projects/`.
4. **Métrica de custo**: custo por publicação **aprovada**, somando os ciclos de correção.
5. **Qualidade**: nota do `creative-qa` (sempre em Opus), falhas críticas, ciclos até aprovar, erros do `validar-midia.mjs` e comparação cega A/B feita pelo usuário.
6. **Aceite**: nota média cai no máximo 2 pontos, nenhuma falha crítica nova, nenhum ciclo extra e o usuário não prefere a versão antiga.

Registre cada rodada abaixo.

| Data | Configuração | Peça | Tokens | Custo est. | Nota QA | Ciclos | Observação |
|---|---|---|---:|---:|---:|---:|---|
| | linha de base (antes) | | | | | | |
