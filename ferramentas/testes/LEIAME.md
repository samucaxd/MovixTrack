# Testes técnicos das ferramentas

Projetos mínimos para verificar que a stack funciona **de verdade** (não basta a skill estar instalada).

| Teste | Comando | Resultado em 2026-12-08 |
|---|---|---|
| HyperFrames + GSAP local | `cd hyperframes-demo && npm install && npx hyperframes@0.10.23 check && npx hyperframes@0.10.23 render -o /tmp/hf-demo.mp4 -q delivery` | ✅ check passou (0 erros; 2 avisos cosméticos), MP4 1080×1920, 30 fps, H.264, 5 s, render em 9,4 s; `validar-midia.mjs --formato instagram-reels` APROVADO |
| Blender (cena 3D) | `blender --background --python blender-demo/cena.py -- /tmp/blender-demo 12` (ou `python cena.py …` com `bpy`) | ✅ com `bpy` 5.3.0 (PyPI, venv isolado): 12 frames Cycles CPU 540×960 em 47 s, `.blend` salvo, MP4 validado. ⚠ Blender completo não instalado no ambiente de nuvem; scripts do plugin (`blender-core/scripts/run_in_blender.py`) exigem o executável `blender` e não foram exercitados. Primeiro render revelou que `world.color` não afeta o fundo no 5.x (mundo baseado em nós); script corrigido para usar o nó Background e re-renderizado (2 frames) com sucesso |

Saídas renderizadas não são versionadas. `node_modules/` e `.hyperframes/` são ignorados pelo git.
