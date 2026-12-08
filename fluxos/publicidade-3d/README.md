# Fluxo: publicidade 3D / animação de produto

**Agentes:** creative-director · art-director (estilo 3D) · motion-director (storyboard e composição) · 3d-artist · creative-qa
**Skills:** `producao-3d`, `motion-design`, `producao-de-video`, plugin `blender-agent-skills` (`blender-core` primeiro), `controle-de-qualidade`
**Ferramentas:** Blender 5.2+ (headless ou MCP) · HyperFrames + GSAP (composição, tipografia) · FFmpeg

## Quando usar

Produto ou objeto físico com materiais realistas, luz de estúdio, simulação (líquido, tecido, partículas físicas) ou câmera 3D real. **Não** usar para peças que o HyperFrames resolve sozinho.

## Passos

1. **Pré-requisito** — 3d-artist verifica `blender --version` ≥ 5.2. Sem Blender: o Creative Director informa o usuário e propõe alternativa (2.5D no HyperFrames ou Three.js) — nunca simular render.
2. **Storyboard** — motion-director define as cenas 3D (duração, câmera, lente, movimento) e as cenas 2D.
3. **Lookdev** — art-director especifica materiais, luz e paleta; 3d-artist faz frames de teste (EEVEE).
4. **Cena como código** — `producao/arquivos-fonte/3d/<cena>/cena.py` + `cena.blend`.
5. **Animação e câmera** — `blender-animation`; simulação se necessário.
6. **Render** — passes combinados (PNG RGBA ou MP4) em `producao/renderizacoes/3d/<cena>/`.
7. **QA do asset** — `blender-asset-qa`.
8. **Composição** — motion-director integra o render no HyperFrames (tipografia, CTA, transições, som).
9. **Render final + QA audiovisual + entrega.**

## Entregáveis

- MP4 final por plataforma · `.blend` + script `bpy` · renders intermediários (não versionados) · `LEIAME.md` da cena · projeto HyperFrames de composição · licenças.
