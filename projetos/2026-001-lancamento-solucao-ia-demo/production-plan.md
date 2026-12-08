# Plano de produção — Lançamento de solução de IA [DADOS DE DEMONSTRAÇÃO]

> Projeto: `2026-001-lancamento-solucao-ia-demo` · Responsável: Creative Director · Data: 2026-12-08
> **[DADOS DE DEMONSTRAÇÃO]**

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Post de lançamento | `instagram-feed-retrato` | 1080×1350 | `entrega/finais/post-instagram/post-instagram.png` | graphic-designer | HTML/CSS → PNG (`exportar-design.mjs`) |
| 2 | Carrossel 6 slides | `linkedin-documento-retrato` | 1080×1350 × 6 | `entrega/finais/carrossel-linkedin/carrossel-linkedin.pdf` (+ PNGs) | graphic-designer | HTML/CSS → PNG + PDF |
| 3 | Motion ~15 s sem áudio (v01: 15,7 s; v02 ajusta o CTA — ver storyboard) | `instagram-reels` (também `tiktok-video`, `linkedin-video-vertical`) | 1080×1920, 30 fps | `entrega/finais/motion-vertical/motion-vertical-v02.mp4` (final; v01 preservada) + capa `motion-vertical-capa-v01.png` (`tiktok-capa`) | motion-director | HyperFrames 0.10.23 + GSAP 3.15.0 |
| + | Legendas | — | — | `entrega/legendas/*.txt` + `motion-vertical-v02.srt` | copywriter (texto já em `copy.md`) | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| Produção estática | `design-grafico`, `impeccable` (craft-floor) | Peças HTML/CSS com sistema de tokens |
| Produção motion | `motion-design`, `producao-de-video`, `hyperframes`, `hyperframes-cli` | Kinetic type e UI 2D; render determinístico |
| QA | `controle-de-qualidade` | Rubrica e validação técnica |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Playwright + Chromium | /opt/pw-browsers | OK (testado) |
| HyperFrames CLI | 0.10.23 | OK (testado: check + render) |
| GSAP | 3.15.0 (local ao projeto) | OK |
| FFmpeg / ffprobe | 6.1.1 | OK |
| Blender | — | **Não usado** (decisão do art-director: sem objeto físico; 3D puxaria para estética genérica) |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Fontes Inter, Inter Display, JetBrains Mono | Pacotes do sistema | OFL-1.1 / Apache-2.0 | `producao/recursos/fontes/` |
| Tokens visuais | art-director | — | `criacao/tokens.css` |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Post Instagram | graphic-designer | copy, art-direction, tokens | sim (com 3) |
| 2 | Carrossel LinkedIn | graphic-designer | copy, art-direction, tokens | sim (com 3) |
| 3 | Storyboard + motion | motion-director | roteiro-motion, art-direction, tokens | sim (com 1–2) |
| 4 | QA | creative-qa | 1–3 | não |

## Decisões do Creative Director para a produção

- "Pulso IA" sai do sobretítulo do post e vai para o rodapé (regra de craft do Impeccable); texto da copy inalterado.
- **Aviso visível de demonstração** em todas as peças: rodapé discreto "Peça de demonstração · dados fictícios" (≥ 26 px, contraste AA).
- Sem logo: "DemoTech" em texto.
- Fontes sempre carregadas de arquivos locais do projeto (sem CDN, sem fontes do sistema no render).

## Briefing audiovisual

- Duração: ~15 s (tolerância aprovada pelo QA; duração real registrada no storyboard) · 1080×1920 · 30 fps · H.264 + yuv420p
- Som: nenhum (sem trilha licenciada) — tudo legível sem som
- Zona segura: y 288–1248, x 120–888 (780 abaixo de y 840) — `hyperframes check` sem `outside_safe_zone`
- Técnicas: kinetic typography; "fila" de chamados como tiras de UI que se reordenam por urgência; tracejado = sugestão da IA; laranja sólido = decisão humana; transições motivadas, sem quique

## Riscos de produção

- Cenas 2 e 3 do roteiro sem folga de leitura → motion-director pode alongar 0,3–0,5 s se necessário (avisar).
- PDF do carrossel rasterizado (texto não selecionável) — aceitável para LinkedIn; registrar.
