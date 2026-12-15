---
name: motion-design
description: Pipeline de motion publicitário do estúdio (14 passos) — briefing audiovisual, conceito, roteiro, storyboard, plano de cenas e técnicas (kinetic type, câmera, transições, morphing, partículas, 2D/3D), produção em HyperFrames + GSAP, preview, validação, correções e render final. Use para qualquer motion graphics, Reels/TikTok animado ou publicidade cinematográfica.
when_to_use: >-
  Exemplos de pedidos: crie um motion, anime o lançamento, vídeo vertical animado, kinetic typography, storyboard do vídeo, publicidade cinematográfica.
---

# Motion design

Padrão: **publicidade cinematográfica de estúdio**. Não queremos slides animados, templates genéricos ou "texto entrando e saindo".

## Quando usar / quando não usar

- **Usar:** motion graphics, kinetic typography, vídeos animados para Reels/TikTok/Feed, animações de produto 2.5D, composição de renders 3D.
- **Não usar:** peças estáticas (`design-grafico`); cenas que exigem modelagem/simulação física (`producao-3d` primeiro); edição de vídeo gravado sem motion (`producao-de-video`).

## Escolha de ferramenta

| Necessidade | Ferramenta |
|---|---|
| Tipografia cinética, UI, gráficos, máscaras, transições, câmera 2.5D, partículas leves (canvas) | **HyperFrames + GSAP** |
| Blocos prontos (transições, títulos, glitch, grain, câmeras) | `hyperframes-registry` — usar antes de construir do zero |
| Produto 3D real, materiais, luz física, simulação | **Blender** (`producao-3d`) → render → composição no HyperFrames |
| 3D leve e estilizado no navegador | Three.js dentro do HyperFrames (ver `hyperframes/references/runtimes.md`) |
| Conversão, compressão, loudness, montagem final | **FFmpeg** |

Não force Blender em peças simples; não force HyperFrames em simulações 3D complexas. Registre a decisão no `production-plan.md`.

## Pipeline (14 passos)

| # | Passo | Saída |
|---|---|---|
| 1 | Briefing audiovisual (duração, formato, plataforma, som ligado/desligado, CTA) | seção no `production-plan.md` |
| 2 | Conceito de movimento (ideia + 3 palavras de ritmo + referência de linguagem) | `creative-concept.md` (seção motion) |
| 3 | Roteiro (copywriter) | `criacao/roteiro-<peca>.md` |
| 4 | Storyboard (modelo `modelos/storyboard/storyboard.md`) | `criacao/storyboard-<peca>.md` |
| 5 | Plano de cenas (tempo exato, camadas, dependências) | storyboard, coluna "técnica" |
| 6 | Técnicas por cena (kinetic type, morph, partículas, câmera, máscara) | storyboard |
| 7 | Assets (fontes, ícones, áudio, renders 3D — com licença; fontes copiadas para `assets/fontes/` com o texto da licença e declaradas **sem `local()`**) | `producao/recursos/` + `LICENCAS.md` |
| 8 | Produção (composição HyperFrames) | `producao/arquivos-fonte/motion/<peca>/` |
| 9 | Preview (frames-chave e `hyperframes preview`) | frames de inspeção (não versionados) |
| 10 | Validação (`hyperframes check`, `node ferramentas/verificar-motion.mjs <pasta>` para tempo de leitura, leitura dos frames) | notas no `estado.md` |
| 11 | Correções | nova versão |
| 12 | Render final (`hyperframes render`) | `producao/renderizacoes/<peca>/<peca>-vNN.mp4` |
| 13 | QA audiovisual (`creative-qa` + `validar-midia.mjs`) | `qualidade/qa-report.md` |
| 14 | Entrega | `entrega/finais/<peca>/` |

## Setup de um projeto HyperFrames

```bash
cd projetos/<id>/producao/arquivos-fonte/motion
npx -y hyperframes@0.10.23 init <peca> --non-interactive --skip-skills --resolution portrait
cd <peca>
npm install --save-exact gsap@3.15.0
```

- **Sempre `--skip-skills`** (sem ele o CLI instala skills globalmente).
- Troque a tag de CDN do GSAP por `<script src="node_modules/gsap/dist/gsap.min.js"></script>` (render determinístico e offline).
- Importe `criacao/tokens.css` copiando os tokens para o `<style>` ou para `assets/tokens.css` do projeto.
- O `CLAUDE.md`/`AGENTS.md` gerados pelo `init` dentro da pasta da peça são do HyperFrames; mantenha-os (ajudam o agente) — eles não substituem as regras do estúdio.

## Regras de craft

- **Leia a skill `hyperframes` antes de compor** (contrato de render: timeline GSAP pausada registrada em `window.__timelines`, animação função do tempo, sem `transform` CSS em elementos que o GSAP transforma).
- Hook nos primeiros 1–3 s. Cada cena com uma ideia.
- Easing consistente com o brandbook (ex.: `power3.out` para entradas, `power2.inOut` para movimentos de câmera); evitar `linear` exceto em loops.
- Texto: ≈ 3 palavras/s de leitura; mínimo ~1,2 s em tela por cartela curta.
- Zonas seguras da plataforma (UI do Reels/TikTok) — ver `documentacao/formatos-redes-sociais.md`. A zona segura é **limite**, não caixa: componha no **eixo do centro do canvas** (x 540 no 9:16), com margens simétricas.
- **Continuidade de objetos:** quem conta a história (a pessoa, o pedido/peça, o diretor) é um objeto persistente, com um tamanho por papel; nada de "palco que se esvazia e remonta" a cada tela, troca de proporção no meio de um cross-fade ou o mesmo componente em tamanhos diferentes sem motivo.
- **Uma novidade por vez:** primeiro o objeto chega, depois a cartela; encadeie em degraus de 0,25–0,35 s. Sem blur em objetos que se deslocam (blur ≤ 4 px só em entrada de texto).
- **Leitura medida com a frase completa na tela:** 0,5 s + 0,3 s/palavra, + 1,5 s por objeto novo a decodificar. Entrada por linha, não palavra a palavra, em vídeos de feed.
- **Sem sobretítulo numerado** ("① Etapa") acima da cartela; progresso por indicador próprio ou pelo próprio diagrama.
- Antes do QA, rode uma revisão Impeccable: `impeccable-motion-reviewer` (continuidade/timing) e crítica de design (skill `impeccable`, `critique`).
- Som: sincronize cortes e acentos com a batida (marque os tempos no storyboard). Música e SFX somente com licença; a `media-use` traz alguns SFX — verifique a licença do arquivo antes de usar.
- 30 fps por padrão; 60 fps só se o briefing pedir.

## Comandos úteis (ver `hyperframes-cli`)

```bash
npx hyperframes@0.10.23 check            # lint + validação da composição
npx hyperframes@0.10.23 preview          # preview no navegador
npx hyperframes@0.10.23 render           # render MP4
npx hyperframes@0.10.23 docs gsap        # referência GSAP
```

## Critérios de qualidade

- Contrato do HyperFrames sem erros no `check`.
- Ritmo, legibilidade e zonas seguras corretos nos frames inspecionados.
- Movimento com intenção; nada de animação gratuita.
- MP4 válido no `validar-midia.mjs`; áudio sem clipping.
- Projeto-fonte reabre e renderiza igual.

## Skills externas relacionadas

`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `style-sampling`, `short-form-video-script`, `impeccable` (`animate`), `blender-*` (via 3d-artist).
