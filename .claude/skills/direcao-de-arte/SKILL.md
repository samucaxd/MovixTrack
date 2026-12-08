---
name: direcao-de-arte
description: Padrão de direção de arte do estúdio — territórios visuais, conceito, moodboard, paleta, tipografia, grid por formato, estilo de imagem, linguagem de motion e de 3D, tokens CSS da campanha e escolha da ferramenta de execução — produzindo creative-concept.md, art-direction.md e tokens.css. Integra a skill Impeccable para sistema visual e crítica.
when_to_use: >-
  Exemplos de pedidos: direção visual, conceito criativo, moodboard, paleta da campanha, qual tipografia, como essa peça deve parecer.
---

# Direção de arte

## Quando usar / quando não usar

- **Usar:** etapa 3 (conceito e direção); definição de identidade visual no Brand Discovery; crítica visual de peças antes do QA.
- **Não usar:** para produzir a peça final (use `design-grafico`, `motion-design`, `producao-3d`).

## Fluxo de trabalho

1. **Ler**: briefing, strategy, copy, `marca/brandbook/02-identidade-visual.md` e `04-motion-e-3d.md`.
2. **Territórios**: proponha 2 territórios distintos (nome, ideia em 1 frase, 3 adjetivos, referência de mundo — material, era, linguagem). Escolha um com justificativa ligada à estratégia.
3. **Conceito criativo** (`creative-concept.md`): ideia, narrativa visual, como headline e imagem trabalham juntas, por que é memorável e da marca.
4. **Sistema visual** (`art-direction.md`):
   - Paleta (HEX + OKLCH, proporção de uso, contraste AA verificado)
   - Tipografia (família, licença, escala para 1080 px, pesos, entrelinha; versão para vídeo)
   - Grid e zonas seguras por formato (ver `documentacao/formatos-redes-sociais.md`)
   - Imagem: fotografia / ilustração / 3D / UI — com o porquê
   - Elementos gráficos recorrentes
   - Motion: ritmo, curvas de easing nomeadas, duração típica de transições, regras de texto em movimento
   - 3D: materiais, luz, lentes, movimentos de câmera
   - Do / Don't
5. **Tokens**: gere `criacao/tokens.css` (`--cor-*`, `--fonte-*`, `--escala-*`, `--raio-*`, `--easing-*`).
6. **Ferramenta por peça**: HTML/CSS (estáticos), HyperFrames + GSAP (motion 2D/2.5D), Blender (3D físico). Justifique.
7. **Crítica**: antes da produção, revise a direção com `impeccable` (`critique`) e corrija o que for genérico.

## Uso do Impeccable

| Necessidade | Comando Impeccable |
|---|---|
| Base de cor e contraste | `colorize`, `foundations` |
| Tipografia | `typeset` |
| Composição | `layout` |
| Ajuste de intensidade | `bolder` / `quieter` |
| Crítica de peça renderizada | `critique` (modo *Persuade* para peças de campanha) |
| Movimento em peças web | `animate` |

O Impeccable **não** substitui HyperFrames, Blender ou as regras de plataforma.

## Licenças

Fontes: preferir famílias com licença aberta (SIL OFL) ou fornecidas pela empresa. Imagens/ícones: banco com licença comercial ou produção própria. Registrar tudo em `producao/recursos/LICENCAS.md` do projeto e versionar o **texto integral** da licença ao lado dos arquivos de fonte (OFL e Apache exigem). No `tokens.css`, aponte `@font-face` só para os arquivos do projeto, **sem `local()`**: se a família estiver instalada na máquina, `local()` faz o render usar a cópia do sistema.

## Critérios de qualidade

- Ponto de vista claro (não "limpo e moderno" genérico).
- Executável sem adivinhação: valores, exemplos, do/don't.
- Contraste AA; licenças registradas; coerência entre peças.
- Etiqueta `RECOMENDAÇÃO (não aprovada)` quando a identidade oficial ainda não existir.

## Skills externas relacionadas

`impeccable`, `image-prompt`, `hyperframes` (references de look/motion), `blender-lighting-lookdev` (referência de luz 3D).
