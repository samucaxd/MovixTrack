# Relatório final — Implementação do AI Creative Studio

> Data: 2026-12-08 · Branch: `claude/wonderful-johnson-7h523t` · Claude Code 2.1.339
> Este relatório fecha as 10 fases da missão. Para usar o estúdio, comece pelo [`README.md`](../README.md).

## 1. Resumo executivo

O repositório agora funciona como uma agência de marketing e produção criativa operada por agentes do Claude Code:

- **Creative Director** na conversa principal (`CLAUDE.md` + skill `orquestracao-criativa`) e **8 subagentes especialistas**, organizados em estratégia, criação, produção e qualidade.
- **10 skills próprias** em português (as 9 pedidas mais `orquestracao-criativa`) que padronizam o trabalho e apontam para as skills externas, sem duplicá-las.
- **57 skills externas** em escopo de projeto: 23 Social Media Skills, 6 HyperFrames Core e 28 Blender Agent Skills via plugin. Somam-se a Impeccable (pré-existente) e o GSAP como dependência local de cada projeto de motion.
- **Ferramentas próprias** para criar projetos, exportar design, validar mídia contra especificações e validar o estúdio inteiro.
- HyperFrames e Blender (via `bpy`) **testados de verdade**, com render e validação técnica.
- Uma **campanha ponta a ponta** com dados de demonstração, conduzida pelos agentes até a entrega para aprovação humana (seção 7).

Nada foi publicado ou agendado. Nenhuma credencial foi criada ou gravada.

## 2. Estrutura criada

| Pasta / arquivo | Conteúdo |
|---|---|
| `CLAUDE.md` | Papel do Creative Director, equipe, 11 regras invioláveis, fontes de verdade da marca, QA |
| `.claude/agents/` | `orquestracao/`, `estrategia/`, `criacao/`, `producao/`, `qualidade/` (+ 5 agentes do Impeccable na raiz, preservados) |
| `.claude/skills/` | 10 skills próprias, 29 skills externas copiadas e a Impeccable |
| `.claude/settings.json` | Permissões (allow/ask/deny), marketplace e plugin do Blender. `settings.local.json` preservado |
| `skills-lock.json` | Origem e commit das 29 skills externas copiadas |
| `marca/` | `perfil-da-marca.md`, `tom-de-voz.md`, `brandbook/` (00–05) e pastas de identidade |
| `fluxos/` | 6 fluxos: post social, carrossel, motion graphics, publicidade 3D, vídeo institucional, campanha |
| `modelos/` | Modelos de briefing, pesquisa, estratégia, copy, conceito, direção de arte, plano de produção, storyboard, QA, entrega e estado |
| `projetos/` | Uma pasta por campanha (`AAAA-NNN-slug`), com `estado.md` |
| `producao/` | Biblioteca compartilhada de assets entre projetos |
| `ferramentas/` | Scripts Node, `formatos.json` e testes técnicos |
| `documentacao/` | Diagnóstico, arquitetura, agentes, catálogo de skills, formatos, diretrizes, instalação e este relatório |

## 3. Skills

### Instaladas

| Grupo | Qtde | Como | Versão |
|---|---:|---|---|
| Próprias do estúdio | 10 | Criadas em `.claude/skills/` | — |
| Social Media Skills (seleção pedida) | 23 | `npx skills@1.10.1 add social-media-skills/skills -a claude-code --copy -s …` | commit `f28cef2b` |
| HyperFrames Core | 6 | `npx skills@1.10.1 add heygen-com/hyperframes … -s …` | commit `ca7744fd`, CLI 0.10.23 |
| Blender Agent Skills | 28 | `claude plugin marketplace add` + `claude plugin install … --scope project` | plugin 1.4.3 |
| Impeccable | 1 | Pré-existente, verificada e **não** reinstalada | 4.13.2 |
| GSAP | — | `npm install --save-exact gsap@3.15.0` dentro de cada projeto de motion | 3.15.0 |

Detalhes, comandos e o agente que usa cada skill: [`catalogo-de-skills.md`](catalogo-de-skills.md).

### Não instaladas, e por quê

| Item | Motivo |
|---|---|
| 83 Social Media Skills restantes | Fora da seleção; evitar instalação indiscriminada e custo de contexto |
| HyperFrames `figma`, `slideshow`, `remotion-to-hyperframes` | On-demand segundo o README oficial |
| Cópia npm/`install.sh` das Blender skills | Duplicaria o plugin |
| Blender (aplicativo) | `download.blender.org` bloqueado pela rede deste ambiente |
| Skills citadas pelas Social Media Skills (`scheduling-and-queue`, `nano-banana`, `veo-3`, `heygen`…) | Fora do pedido; várias dependem de serviços pagos ou de publicação |

## 4. Agentes

| Camada | Agente | Skill própria | Observação |
|---|---|---|---|
| Orquestração | `creative-director` | `orquestracao-criativa` | Papel da conversa principal; arquivo só para `claude --agent` |
| Estratégia | `brand-researcher` | `sistema-de-marca` | Web habilitada; separa fato de hipótese |
| Estratégia | `marketing-strategist` | `estrategia-de-conteudo` | |
| Criação | `copywriter` | `redacao-publicitaria` | |
| Criação | `art-director` | `direcao-de-arte` | Integra Impeccable |
| Produção | `graphic-designer` | `design-grafico` | HTML/CSS → PNG/PDF |
| Produção | `motion-director` | `motion-design`, `producao-de-video` | HyperFrames + GSAP + FFmpeg |
| Produção | `3d-artist` | `producao-3d` | Blender 5.2+ via plugin |
| Qualidade | `creative-qa` | `controle-de-qualidade` | Sem `Edit`: avalia, não corrige |

Nenhum especialista tem a ferramenta `Agent`; só o Creative Director aciona subagentes. Durante a sessão, o Claude Code passou a listar os agentes das subpastas como **tipos nativos**, o que confirmou a varredura recursiva de `.claude/agents/`. Ver [`agentes.md`](agentes.md).

## 5. Fluxos, modelos e ferramentas

- **Pipeline de 7 etapas** (briefing → pesquisa/estratégia → criação → plano de produção → produção → QA → entrega), com estado em `projetos/<id>/estado.md`.
- **QA:** rubrica de 100 pontos (briefing 25, marca 20, visual 20, comunicação 15, técnica 15, plataforma 5), mínimo 85, 10 falhas críticas não compensáveis, no máximo 2 ciclos automáticos de correção.

| Ferramenta | Função |
|---|---|
| `node ferramentas/novo-projeto.mjs "<slug>"` | Cria a pasta do projeto com modelos e `estado.md` |
| `node ferramentas/exportar-design.mjs <pasta> --saida <pasta> [--pdf]` | Exporta peças HTML/CSS para PNG/PDF com Playwright, offline, e detecta transbordo e fontes que falharam |
| `node ferramentas/validar-midia.mjs <arquivo> --formato <id>` | Valida extensão, dimensões, codec, fps, duração, páginas de PDF, loudness e quadros pretos contra `formatos.json` |
| `node ferramentas/validar-estudio.mjs` | Valida estrutura, nomes, frontmatter, agentes, referências, lock, plugin, configurações e segredos |

## 6. Testes técnicos executados

| Teste | Resultado |
|---|---|
| `validar-estudio.mjs` | ✅ 0 erros na execução final (seção 9) |
| HyperFrames + GSAP local (`ferramentas/testes/hyperframes-demo`) | ✅ `check` sem erros; render 1080×1920, H.264, 30 fps em 9,4 s; validado como `instagram-reels` |
| Blender via `bpy` 5.3.0 (`ferramentas/testes/blender-demo/cena.py`) | ✅ 12 quadros Cycles 540×960 em 47 s, `.blend` salvo. Achado: `world.color` não altera o fundo no 5.x; corrigido com o nó Background |
| `exportar-design.mjs` | ✅ PNG e PDF gerados e aprovados por `validar-midia.mjs` |
| Testes negativos de `validar-midia.mjs` | ✅ Detectou extensão errada, dimensões erradas, `yuv444p`, loudness fora do alvo e quadros pretos |
| Parsing das skills | ✅ Após correção do YAML de `when_to_use` (seção 8), todas as skills aparecem com descrição completa |

## 7. Teste ponta a ponta

Pedido de teste: *"Crie uma campanha de lançamento de uma nova solução de inteligência artificial para uma empresa de tecnologia. Quero um post para Instagram, um carrossel para LinkedIn e um motion publicitário vertical."*

Projeto: `projetos/2026-001-lancamento-solucao-ia-demo/` — **removido a pedido do usuário em 2026-12-08** e substituído por `projetos/2026-001-demo-agents-movix/` (peças da Movix explicando os agentes). O projeto original pode ser recuperado no histórico do git, no commit `7315d69`. Todos os dados são fictícios e marcados como **[DADOS DE DEMONSTRAÇÃO]**: a empresa é a **DemoTech** e o produto, o **Pulso IA**, uma IA que lê, resume e classifica chamados de suporte e sugere uma resposta para o time humano decidir.

| Etapa | Quem | Resultado |
|---|---|---|
| 1. Briefing | Creative Director | 3 perguntas progressivas, respondidas com dados de demonstração → `briefing/briefing.md` |
| 2. Pesquisa e estratégia | brand-researcher → marketing-strategist | `research.md` com fontes verificáveis e números omitidos; `strategy.md` com a ideia central, LinkedIn como canal principal e KPI de demonstrações agendadas (metas PENDENTE) |
| 3. Criação | copywriter + art-director (em paralelo) | Copy das 3 peças e roteiro do motion; território visual "Fila em ordem" (tracejado = sugestão da IA, laranja sólido = decisão humana) e `tokens.css` |
| 4. Plano de produção | Creative Director | `production-plan.md`, fontes locais com licença registrada |
| 5. Produção | graphic-designer + motion-director (em paralelo) | Post 1080×1350, carrossel PDF de 6 páginas e motion HyperFrames 1080×1920, todos validados por `validar-midia.mjs` |
| 6. QA | creative-qa | **Ciclo 1: 91/100**, aprovado, com 15 apontamentos. Ciclo 2 corrigiu o rascunho do motion, o tempo do CTA, a legibilidade do aviso, as legendas e as licenças → **94/100, APROVADO**, sem falha crítica |
| 7. Entrega | Creative Director | `entrega/finais/`, `entrega/legendas/` e `entrega/relatorio-de-entrega.md`; status **aguardando aprovação humana** |

O teste confirmou o que precisava confirmar:
- **Orquestração:** o pipeline funciona com agentes reais, em paralelo onde não há dependência, e o `estado.md` registra cada etapa.
- **Limite de QA:** a reprovação de itens gerou correções atribuídas ao agente responsável, dentro do limite de 2 ciclos.
- **Versões preservadas:** o motion v01 e a fonte dele continuam no repositório.
- **Regras invioláveis:** nada foi publicado e nenhum dado foi inventado. As URLs ficaram PENDENTE e as legendas novas, como RECOMENDAÇÃO.

Achados de processo, já incorporados:
- As fontes declaradas com `local()` podem vir do sistema em vez dos arquivos do projeto. A saída foi redeclarar as famílias com nomes próprios.
- Os textos de licença OFL e Apache precisam acompanhar as fontes versionadas.
- Textos de interface "ilustrativos" criados na produção também precisam passar pelo QA de claims. Foi assim que o QA pegou o "Já pedimos a correção" no rascunho do motion.

## 8. Problemas encontrados

| Problema | Impacto | Tratamento |
|---|---|---|
| Domínios bloqueados pelo proxy (`hyper-frames.com`, `gsap.com`, `download.blender.org`, vários sites de concorrentes) | Documentação e downloads | Uso dos READMEs oficiais no GitHub e da documentação npm; pesquisa por trechos de busca; Blender testado via `bpy` |
| `WebFetch` falha em muitos domínios, `WebSearch` funciona | Pesquisa de mercado | `research.md` registra o que veio de trechos de busca |
| Blender completo ausente | Scripts do plugin (`run_in_blender.py`) não exercitados | Teste da cena via `bpy`; instalação documentada |
| `when_to_use` com várias strings entre aspas era YAML inválido | Skills próprias apareciam sem descrição | Convertido para bloco `>-` |
| HyperFrames carrega o GSAP por CDN, que está bloqueado | Render quebraria offline | GSAP local fixado por projeto |
| `hyperframes init` sem `--skip-skills` instala skills globalmente | Duplicação fora do projeto | Regra documentada: sempre `--skip-skills` |
| `tokens.css` da campanha com caminhos de fonte do sistema | Render não portátil | Caminhos relativos à pasta de fontes do próprio projeto |
| Fontes com `local()` usavam a cópia do sistema; fontes versionadas sem o texto da licença; texto de interface ilustrativo com claim de ação | Achados do teste E2E | Corrigidos no projeto e incorporados às skills `direcao-de-arte`, `design-grafico`, `motion-design` e `controle-de-qualidade`, às diretrizes de produção e ao checklist de QA |

## 9. Configurações que ainda dependem de você

| Item | Por quê | Onde está documentado |
|---|---|---|
| Instalar **Blender 5.2+** na máquina de produção 3D | O plugin exige o executável `blender` | `guia-de-instalacao.md` |
| Instalar o plugin em sessões na nuvem (`claude plugin marketplace add …` + `install`) | Sessões remotas não instalam marketplaces declarados automaticamente | `catalogo-de-skills.md` §4 |
| Preencher a **marca real** (`marca/perfil-da-marca.md`, `tom-de-voz.md`, brandbook) | Hoje só segmento e canais são `CONFIRMADO` | `marca/` |
| API keys de serviços externos (HeyGen, geradores de imagem/vídeo), se for usá-los | Nenhuma foi criada; usar `.env` (ignorado) e documentar só o nome da variável | `guia-de-instalacao.md` |
| Trilhas e efeitos sonoros licenciados | Motion da demonstração saiu sem áudio | `diretrizes-de-producao.md` |
| Decidir sobre **Git LFS** para finais grandes | Renders intermediários já são ignorados; finais ficam versionados | `diagnostico.md` R7 |
| Reverificar limites de formato marcados como `null` em `formatos.json` | Não foi possível confirmar todos nas fontes oficiais | `formatos-redes-sociais.md` |
| Autorizar qualquer publicação | O estúdio nunca publica ou agenda sozinho | `CLAUDE.md`, regra 1 |
