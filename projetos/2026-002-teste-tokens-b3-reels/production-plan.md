# Plano de produção — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b3-reels` · Responsável: Creative Director · Data: 2026-12-14

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Reels 15 s | `instagram-reels` | 1080×1920, 30 fps, H.264/AAC yuv420p | `producao/renderizacoes/reels-onde-esta/reels-onde-esta-v01.mp4` | motion-director | HyperFrames 0.10.23 + GSAP 3.15.0 + FFmpeg |
| 2 | Capa do Reels | `instagram-stories` (PNG 9:16) | 1080×1920 | `producao/renderizacoes/reels-onde-esta/capa-reels-onde-esta-v01.png` | motion-director (mesma composição/linguagem do vídeo, evita redundância) | HyperFrames frame / Playwright |
| 3 | Legenda + alt text | — | texto | `criacao/copy.md` → `entrega/legendas/` | copywriter | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| 2 | estrategia-de-conteudo | Estratégia da peça |
| 3 | redacao-publicitaria, reels-script · direcao-de-arte | Roteiro/legenda · conceito e tokens |
| 5 | motion-design, hyperframes, hyperframes-cli, producao-de-video | Pipeline de motion e finalização |
| 6 | controle-de-qualidade | QA obrigatório |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| HyperFrames CLI | 0.10.23 (npx, local ao projeto) | a verificar pelo motion-director |
| GSAP | 3.15.0 (npm, dentro da pasta da peça) | a instalar localmente |
| FFmpeg | sistema | disponível (`/usr/bin/ffmpeg`) |
| Node | 22 | disponível |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Logo Movix Track (PNG branco) | Usuário (2026-12-08) | Marca própria | `marca/logotipos/movix-track/` |
| Inter, JetBrains Mono | Google Fonts / repositórios oficiais | SIL OFL 1.1 | registrar em `producao/recursos/LICENCAS.md` |
| Trilha / SFX | Nenhuma licenciada disponível → HIPÓTESE: áudio silencioso ou sintetizado localmente (FFmpeg), registrado em LICENCAS.md | — | — |
| Interface/mapa | Desenho vetorial próprio (HTML/CSS/SVG), genérico | Própria | arquivos-fonte |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Roteiro e copy | copywriter | strategy.md | sim (com 2) |
| 2 | Conceito, direção de arte, tokens | art-director | strategy.md | sim (com 1) |
| 3 | Storyboard, produção, preview, render, capa | motion-director | 1 e 2 | — |
| 4 | QA (≤ 2 ciclos) | creative-qa | 3 | — |
| 5 | Entrega | creative-director | 4 aprovado | — |

## Briefing audiovisual (se houver vídeo)

- Duração: 15 s (±0,2 s)
- Proporção / resolução / fps: 9:16 · 1080×1920 · 30 fps
- Som ligado/desligado: pensado para som desligado (sem locução); faixa de áudio AAC presente (silenciosa ou sound design sintetizado)
- Plataformas e zonas seguras: Instagram Reels — conteúdo essencial dentro de `zona_segura_vertical` (y 288–1248, x 120–888; x ≤ 780 abaixo de y 840 — `ferramentas/formatos.json`), composição centralizada
- Técnicas previstas: kinetic typography, câmera virtual 2.5D, transição motivada pergunta → celular na mão → resposta, interface estilizada, fechamento com logo e CTA

## Riscos de produção

- Parecer "empresa de rastreamento" (pins vermelhos, radar, alarme) → evitar por direção de arte.
- Tom de medo no gancho → resolver rápido em alívio/controle.
- Texto fora da zona segura ou pequeno demais para leitura sem som.
- Fontes não carregadas no render (usar arquivos locais, não CDN).
