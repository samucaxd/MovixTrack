# Agentes

| Agente | Arquivo | Camada | Skills pré-carregadas | Ferramentas | Escreve em |
|---|---|---|---|---|---|
| `creative-director` | `.claude/agents/orquestracao/creative-director.md` | Orquestração | `orquestracao-criativa` | todas (conversa principal) | `briefing/`, `estado.md`, `production-plan.md`, `entrega/` |
| `brand-researcher` | `.claude/agents/estrategia/brand-researcher.md` | Estratégia | `sistema-de-marca` | Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, Skill | `estrategia/research.md`, `marca/perfil-da-marca.md`, `marca/brandbook/01-*` |
| `marketing-strategist` | `.claude/agents/estrategia/marketing-strategist.md` | Estratégia | `estrategia-de-conteudo` | Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, Skill | `estrategia/strategy.md` |
| `copywriter` | `.claude/agents/criacao/copywriter.md` | Criação | `redacao-publicitaria` | Read, Write, Edit, Glob, Grep, WebSearch, WebFetch, Skill | `criacao/copy.md`, roteiros, `entrega/legendas/`, `marca/tom-de-voz.md` |
| `art-director` | `.claude/agents/criacao/art-director.md` | Criação | `direcao-de-arte` | + Bash | `criacao/creative-concept.md`, `art-direction.md`, `tokens.css`, `brief-producao.md`, `marca/brandbook/` (02, 04, 05) |
| `graphic-designer` | `.claude/agents/producao/graphic-designer.md` | Produção | `design-grafico` | Read, Write, Edit, Glob, Grep, Bash, Skill | `producao/arquivos-fonte/design/`, `producao/renderizacoes/` |
| `motion-director` | `.claude/agents/producao/motion-director.md` | Produção | `motion-design`, `producao-de-video` | Read, Write, Edit, Glob, Grep, Bash, Skill | `criacao/storyboard-*`, `producao/arquivos-fonte/motion/`, renders |
| `3d-artist` | `.claude/agents/producao/3d-artist.md` | Produção | `producao-3d` | Read, Write, Edit, Glob, Grep, Bash, Skill | `producao/arquivos-fonte/3d/`, `producao/renderizacoes/3d/` |
| `creative-qa` | `.claude/agents/qualidade/creative-qa.md` | Qualidade | `controle-de-qualidade` | Read, Write, Glob, Grep, Bash, WebSearch, WebFetch, Skill (**sem Edit**) | `qualidade/qa-report.md` |

Modelo e esforço de cada agente: ver [`economia-de-tokens.md`](economia-de-tokens.md) (Opus em copy, arte, motion e QA; Sonnet em pesquisa, estratégia, design e 3D). Cada especialista lê a própria memória curta em `aprendizado/<agente>.md` (ver [`autoaprendizado.md`](autoaprendizado.md)).

Agentes auxiliares pré-existentes do Impeccable (só `model`/`effort` ajustados para Sonnet/medium): `impeccable-asset-producer`, `impeccable-documenter`, `impeccable-finish-reviewer`, `impeccable-manual-edit-applier`, `impeccable-motion-reviewer`. São usados pela skill `impeccable` quando o art-director ou o graphic-designer a invocam.

## Regras de colaboração

1. Somente o Creative Director aciona subagentes. Nenhum especialista tem a ferramenta `Agent`.
2. Cada especialista lê os arquivos de entrada indicados, escreve **apenas** nos seus arquivos de saída e devolve um resumo + caminhos + dúvidas.
3. Conflito entre especialistas (ex.: copy não cabe no layout) → o especialista relata; o Creative Director decide e reaciona quem precisa ajustar.
4. O `creative-qa` nunca corrige; atribui a correção ao agente dono do artefato.
5. Paralelismo: estratégia (pesquisa → estratégia em sequência), criação (copy ∥ arte), produção (design ∥ motion; 3D antes da composição que depende dele).

## Como usar cada agente diretamente

Normalmente o Creative Director aciona os agentes. Para chamar um diretamente na conversa:

- Mencione-o: `@brand-researcher pesquise os concorrentes de <empresa>` (ou peça "use o brand-researcher para…").
- Liste os disponíveis com `/agents`.
- Para rodar a sessão inteira como Creative Director dedicado: `claude --agent creative-director`.

## Exemplos de pedido por agente

| Agente | Exemplo |
|---|---|
| brand-researcher | "Pesquise o mercado de plataformas de IA para atendimento no Brasil e liste fontes." |
| marketing-strategist | "Monte a estratégia de lançamento a partir do briefing 2026-002." |
| copywriter | "Escreva 3 headlines e a legenda do post de Instagram do projeto 2026-002." |
| art-director | "Proponha dois territórios visuais para a campanha e gere o tokens.css." |
| graphic-designer | "Produza o carrossel LinkedIn de 7 slides conforme copy.md e exporte o PDF." |
| motion-director | "Faça o storyboard e o motion vertical de 15 s do lançamento." |
| 3d-artist | "Modele e anime o produto girando sob luz de estúdio, 4 s, 1080×1920." |
| creative-qa | "Faça o QA completo do projeto 2026-002." |
