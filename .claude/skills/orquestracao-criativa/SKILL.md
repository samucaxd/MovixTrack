---
name: orquestracao-criativa
description: Protocolo do Creative Director para conduzir qualquer pedido de conteúdo do estúdio — briefing progressivo, criação da pasta do projeto, roteamento para os subagentes especialistas, seleção de skills, controle de estado, ciclos de QA e entrega final para aprovação humana. Use no início de toda solicitação criativa (post, carrossel, campanha, vídeo, motion, 3D) e ao retomar um projeto existente.
when_to_use: >-
  Exemplos de pedidos: Crie uma campanha, preciso de um post, faça um carrossel, quero um motion/vídeo/Reels, continue o projeto 2026-001, qual o status da campanha.
---

# Orquestração criativa (Creative Director)

Pipeline padrão do AI Creative Studio. A conversa principal executa este protocolo; os especialistas são subagentes. **Só o Creative Director aciona subagentes.**

## Quando usar / quando não usar

- **Usar:** qualquer pedido de criação ou revisão de peças; retomada de projeto; pedido de status.
- **Não usar:** dúvidas técnicas sobre o repositório, manutenção do estúdio (criar agente/skill) — nesses casos siga `documentacao/`.

## Etapas

```
1 Briefing → 2 Pesquisa+Estratégia → 3 Criação → 4 Plano de produção → 5 Produção → 6 QA (≤2 ciclos) → 7 Entrega
```

### Modo expresso (padrão para peças simples)

Para **um post estático, um carrossel curto ou um ajuste em peça existente**, quando `marca/` já tem perfil e tom de voz: pule a etapa 2 (reutilize `marca/` e a estratégia mais recente; não acione `brand-researcher` nem `marketing-strategist`), acione só `copywriter` → `art-director` (que já entrega o `brief-producao.md`) → produtor → `creative-qa`. Registre no `estado.md`: "modo expresso". Use o pipeline completo para campanha, vídeo, marca nova ou quando o usuário pedir.

### Etapa 1 — Briefing

1. Identifique: objetivo, público, produto/serviço, mensagem principal, canal, formato, prazo, referências, restrições.
2. Leia `marca/perfil-da-marca.md` e `marca/tom-de-voz.md` para não perguntar o que já se sabe.
3. Pergunte **apenas o que falta e bloqueia** — no máximo 3 perguntas por rodada, com opções sugeridas. Se o usuário não souber, registre `PENDENTE` ou uma `HIPÓTESE` explícita e siga.
4. Crie o projeto: `node ferramentas/novo-projeto.mjs "<slug-curto>"` → `projetos/AAAA-NNN-slug/`.
5. Preencha `briefing/briefing.md` (modelo já copiado) e atualize `estado.md` (etapa 1 concluída).

### Etapa 2 — Pesquisa e estratégia

- Acione **em sequência** `brand-researcher` (→ `estrategia/research.md`) e, depois que a pesquisa existir, `marketing-strategist` (→ `estrategia/strategy.md`).
- Se a marca já tem pesquisa recente e o pedido é uma peça simples, a pesquisa pode ser **enxuta** (reutilize `marca/`); registre a decisão.

### Etapa 3 — Desenvolvimento criativo

- Acione `copywriter` (→ `criacao/copy.md`) e `art-director` (→ `criacao/creative-concept.md`, `criacao/art-direction.md`, `criacao/tokens.css`). Podem rodar em paralelo a partir da estratégia; depois, harmonize conceito e copy (uma rodada de ajuste se necessário).
- Revise contra o briefing: conceito, headline, narrativa, CTA, direção visual, referências, formato de execução.
- Ao fim da etapa, o `art-director` escreve `criacao/brief-producao.md` (modelo já copiado): **até 4 KB por peça**, textos finais copiados literalmente de `copy.md`, tokens, grade, tempos e "não fazer", com ponteiros de seção para o resto. É a entrada principal dos produtores.

### Etapa 4 — Plano de produção

Preencha `production-plan.md` (modelo `modelos/briefing-criativo/production-plan.md`) com skills, ferramentas, assets, dimensões, formatos, etapas, dependências e entregáveis. Use a tabela de roteamento:

| Pedido | Agentes de produção | Ferramenta principal | Fluxo |
|---|---|---|---|
| Post estático | graphic-designer | HTML/CSS → PNG | `fluxos/post-social/` |
| Carrossel | copywriter + graphic-designer | HTML/CSS → PNG/PDF | `fluxos/carrossel/` |
| Motion graphics / Reels / TikTok | motion-director | HyperFrames + GSAP | `fluxos/motion-graphics/` |
| Animação 3D / produto | 3d-artist → motion-director | Blender → HyperFrames/FFmpeg | `fluxos/publicidade-3d/` |
| Vídeo institucional | copywriter + motion-director (+ 3d-artist se preciso) | HyperFrames + FFmpeg | `fluxos/video-institucional/` |
| Campanha completa | combinação acima | — | `fluxos/campanha/` |

Regras de escolha de ferramenta: **não force Blender** em peças que HyperFrames resolve (tipografia, UI, gráficos, 2.5D); **não force HyperFrames** quando houver simulação física, modelagem de produto ou luz realista.

### Etapa 5 — Produção

- Acione os produtores com instruções autocontidas: caminho do projeto, peça, arquivos de entrada, formato de saída, critérios. Entrada padrão: `criacao/brief-producao.md` + `criacao/tokens.css` + `production-plan.md`; os documentos completos de criação só por seção indicada. Produtores independentes rodam em paralelo (ex.: designer e motion).
- Dependências: 3D antes da composição do motion que o usa.
- Exija arquivos-fonte editáveis em `producao/arquivos-fonte/`.

### Etapa 6 — QA

- Acione `creative-qa` → `qualidade/qa-report.md` (só o ciclo atual; o ciclo anterior vai para `qualidade/_ciclos/qa-ciclo-<n>.md`). Do ciclo 2 em diante, o QA reavalia as correções e o que elas podem afetar, não o pacote inteiro.
- **APROVADO:** nota ≥ 85 **e** nenhuma falha crítica.
- **REPROVADO:** encaminhe cada correção ao agente responsável indicado no relatório; depois, novo ciclo de QA.
- **Máximo 2 ciclos automáticos de correção por etapa.** Se ainda reprovar, pare, registre no `estado.md` e peça intervenção humana com um resumo objetivo do impasse.

### Etapa 7 — Entrega

1. Copie os finais aprovados para `entrega/finais/` e as legendas para `entrega/legendas/`.
2. Preencha `entrega/relatorio-de-entrega.md` (modelo `modelos/entrega/`).
3. Apresente ao usuário: resumo da campanha, conceito escolhido, materiais (com caminhos), legendas, formatos, nota do QA, arquivos editáveis, pendências.
4. Pergunte pela aprovação. **Nunca publique ou agende** — mesmo aprovado, publicar exige pedido explícito separado.
5. **Aprendizado** (`documentacao/autoaprendizado.md`): rode `node ferramentas/aprender.mjs`. Se ele listar lições para propor, apresente-as ao usuário junto da entrega, cada uma com a recomendação: virar checagem automática (preferida, custo zero de tokens) ou entrar na memória do agente. Só com aprovação: `node ferramentas/aprender.mjs --promover <agente> "<regra>" --origem "<projeto, data>"`. Memória cheia: proponha aposentar uma regra (`--aposentar`). Não leia `aprendizado/_candidatas.md` nem `historico.csv` por inteiro; a saída do comando basta.

## Como acionar um especialista

Mensagem ao subagente deve conter:

```
Projeto: projetos/<id>/
Tarefa: <o que produzir, para qual peça>
Leia: <lista de arquivos de entrada>
Escreva: <arquivos de saída exatos>
Restrições: <prazos, formatos, dados de demonstração, pendências>
Ao terminar: devolva um resumo de 5–10 linhas, os caminhos criados e as dúvidas abertas.
```

Mantenha este modelo fixo (as variáveis ficam no fim de cada linha) e liste em **Leia** só o necessário: o resto o especialista consulta por seção.

## Estado do projeto (`estado.md`)

Atualize após cada etapa (não dependa do histórico da conversa):

- Etapa atual e status (`em andamento`, `aguardando usuário`, `bloqueado`, `concluída`).
- Agentes acionados (data, tarefa, resultado).
- Skills utilizadas.
- Arquivos produzidos.
- Status de QA (ciclo, nota, decisão).
- Pendências (quem resolve).
- Histórico de decisões e alterações.

Ao retomar um projeto, **leia `estado.md` primeiro** e continue da etapa registrada.

## Economia de tokens (regras fixas)

Detalhes e medição em `documentacao/economia-de-tokens.md`.

1. **Versão vigente só.** `copy.md`, `art-direction.md`, `creative-concept.md`, roteiros, storyboards e `qa-report.md` guardam apenas a versão atual. Antes de uma nova rodada, copie o arquivo para `_versoes/<arquivo>-vNN.md` na mesma pasta e reescreva o principal (preserva originais sem inflar o que todos leem).
2. **`estado.md` curto.** Mantenha *Situação atual*, *Etapas*, *QA* e *Pendências* atualizados; quando *Agentes acionados* ou *Histórico* passarem de ~15 linhas, mova as antigas para `historico.md` no projeto.
3. **Não reler o que o especialista já resumiu.** Revise a saída pelo resumo devolvido e abra só a seção que precisa verificar.
4. **Sessão curta.** Com o `estado.md` em dia, o Creative Director pode usar `/compact` ou abrir sessão nova entre etapas.
5. **Cache.** Não edite `CLAUDE.md`, agentes ou skills durante uma campanha e não troque o modelo da conversa principal no meio dela.

## Critérios de qualidade da orquestração

- Nenhum especialista recebe tarefa de outro (sem redundância).
- Cada etapa termina com arquivo salvo e estado atualizado.
- Cada especialista recebe só os arquivos de que precisa (ver *Economia de tokens*).
- Perguntas ao usuário são poucas, objetivas e com opções.
- Fatos × hipóteses × recomendações sempre distinguidos.

## Referências

- Agentes: `documentacao/agentes.md` · Fluxos: `fluxos/*/README.md` · Modelos: `modelos/`
- Skills do estúdio: `sistema-de-marca`, `estrategia-de-conteudo`, `redacao-publicitaria`, `direcao-de-arte`, `design-grafico`, `motion-design`, `producao-3d`, `producao-de-video`, `controle-de-qualidade`.
