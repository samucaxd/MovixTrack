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

- Acione os produtores com instruções autocontidas: caminho do projeto, peça, arquivos de entrada, formato de saída, critérios. Produtores independentes rodam em paralelo (ex.: designer e motion).
- Dependências: 3D antes da composição do motion que o usa.
- Exija arquivos-fonte editáveis em `producao/arquivos-fonte/`.

### Etapa 6 — QA

- Acione `creative-qa` → `qualidade/qa-report.md`.
- **APROVADO:** nota ≥ 85 **e** nenhuma falha crítica.
- **REPROVADO:** encaminhe cada correção ao agente responsável indicado no relatório; depois, novo ciclo de QA.
- **Máximo 2 ciclos automáticos de correção por etapa.** Se ainda reprovar, pare, registre no `estado.md` e peça intervenção humana com um resumo objetivo do impasse.

### Etapa 7 — Entrega

1. Copie os finais aprovados para `entrega/finais/` e as legendas para `entrega/legendas/`.
2. Preencha `entrega/relatorio-de-entrega.md` (modelo `modelos/entrega/`).
3. Apresente ao usuário: resumo da campanha, conceito escolhido, materiais (com caminhos), legendas, formatos, nota do QA, arquivos editáveis, pendências.
4. Pergunte pela aprovação. **Nunca publique ou agende** — mesmo aprovado, publicar exige pedido explícito separado.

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

## Critérios de qualidade da orquestração

- Nenhum especialista recebe tarefa de outro (sem redundância).
- Cada etapa termina com arquivo salvo e estado atualizado.
- Perguntas ao usuário são poucas, objetivas e com opções.
- Fatos × hipóteses × recomendações sempre distinguidos.

## Referências

- Agentes: `documentacao/agentes.md` · Fluxos: `fluxos/*/README.md` · Modelos: `modelos/`
- Skills do estúdio: `sistema-de-marca`, `estrategia-de-conteudo`, `redacao-publicitaria`, `direcao-de-arte`, `design-grafico`, `motion-design`, `producao-3d`, `producao-de-video`, `controle-de-qualidade`.
