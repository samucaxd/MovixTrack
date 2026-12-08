# Guia de instalação

## 1. Pré-requisitos

| Ferramenta | Versão mínima | Para quê | Verificar |
|---|---|---|---|
| Claude Code | 2.1.x (testado 2.1.339) | Agentes, skills, plugins | `claude --version` |
| Node.js | 22.20 (CLI `skills`); 22.19 (HyperFrames) | Ferramentas, HyperFrames | `node --version` |
| FFmpeg | 6.x | Render, validação, áudio | `ffmpeg -version` |
| Chrome/Chromium | recente | Render HyperFrames e export de design | — |
| Playwright | qualquer recente | `ferramentas/exportar-design.mjs` | `node -e "require('playwright')"` |
| Blender | **5.2 LTS ou superior** | Produção 3D | `blender --version` |
| Python | 3.11+ | Scripts do Blender Agent Skills | `python3 --version` |

## 2. Após clonar o repositório

```bash
git clone <repo> && cd <repo>
claude            # abra o Claude Code na raiz e confie na pasta quando solicitado
```

Já vêm versionados: as skills próprias, as 23 Social Media Skills, as 6 HyperFrames Core Skills, o Impeccable e os agentes. Nada a instalar para elas.

### Plugin Blender Agent Skills

O `.claude/settings.json` declara o marketplace e o plugin. Ao confiar na pasta, o Claude Code oferece a instalação. Para instalar manualmente:

```bash
claude plugin marketplace add EL4CTEO/blender-skills --scope project
claude plugin install blender-agent-skills@blender-agent-skills --scope project
```

> Em sessões do Claude Code na nuvem, marketplaces declarados pelo repositório não são adicionados automaticamente: rode os dois comandos no início da sessão.

### Playwright (máquina local)

```bash
npm i -g playwright   # ou instale como devDependency em ferramentas/
npx playwright install chromium
```

### Blender

Instale o Blender 5.2 LTS+ pelo site oficial (blender.org) ou gerenciador do sistema, garantindo que `blender` esteja no PATH ou defina `BLENDER_EXE`. Pacotes de distribuições Linux costumam estar desatualizados (o Ubuntu 24.04 oferece 4.x — incompatível).

Alternativa headless para testes/CI: `python3.13 -m venv .venv-bpy && .venv-bpy/bin/pip install bpy==5.3.0` (módulo `bpy` do PyPI; não substitui o Blender completo para trabalho com MCP/GUI).

Opcional: servidor MCP do Blender para os agentes trabalharem no Blender aberto (ver README do `EL4CTEO/blender-skills`).

## 3. Restaurar/atualizar skills externas

```bash
npx -y skills@1.10.1 list                      # listar
npx -y skills@1.10.1 install                   # restaurar a partir do skills-lock.json
npx -y skills@1.10.1 check                     # verificar atualizações
npx -y skills@1.10.1 update <skill>            # atualizar (revise o diff antes de commitar)
```

Instalar uma nova Social Media Skill (exemplo):

```bash
npx -y skills@1.10.1 add social-media-skills/skills -a claude-code --copy -y --no-gitignore -s trend-jacking
```

Depois: registre em `documentacao/catalogo-de-skills.md` e rode `node ferramentas/validar-estudio.mjs`.

## 4. Serviços externos e credenciais (não configurados)

Nenhuma credencial está configurada no repositório. Funcionalidades que dependem de conta/API key:

| Recurso | Usado por | Variável/configuração |
|---|---|---|
| HeyGen (avatar, TTS em nuvem, `hyperframes cloud render`, `share`) | media-use, hyperframes-cli | `npx hyperframes auth login` (conta HeyGen) |
| Geradores de imagem (Nano Banana, Ideogram, Flux…) | image-prompt | conforme a ferramenta escolhida |
| Geradores de vídeo (Veo, Kling, Luma…) | ai-video | conforme a ferramenta escolhida |
| WoopSocial (agendamento/publicação) | Social Media Skills | **não usar** sem autorização explícita |

Guarde chaves em `.env` (ignorado pelo git) ou nos segredos do ambiente. Nunca em arquivos versionados.

## 5. Verificação

```bash
node ferramentas/validar-estudio.mjs
```

Deve terminar com `0 erro(s)`.
