# Movix — AI Creative Studio

Agência de marketing e produção criativa **operada por agentes** no Claude Code. Recebe um pedido de conteúdo, refina o briefing com você, pesquisa, define estratégia, cria conceito e direção visual, produz posts, carrosséis, vídeos, motions e animações 3D, valida tudo e apresenta o pacote final para **sua aprovação**. Nada é publicado sem a sua ordem explícita.

Empresa atendida: segmento de **tecnologia** · Canais: **Instagram, LinkedIn, TikTok, Facebook**.

---

## Sumário

- [Arquitetura](#arquitetura)
- [Como usar](#como-usar)
- [Como iniciar uma campanha](#como-iniciar-uma-campanha)
- [Agentes](#agentes)
- [Skills](#skills)
- [Motion](#motion)
- [Produção 3D](#produção-3d)
- [Validação de entregas](#validação-de-entregas)
- [Adicionar skills e agentes](#adicionar-skills-e-agentes)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Documentação](#documentação)

---

## Arquitetura

```
Você ⇄ Creative Director (conversa principal + skill orquestracao-criativa)
          │  aciona subagentes com tarefas autocontidas (sem cadeias de agentes)
          ├─ Estratégia: brand-researcher · marketing-strategist
          ├─ Criação:    copywriter · art-director
          ├─ Produção:   graphic-designer · motion-director · 3d-artist
          └─ Qualidade:  creative-qa  (nota ≥ 85, sem falha crítica, ≤ 2 ciclos de correção)

Skills próprias (camada do estúdio) → skills externas (Social Media Skills, HyperFrames, Blender, Impeccable)
Ferramentas: HTML/CSS + Playwright · HyperFrames + GSAP · Blender 5.2+ · FFmpeg
```

Pipeline de toda solicitação: **Briefing → Pesquisa/Estratégia → Criação → Plano de produção → Produção → QA → Entrega**. Detalhes em [`documentacao/arquitetura.md`](documentacao/arquitetura.md).

## Como usar

1. Abra o Claude Code na raiz do repositório (`claude`) e confie na pasta.
2. Instale o plugin Blender, se for fazer 3D (ver [guia de instalação](documentacao/guia-de-instalacao.md)).
3. Converse normalmente. A conversa principal **é** o Creative Director (definido no [`CLAUDE.md`](CLAUDE.md)).

Opcional: `claude --agent creative-director` inicia uma sessão dedicada ao papel (substitui o system prompt padrão do Claude Code).

## Como iniciar uma campanha

Peça em linguagem natural, por exemplo:

> "Crie uma campanha de lançamento do nosso novo produto. Quero um post para Instagram, um carrossel para LinkedIn e um motion vertical."

O Creative Director vai:

1. Fazer **até 3 perguntas** por rodada, só o que falta.
2. Criar a pasta `projetos/AAAA-NNN-slug/` (`node ferramentas/novo-projeto.mjs "<slug>"`) e o `estado.md`.
3. Acionar os especialistas, etapa por etapa, registrando tudo no `estado.md`.
4. Rodar o QA, pedir correções e apresentar `entrega/relatorio-de-entrega.md`.

Para **retomar** um projeto: "continue o projeto 2026-001" — o estado vem do `estado.md`, não do histórico da conversa.

**Exemplo completo:** [`projetos/2026-001-demo-agents-movix/`](projetos/2026-001-demo-agents-movix/estado.md) — carrossel e motion da Movix explicando, para um público não técnico, como os agentes deste estúdio trabalham.

Antes da primeira campanha real, recomenda-se o **Brand Discovery**: "Vamos construir a identidade da marca." (ver [`marca/brandbook/00-indice-e-status.md`](marca/brandbook/00-indice-e-status.md)). A marca ainda não tem informações confirmadas — tudo está como `PENDENTE`.

## Agentes

| Agente | Use para | Exemplo |
|---|---|---|
| `brand-researcher` | Empresa, mercado, concorrentes, referências | "Pesquise como plataformas de IA para suporte se posicionam" |
| `marketing-strategist` | Objetivos, público, canais, CTA, KPIs | "Monte a estratégia do projeto 2026-002" |
| `copywriter` | Headlines, legendas, carrosséis, roteiros, tom de voz | "Três headlines para o post de lançamento" |
| `art-director` | Conceito, paleta, tipografia, moodboard, tokens | "Dois territórios visuais para a campanha" |
| `graphic-designer` | Posts, carrosséis, banners, infográficos | "Produza o carrossel LinkedIn e exporte o PDF" |
| `motion-director` | Motion, vídeo, storyboard, kinetic type, som | "Storyboard e motion vertical de 15 s" |
| `3d-artist` | Modelagem, materiais, luz, simulação, render | "Produto girando sob luz de estúdio, 4 s" |
| `creative-qa` | Validação e liberação | "Faça o QA do projeto 2026-002" |

Chame diretamente com `@nome-do-agente` ou deixe o Creative Director decidir. Lista e regras: [`documentacao/agentes.md`](documentacao/agentes.md).

## Skills

| Grupo | Qtde | Exemplos |
|---|---:|---|
| Próprias do estúdio | 10 | `orquestracao-criativa`, `sistema-de-marca`, `redacao-publicitaria`, `motion-design`, `controle-de-qualidade` |
| Social Media Skills | 23 | `brand-profile`, `hook-writer`, `carousel-writer`, `reels-script`, `platform-specs-and-validation` |
| HyperFrames Core | 6 | `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use` |
| Blender Agent Skills (plugin) | 28 | `blender-core`, `blender-pbr-materials`, `blender-rendering`, `blender-asset-qa` |
| Impeccable | 1 | design, crítica e refinamento visual |

Catálogo completo com versões, comandos e restrições: [`documentacao/catalogo-de-skills.md`](documentacao/catalogo-de-skills.md).

**Instalar mais uma skill externa** (escopo de projeto, versionada):

```bash
npx -y skills@1.10.1 add social-media-skills/skills -a claude-code --copy -y --no-gitignore -s <nome-da-skill>
```

Restaurar a partir do lock: `npx -y skills@1.10.1 install`.

## Motion

Stack: **HyperFrames** (composição HTML/CSS, timeline, render MP4) + **GSAP** (local ao projeto) + **FFmpeg**. Pipeline de 14 passos na skill `motion-design` e no fluxo [`fluxos/motion-graphics/`](fluxos/motion-graphics/README.md).

```bash
cd projetos/<id>/producao/arquivos-fonte/motion
npx -y hyperframes@0.10.23 init <peca> --non-interactive --skip-skills --resolution portrait
cd <peca> && npm install --save-exact gsap@3.15.0   # e use node_modules/gsap/dist/gsap.min.js
npx hyperframes@0.10.23 check
npx hyperframes@0.10.23 render -o ../../renderizacoes/<peca>/<peca>-v01.mp4 -q delivery
```

> Sempre `--skip-skills` no `init`: sem ele, o HyperFrames instala skills globalmente.

## Produção 3D

Blender **5.2 LTS+** com o plugin Blender Agent Skills. A cena é escrita como script `bpy` reprodutível + `.blend`; render em EEVEE (iteração) e Cycles (final); integração com o motion pelo HyperFrames. Ver skill `producao-3d` e [`fluxos/publicidade-3d/`](fluxos/publicidade-3d/README.md). Exemplo funcional: [`ferramentas/testes/blender-demo/cena.py`](ferramentas/testes/blender-demo/cena.py).

Blender só entra quando há produto 3D, materiais/luz física ou simulação — tipografia e gráficos ficam no HyperFrames.

## Validação de entregas

```bash
node ferramentas/validar-midia.mjs --listar                                   # formatos disponíveis
node ferramentas/validar-midia.mjs <arquivo> --formato instagram-reels         # imagem, PDF ou vídeo
node ferramentas/validar-estudio.mjs                                           # integridade do estúdio
node ferramentas/medir-tokens.mjs --sessao <id>                               # tokens e custo por agente
node ferramentas/verificar-design.mjs <pasta-da-peca>                         # logo × fundo, aspas, quebras, corpo mínimo
node ferramentas/verificar-motion.mjs <pasta-da-composicao>                   # tempo de leitura das cartelas
node ferramentas/aprender.mjs                                                 # lições do QA e histórico de notas
```

O QA usa a rubrica: briefing 25 · marca 20 · visual 20 · comunicação 15 · técnica 15 · plataforma 5. Aprovação com **≥ 85 e nenhuma falha crítica**. Especificações de plataforma ficam em [`ferramentas/formatos.json`](ferramentas/formatos.json) e [`documentacao/formatos-redes-sociais.md`](documentacao/formatos-redes-sociais.md) e **devem ser reverificadas** a cada 90 dias.

## Adicionar skills e agentes

- **Nova skill própria:** `.claude/skills/<nome-em-portugues>/SKILL.md` com frontmatter (`name`, `description`, opcional `when_to_use` como bloco `>-`), seções *Quando usar / não usar*, fluxo, critérios de qualidade e skills externas relacionadas.
- **Novo agente:** `.claude/agents/<camada>/<nome>.md` com `name`, `description`, `tools` (sem `Agent`), `skills`, e seções Responsabilidades · Entradas · Saídas · Skills relacionadas · Processo · Critérios de qualidade · Limites de atuação. Agentes novos aparecem na próxima sessão do Claude Code.
- **Nova especialidade** (landing page, apresentação, e-mail…): agente + skill + fluxo + linha na tabela de roteamento da `orquestracao-criativa`. Passo a passo em [`documentacao/arquitetura.md#extensibilidade`](documentacao/arquitetura.md#extensibilidade).
- Depois de qualquer mudança: `node ferramentas/validar-estudio.mjs`.

## Estrutura do repositório

```
CLAUDE.md                 regras globais e papel do Creative Director
.claude/agents/           orquestracao/ estrategia/ criacao/ producao/ qualidade/ (+ agentes do Impeccable)
.claude/skills/           10 skills próprias + 29 externas + Impeccable
.claude/settings.json     permissões e plugin Blender (escopo de projeto)
skills-lock.json          origem e commit das skills externas
marca/                    perfil, tom de voz, brandbook, logotipos, cores, tipografia, referências
fluxos/                   post-social, carrossel, campanha, motion-graphics, publicidade-3d, video-institucional
modelos/                  briefing, briefing-criativo, storyboard, checklist-qualidade, entrega, estado-do-projeto
producao/                 biblioteca compartilhada de assets do estúdio
projetos/                 uma pasta por campanha (AAAA-NNN-slug)
ferramentas/              novo-projeto, exportar-design, validar-midia, verificar-design, verificar-motion, aprender, medir-tokens, validar-estudio, formatos.json, testes/
aprendizado/              memória curta de cada agente (lições aprovadas do QA) + histórico de notas
documentacao/             diagnóstico, arquitetura, agentes, catálogo, diretrizes, formatos, instalação, relatório final
```

## Documentação

| Documento | Conteúdo |
|---|---|
| [diagnostico.md](documentacao/diagnostico.md) | Estado inicial, versões, riscos, plano |
| [arquitetura.md](documentacao/arquitetura.md) | Componentes, princípios, decisões, extensibilidade |
| [agentes.md](documentacao/agentes.md) | Agentes, ferramentas, colaboração |
| [catalogo-de-skills.md](documentacao/catalogo-de-skills.md) | Todas as skills, versões e comandos |
| [diretrizes-de-producao.md](documentacao/diretrizes-de-producao.md) | Organização, licenças, padrões técnicos |
| [formatos-redes-sociais.md](documentacao/formatos-redes-sociais.md) | Specs por plataforma e zonas seguras |
| [guia-de-instalacao.md](documentacao/guia-de-instalacao.md) | Pré-requisitos e instalação |
| [relatorio-final.md](documentacao/relatorio-final.md) | Resultado da implementação e testes |
| [economia-de-tokens.md](documentacao/economia-de-tokens.md) | Modelo por agente, regras de contexto e como medir consumo |
| [autoaprendizado.md](documentacao/autoaprendizado.md) | Como os agentes aprendem com o QA sem inflar tokens |

## Regras que nunca mudam

Não publicar sem autorização · não inventar dados · não copiar concorrentes · não usar assets sem licença · não expor credenciais · preservar originais · registrar decisões.
