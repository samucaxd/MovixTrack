# Catálogo de Skills

> Última atualização: 2026-12-08 · Claude Code 2.1.339 · CLI `skills` 1.10.1

Este catálogo registra **todas** as skills disponíveis no estúdio: origem, versão, comando de instalação, agente(s) que a usam e restrições. Ao instalar, remover ou criar uma skill, atualize este arquivo e rode `node ferramentas/validar-estudio.mjs`.

## Resumo

| Grupo | Qtde | Escopo | Onde fica |
|---|---:|---|---|
| Skills próprias do estúdio | 10 | Projeto (versionadas) | `.claude/skills/<nome>/` |
| Social Media Skills (seleção) | 23 | Projeto (versionadas, cópia) | `.claude/skills/<nome>/` + `skills-lock.json` |
| HyperFrames Core Skills | 6 | Projeto (versionadas, cópia) | `.claude/skills/<nome>/` + `skills-lock.json` |
| Blender Agent Skills (plugin) | 28 | Projeto (plugin declarado em `.claude/settings.json`) | Cache de plugins do Claude Code |
| Impeccable (pré-existente) | 1 (+5 agentes) | Projeto (versionada) | `.claude/skills/impeccable/` |
| GSAP | — | Biblioteca npm, **não é skill** | `package.json` de cada projeto de motion |

---

## 1. Skills próprias (camada de especialização do estúdio)

Orquestram e padronizam o trabalho; **não** duplicam as skills externas — apontam para elas.

| Skill | Função | Agente principal | Skills externas que orquestra |
|---|---|---|---|
| `orquestracao-criativa` | Pipeline de 7 etapas, roteamento, estado do projeto | Creative Director (conversa principal) | todas |
| `sistema-de-marca` | Brand Discovery e brandbook (fatos × hipóteses) | brand-researcher, art-director, copywriter | brand-profile, voice-builder, audience-research, competitor-analysis, impeccable |
| `estrategia-de-conteudo` | Estratégia, pilares, canais, KPIs, calendário de campanha | marketing-strategist | social-strategy, content-pillars, goals-and-kpis, campaign-and-launch-planning, content-calendar, idea-generation-and-ideation |
| `redacao-publicitaria` | Copy, headlines, legendas, roteiros, carrosséis | copywriter | hook-writer, caption-writer, linkedin-post-writer, carousel-writer, reels-script, tiktok-script, short-form-video-script, writing-style-and-tone, cross-platform-repurposing, content-research-and-sourcing |
| `direcao-de-arte` | Conceito visual, moodboard, sistema visual por peça | art-director | impeccable, image-prompt |
| `design-grafico` | Posts, carrosséis, banners e infográficos em HTML/CSS → PNG/PDF | graphic-designer | impeccable, image-prompt, carousel-writer |
| `motion-design` | Pipeline de motion (14 passos), storyboard, técnicas | motion-director | hyperframes, hyperframes-cli, hyperframes-registry, media-use |
| `producao-3d` | Pipeline 3D com Blender e integração com motion | 3d-artist | blender-core e demais `blender-*` |
| `producao-de-video` | Vídeo institucional, Reels/TikTok, áudio, export e FFmpeg | motion-director | hyperframes-cli, media-use, ai-video, reels-script, tiktok-script |
| `controle-de-qualidade` | Rubrica 100 pts, falhas críticas, ciclos de correção, validação de mídia | creative-qa | platform-specs-and-validation (só especificações), impeccable (critique/audit), hyperframes-cli (check), blender-asset-qa |

---

## 2. Social Media Skills — `social-media-skills/skills`

- Repositório: https://github.com/social-media-skills/skills (licença MIT)
- Commit instalado: `f28cef2b7067ec64e79c9d85421c022c06659e03` (registrado em `skills-lock.json`)
- Catálogo completo: 106 skills — **instaladas apenas 23**, conforme seleção.

**Comando executado** (escopo de projeto, cópia, seleção individual):

```bash
npx -y skills@1.10.1 add social-media-skills/skills -a claude-code --copy -y --no-gitignore \
  -s brand-profile -s voice-builder -s writing-style-and-tone -s audience-research \
  -s social-strategy -s content-pillars -s goals-and-kpis \
  -s idea-generation-and-ideation -s content-research-and-sourcing -s competitor-analysis \
  -s content-calendar -s campaign-and-launch-planning \
  -s hook-writer -s caption-writer -s linkedin-post-writer -s carousel-writer \
  -s short-form-video-script -s reels-script -s tiktok-script -s cross-platform-repurposing \
  -s image-prompt -s ai-video -s platform-specs-and-validation
```

| Grupo | Skill | Usada por |
|---|---|---|
| Fundação | `brand-profile` | brand-researcher |
| Fundação | `voice-builder` | copywriter |
| Fundação | `writing-style-and-tone` | copywriter, creative-qa |
| Fundação | `audience-research` | brand-researcher, marketing-strategist |
| Fundação | `social-strategy` | marketing-strategist |
| Fundação | `content-pillars` | marketing-strategist |
| Fundação | `goals-and-kpis` | marketing-strategist |
| Planejamento | `idea-generation-and-ideation` | marketing-strategist, copywriter |
| Planejamento | `content-research-and-sourcing` | brand-researcher, creative-qa |
| Planejamento | `competitor-analysis` | brand-researcher |
| Planejamento | `content-calendar` | marketing-strategist |
| Planejamento | `campaign-and-launch-planning` | marketing-strategist |
| Redação | `hook-writer` | copywriter |
| Redação | `caption-writer` | copywriter |
| Redação | `linkedin-post-writer` | copywriter |
| Redação | `carousel-writer` | copywriter, graphic-designer |
| Redação | `short-form-video-script` | copywriter, motion-director |
| Redação | `reels-script` | copywriter |
| Redação | `tiktok-script` | copywriter |
| Redação | `cross-platform-repurposing` | copywriter |
| Produção | `image-prompt` | art-director, graphic-designer |
| Produção | `ai-video` | motion-director |
| Produção | `platform-specs-and-validation` | creative-qa |

**Restrições de uso no estúdio**

- Essas skills foram escritas em torno do serviço **WoopSocial** para agendamento/publicação. No estúdio, **é proibido** chamar endpoints de publicação/agendamento. `platform-specs-and-validation` é usada só pelas especificações; a validação técnica local é feita por `ferramentas/validar-midia.mjs`.
- Várias skills citam outras que **não** foram instaladas (ex.: `scheduling-and-queue`, `thread-writer`, `nano-banana`, `veo-3`, `heygen`). Os agentes não devem instalá-las automaticamente; quando uma referência dessas aparecer, sigam a alternativa local ou registrem como pendência.
- Os arquivos `brand-profile.md` e `voice.md` dessas skills correspondem a `marca/perfil-da-marca.md` e `marca/tom-de-voz.md` (ver `CLAUDE.md`).

---

## 3. HyperFrames Core Skills — `heygen-com/hyperframes`

- Repositório: https://github.com/heygen-com/hyperframes (Apache 2.0)
- Commit instalado: `ca7744fd14…` (registrado em `skills-lock.json`) · CLI `hyperframes` 0.10.23
- Seleção: o conjunto **Core Skills** que o README define (6 skills). On-demand (`figma`, `slideshow`, `remotion-to-hyperframes`) **não** instaladas.

```bash
npx -y skills@1.10.1 add heygen-com/hyperframes -a claude-code --copy -y --no-gitignore \
  -s hyperframes -s hyperframes-cli -s hyperframes-registry -s media-use \
  -s reverse-any-video -s style-sampling
```

| Skill | Função | Usada por |
|---|---|---|
| `hyperframes` | Contrato de render, loop de trabalho, referências de formato/motion | motion-director |
| `hyperframes-cli` | init, check, preview, render, inspect | motion-director, creative-qa |
| `hyperframes-registry` | ~450 blocos editáveis (transições, kinetic type, 3D, câmeras) | motion-director |
| `media-use` | Música, SFX, voz, imagens, cutouts, color grade | motion-director |
| `reverse-any-video` | Reconstruir um vídeo existente como projeto editável | motion-director (só com material próprio/licenciado) |
| `style-sampling` | Episódios em estilos prontos (ex.: 3D Brand Explainer) | motion-director |

**Requisitos verificados:** Node.js ≥ 22.19 (v22.23.5 ✔), FFmpeg (6.1.1 ✔), Chrome/Chromium headless (✔).

**Regras do estúdio**

- Sempre `npx hyperframes init <nome> --non-interactive --skip-skills`. **Sem `--skip-skills` o `init` instala skills globalmente** em `~/.claude/skills`, duplicando as do projeto.
- Fixar a versão do CLI nos scripts do projeto (`hyperframes@0.10.23`).
- `reverse-any-video` não pode ser usada para copiar campanhas de terceiros (regra 4 do `CLAUDE.md`).
- Recursos HeyGen (avatar, voz em nuvem, `cloud render`, `share`) exigem conta/API key: **não configurados**. Preferir ferramentas locais.
- Atualização alternativa (alinhada à versão do CLI): `npx hyperframes skills update` — atenção: instala em escopo global; no estúdio prefira repetir o `npx skills add` acima.

---

## 4. Blender Agent Skills — `EL4CTEO/blender-skills`

- Repositório: https://github.com/EL4CTEO/blender-skills (MIT) · Plugin `blender-agent-skills` **v1.4.3**
- Requisito: **Blender 5.2 LTS ou superior** (validado pelo projeto no 5.3). Um servidor MCP do Blender é opcional.

**Comandos executados** (método oficial de plugin, escopo de projeto):

```bash
claude plugin marketplace add EL4CTEO/blender-skills --scope project
claude plugin install blender-agent-skills@blender-agent-skills --scope project
```

Isso gravou `extraKnownMarketplaces` e `enabledPlugins` em `.claude/settings.json`. Cada colaborador recebe a oferta de instalar o plugin ao confiar na pasta. **Não** foi feita instalação paralela via `npx @el4cteo/blender-skills` ou `install.sh`, para não haver duas cópias das mesmas skills.

> Sessões na nuvem do Claude Code **não** adicionam marketplaces declarados pelo repositório automaticamente; nesses ambientes, rode os dois comandos acima no início da sessão.

| Capacidade pedida | Skill |
|---|---|
| Base / execução / API 5.x | `blender-core`, `blender-scene-setup` |
| Modelagem | `blender-hardsurface-modeling`, `blender-sculpting`, `blender-geometry-nodes` |
| UV mapping | `blender-retopology-uv` |
| Materiais PBR | `blender-pbr-materials` |
| Texturização | `blender-texturing`, `blender-texture-baking` |
| Iluminação | `blender-lighting-lookdev`, `blender-time-of-day` |
| Rigging | `blender-character-rigging`, `blender-facial-shapekeys` |
| Animação | `blender-animation` |
| Simulações | `blender-simulation`, `blender-weather-fx` |
| Renderização | `blender-rendering`, `blender-stylized-npr` |
| Exportação | `blender-export-pipelines` |
| Quality Assurance | `blender-asset-qa` |
| Outras (instaladas com o plugin) | `blender-clothing`, `blender-hair-grooming`, `blender-environment-kits`, `blender-game-optimization`, `blender-video-editing`, `blender-addon-development`, `blender-pipeline-automation`, `blender-workflow-recipes` |

Custo de contexto declarado pelo plugin: ~4,4 mil tokens sempre carregados (descrições das 28 skills). Para reduzir, é possível desativar o plugin em projetos sem 3D (`claude plugin disable blender-agent-skills@blender-agent-skills --scope project`).

---

## 5. Impeccable (pré-existente)

- Local: `.claude/skills/impeccable/` · versão da skill **4.13.2**, launcher 0.1.36 · Apache 2.0
- Agentes: `impeccable-asset-producer`, `impeccable-documenter`, `impeccable-finish-reviewer`, `impeccable-manual-edit-applier`, `impeccable-motion-reviewer` (em `.claude/agents/`, raiz)
- Hooks em `.claude/settings.local.json` (preservados).
- **Não reinstalada.**

**Integração no estúdio:** direção de arte (sistema visual, tipografia, cor), crítica visual (`critique`, `audit`), refinamento (`polish`, `typeset`, `colorize`, `bolder`, `quieter`) e revisão de motion web (`animate` + `impeccable-motion-reviewer`). **Não substitui** HyperFrames (vídeo), Blender (3D) nem as regras de formato de redes sociais.

---

## 6. GSAP (biblioteca, não skill)

- Pacote npm `gsap` (última versão verificada: 3.15.1; o scaffold do HyperFrames 0.10.23 usa 3.15.0). Licença "Standard no-charge" (https://gsap.com/standard-license).
- O HyperFrames carrega o GSAP por CDN (`cdn.jsdelivr.net`) por padrão. Para render determinístico e offline, o estúdio instala o GSAP **dentro de cada projeto de motion**:

```bash
cd projetos/<id>/producao/arquivos-fonte/motion/<peca>
npm install --save-exact gsap@3.15.0
# no index.html: <script src="node_modules/gsap/dist/gsap.min.js"></script>
```

- Nunca instalar GSAP globalmente nem na raiz do repositório.

---

## 7. Skills avaliadas e **não** instaladas

| Skill / ferramenta | Motivo |
|---|---|
| 83 Social Media Skills restantes | Fora da seleção pedida (evitar instalação indiscriminada e excesso de contexto) |
| HyperFrames `figma`, `slideshow`, `remotion-to-hyperframes` | On-demand segundo o README; instalar quando um briefing exigir |
| Cópia npm/`install.sh` das Blender skills | Evitar duplicação com o plugin |
| Blender (aplicativo) | Não instalado neste ambiente; download bloqueado pela rede. Ver `guia-de-instalacao.md` |
