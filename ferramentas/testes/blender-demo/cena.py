"""Cena de demonstração do estúdio: objeto de "produto" girando sob luz de estúdio.

Teste técnico (não é peça de marca). Reprodutível a partir deste script.

Uso:
  blender --background --python ferramentas/testes/blender-demo/cena.py -- <pasta-saida> [frames]
  # ou, sem Blender instalado, com o módulo bpy do PyPI:
  python cena.py <pasta-saida> [frames]

Saída: <pasta-saida>/cena.blend e <pasta-saida>/frames/frame-####.png
"""

import math
import os
import sys

import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
saida = os.path.abspath(argv[0] if argv else "render-blender-demo")
n_frames = int(argv[1]) if len(argv) > 1 else 24
os.makedirs(os.path.join(saida, "frames"), exist_ok=True)

# --- Cena limpa (Data API, sem operadores dependentes de contexto) ---
bpy.ops.wm.read_factory_settings(use_empty=True)
cena = bpy.context.scene
cena.name = "demo-produto"
cena.unit_settings.system = "METRIC"

# --- Produto: cubo arredondado (modificador bevel) ---
import bmesh  # noqa: E402

malha = bpy.data.meshes.new("produto-malha")
bm = bmesh.new()
bmesh.ops.create_cube(bm, size=1.0)
bm.to_mesh(malha)
bm.free()
produto = bpy.data.objects.new("produto", malha)
cena.collection.objects.link(produto)
bevel = produto.modifiers.new("arredondamento", "BEVEL")
bevel.width = 0.12
bevel.segments = 6
for p in malha.polygons:
    p.use_smooth = True

# Material PBR (materiais novos já vêm com nós no 5.x)
mat = bpy.data.materials.new("produto-pbr")
bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
bsdf.inputs["Base Color"].default_value = (0.29, 0.88, 0.63, 1.0)
bsdf.inputs["Metallic"].default_value = 0.6
bsdf.inputs["Roughness"].default_value = 0.28
malha.materials.append(mat)

# Piso
piso_malha = bpy.data.meshes.new("piso-malha")
bm = bmesh.new()
bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=6.0)
bm.to_mesh(piso_malha)
bm.free()
piso = bpy.data.objects.new("piso", piso_malha)
piso.location.z = -0.62
cena.collection.objects.link(piso)
mat_piso = bpy.data.materials.new("piso-fosco")
b2 = next(n for n in mat_piso.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
b2.inputs["Base Color"].default_value = (0.04, 0.05, 0.07, 1.0)
b2.inputs["Roughness"].default_value = 0.6
piso_malha.materials.append(mat_piso)

# --- Luz de estúdio (key + rim) ---
def luz(nome, energia, loc, tamanho):
    dados = bpy.data.lights.new(nome, "AREA")
    dados.energy = energia
    dados.size = tamanho
    obj = bpy.data.objects.new(nome, dados)
    obj.location = loc
    cena.collection.objects.link(obj)
    alvo = obj.constraints.new("TRACK_TO")
    alvo.target = produto
    return obj

luz("key", 600, (2.5, -2.5, 3.0), 2.0)
luz("rim", 400, (-2.5, 2.0, 2.0), 1.5)

mundo = bpy.data.worlds.new("mundo")
cena.world = mundo
# No 5.x o mundo é baseado em nós; world.color não afeta o render do Cycles.
if mundo.node_tree is None and hasattr(mundo, "use_nodes"):
    mundo.use_nodes = True
fundo = next((n for n in mundo.node_tree.nodes if n.type == "BACKGROUND"), None)
if fundo is None:
    fundo = mundo.node_tree.nodes.new("ShaderNodeBackground")
    saida_mundo = next(n for n in mundo.node_tree.nodes if n.type == "OUTPUT_WORLD")
    mundo.node_tree.links.new(fundo.outputs["Background"], saida_mundo.inputs["Surface"])
fundo.inputs["Color"].default_value = (0.01, 0.01, 0.015, 1.0)
fundo.inputs["Strength"].default_value = 1.0

# --- Câmera vertical 9:16 ---
cam_dados = bpy.data.cameras.new("camera")
cam_dados.lens = 70
cam = bpy.data.objects.new("camera", cam_dados)
cam.location = (0.0, -6.5, 1.6)
cena.collection.objects.link(cam)
mira = cam.constraints.new("TRACK_TO")
mira.target = produto
cena.camera = cam

# --- Animação: giro de 90° (loop limpo para cubo simétrico) ---
cena.frame_start = 1
cena.frame_end = n_frames
cena.render.fps = 24
produto.rotation_euler = (0, 0, 0)
produto.keyframe_insert("rotation_euler", index=2, frame=1)
produto.rotation_euler[2] = math.radians(90)
produto.keyframe_insert("rotation_euler", index=2, frame=n_frames + 1)

# --- Render ---
r = cena.render
r.engine = "CYCLES"
cena.cycles.device = "CPU"
cena.cycles.samples = 24
cena.cycles.use_denoising = True
r.resolution_x = 1080
r.resolution_y = 1920
r.resolution_percentage = 50  # iteração; final em 100%
r.image_settings.file_format = "PNG"
r.filepath = os.path.join(saida, "frames", "frame-")

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(saida, "cena.blend"))
bpy.ops.render.render(animation=True)
print(f"OK: {n_frames} frames em {saida}/frames · Blender {bpy.app.version_string}")
