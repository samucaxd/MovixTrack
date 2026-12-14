# Plano de produção — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b3-reels` · Responsável: Creative Director · Data: 2026-12-14 · Fluxo: `fluxos/motion-graphics/`

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Reels "Onde está o seu carro agora?" | `instagram-reels` | 1080×1920, 15 s, 30 fps, H.264, sem áudio | `producao/renderizacoes/reels-palma-da-mao/reels-palma-da-mao-v01.mp4` | motion-director | HyperFrames 0.10.23 + GSAP 3.15.0 |
| 2 | Capa do Reels | `instagram-reels` (capa) | 1080×1920 PNG | `producao/renderizacoes/reels-palma-da-mao/capa-reels-v01.png` | motion-director | frame/composição HyperFrames (ou FFmpeg) |
| 3 | Legenda | — | texto | `entrega/legendas/legenda-reels.txt` (copiada de `criacao/copy.md`) | creative-director | — |

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| Produção | `motion-design`, `hyperframes`, `hyperframes-cli`, `producao-de-video` | Pipeline de motion e export |
| QA | `controle-de-qualidade` | Rubrica + validação de mídia |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| HyperFrames CLI | 0.10.23 (via `npx -y`, local ao projeto) | Não instalada globalmente; baixada pelo npx na produção |
| GSAP | 3.15.0 (npm, dentro da pasta do projeto) | A instalar no projeto de motion |
| FFmpeg | sistema | OK (`/usr/bin/ffmpeg`) |
| Validador | `ferramentas/validar-midia.mjs` | OK |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Logo Movix Track (PNG branco/preto, ícone X) | Usuário | Marca do cliente | `marca/logotipos/movix-track/` |
| Inter | Google Fonts / rsms | SIL OFL 1.1 (verificar e registrar em LICENCAS.md) | local ao projeto |
| Trilha | — | Nenhuma (HIPÓTESE: vídeo silencioso) | — |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Storyboard + produção HyperFrames + render + capa | motion-director | `criacao/brief-producao.md`, `criacao/tokens.css` | — |
| 2 | QA | creative-qa | 1 | — |

## Briefing audiovisual

- Duração: 15 s (6 cenas, ver brief de produção)
- Proporção / resolução / fps: 9:16 · 1080×1920 · 30 fps
- Som: desligado (sem trilha, sem locução) — peça funciona 100% sem som
- Plataformas e zonas seguras: Instagram Reels · conteúdo essencial em x 120–888 / y 288–1248
- Técnicas previstas: kinetic typography, 2.5D com UI abstrata, transições motivadas (definidas pelo art-director)

## Riscos de produção

- Download do HyperFrames/Chromium pelo npx bloqueado pela rede → fallback: render HTML+GSAP com Playwright (Chromium pré-instalado) + FFmpeg, registrado no estado.
- Fonte Lufga indisponível → Inter (HIPÓTESE).
