---
name: producao-3d
description: Pipeline 3D do estúdio com Blender 5.2+ e o plugin Blender Agent Skills — verificação de ambiente, cena como script bpy reprodutível, modelagem, materiais PBR, luz, simulação, animação de produto, câmera cinematográfica, render (EEVEE/Cycles), QA de asset e entrega de passes para composição com motion. Use para publicidade 3D e animações de produto.
when_to_use: >-
  Exemplos de pedidos: animação 3D do produto, render 3D, cena 3D para o motion, simulação, modelar o objeto, publicidade 3D.
---

# Produção 3D

## Quando usar / quando não usar

- **Usar:** produto/objeto 3D realista, materiais e luz física, simulações (fluidos, tecido, rígidos), câmeras cinematográficas em espaço 3D.
- **Não usar:** tipografia, UI, gráficos ou 2.5D que o HyperFrames resolve (`motion-design`); 3D estilizado leve que Three.js no HyperFrames resolve.

## 1. Verificação do ambiente (obrigatória)

```bash
blender --version          # precisa ser 5.2 LTS ou superior
# ou: export BLENDER_EXE=/caminho/para/blender
python3 <skills_dir>/blender-core/scripts/run_in_blender.py --expr "import bpy; print(bpy.app.version_string)"
```

- `<skills_dir>` é a pasta de skills do plugin `blender-agent-skills` (o Claude Code informa o diretório base da skill ao carregá-la).
- **Sem Blender 5.2+: pare** e reporte ao Creative Director. Não simule renders nem entregue imagens que não saíram do Blender.
- Alternativa para testes/CI sem GUI: módulo `bpy` do PyPI em venv isolado (`python3.13 -m venv .venv && .venv/bin/pip install bpy==5.3.0`), rodando os mesmos scripts. Não substitui o Blender completo para produção com MCP/GUI.

## 2. Pipeline

| # | Etapa | Skill do plugin |
|---|---|---|
| 1 | Setup de cena (unidades métricas, nomes, coleções) | `blender-core`, `blender-scene-setup` |
| 2 | Modelagem / blockout | `blender-hardsurface-modeling`, `blender-geometry-nodes`, `blender-sculpting` |
| 3 | UV | `blender-retopology-uv` |
| 4 | Materiais e texturas | `blender-pbr-materials`, `blender-texturing`, `blender-texture-baking` |
| 5 | Luz e lookdev | `blender-lighting-lookdev`, `blender-time-of-day` |
| 6 | Simulação (se houver) | `blender-simulation`, `blender-weather-fx` |
| 7 | Animação de objeto e câmera | `blender-animation` |
| 8 | Render | `blender-rendering`, `blender-stylized-npr` |
| 9 | QA do asset | `blender-asset-qa` |
| 10 | Export (web/tempo real) | `blender-export-pipelines` |

Receitas completas: `blender-workflow-recipes`.

## 3. Regras do estúdio

- **Cena como código**: `producao/arquivos-fonte/3d/<cena>/cena.py` gera a cena do zero; salve também `cena.blend`. Isso garante revisão e reprodutibilidade.
- Data API (`bpy.data`) em vez de operadores sempre que possível (modo background não tem viewport).
- Iteração: EEVEE, 50% da resolução, poucos samples. Final: Cycles (ou EEVEE se o look permitir) na resolução e fps do plano.
- Para composição no motion: sequência PNG com alfa (`RGBA`) ou MP4 sem alfa com fundo planejado; combine com o `motion-director` no `production-plan.md`.
- Câmera: lente e movimento definidos no storyboard; motion blur coerente com 30 fps (shutter 0,5).
- Licenças de modelos, texturas e HDRIs em `producao/recursos/LICENCAS.md`.
- `LEIAME.md` da cena: versão do Blender, engine, samples, tempo de render, como reproduzir.

## 4. Critérios de qualidade

- `blender-asset-qa` sem problemas críticos (normais, z-fighting, partes soltas, texturas faltando).
- Escala real; materiais plausíveis; luz que revela a forma.
- Sem ruído/fireflies visíveis no final; dimensões e fps corretos.
- Cena reproduzível a partir do script.

## Skills externas relacionadas

Plugin `blender-agent-skills` (28 skills; ver `documentacao/catalogo-de-skills.md`), `motion-design` para composição, `controle-de-qualidade`.
