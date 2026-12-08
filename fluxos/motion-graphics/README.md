# Fluxo: motion graphics

**Agentes:** creative-director · copywriter (roteiro) · art-director (linguagem visual e de movimento) · motion-director · creative-qa (+ 3d-artist se houver cena 3D)
**Skills:** `motion-design` (pipeline de 14 passos), `producao-de-video`, `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `short-form-video-script` / `reels-script` / `tiktok-script`, `impeccable` (animate)
**Ferramentas:** HyperFrames CLI 0.10.23 · GSAP 3.15.0 (local ao projeto) · FFmpeg · `validar-midia.mjs`

## Passos

| # | Passo | Responsável | Saída |
|---|---|---|---|
| 1 | Briefing audiovisual | creative-director | `production-plan.md` |
| 2 | Conceito de movimento | art-director + motion-director | `creative-concept.md` |
| 3 | Roteiro | copywriter | `criacao/roteiro-<peca>.md` |
| 4 | Storyboard | motion-director | `criacao/storyboard-<peca>.md` |
| 5–6 | Plano de cenas e técnicas | motion-director | storyboard |
| 7 | Assets (licenças!) | motion-director | `producao/recursos/` |
| 8 | Produção | motion-director | `producao/arquivos-fonte/motion/<peca>/` |
| 9–11 | Preview, validação, correções | motion-director | frames + `hyperframes check` |
| 12 | Render final | motion-director | `producao/renderizacoes/<peca>/` |
| 13 | QA audiovisual | creative-qa | `qualidade/qa-report.md` |
| 14 | Entrega | creative-director | `entrega/finais/<peca>/` |

## Setup

```bash
cd projetos/<id>/producao/arquivos-fonte/motion
npx -y hyperframes@0.10.23 init <peca> --non-interactive --skip-skills --resolution portrait
cd <peca> && npm install --save-exact gsap@3.15.0
# troque o <script> do CDN do GSAP por: <script src="node_modules/gsap/dist/gsap.min.js"></script>
npx hyperframes@0.10.23 check
npx hyperframes@0.10.23 render
```

## Padrão criativo

Publicidade cinematográfica: kinetic typography com intenção, transições motivadas, câmera virtual, profundidade (2.5D), partículas e sound design sincronizado. **Não** aceitar slides animados ou templates genéricos — o QA penaliza em "Qualidade visual".

## Entregáveis

- MP4 por plataforma (`instagram-reels`, `tiktok-video`, `linkedin-video-vertical`…) · capa PNG · projeto HyperFrames editável · storyboard · licenças · `.srt` se houver fala.
