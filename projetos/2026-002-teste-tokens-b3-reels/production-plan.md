# Plano de produção — teste-tokens-b3-reels

> **[DADOS DE DEMONSTRAÇÃO]**
> Projeto: `2026-002-teste-tokens-b3-reels` · Responsável: Creative Director · Data: 2026-12-15
> Entrada principal dos produtores: `criacao/brief-producao.md` + `criacao/tokens.css` + este plano. Demais documentos de criação só por seção.

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Reels "Onde está o seu carro agora?" 15 s | `instagram-reels` | 1080×1920, 30 fps, H.264 yuv420p, AAC | `producao/renderizacoes/reels-onde-esta/reels-onde-esta-v01.mp4` | motion-director | HyperFrames + GSAP → FFmpeg |
| 2 | Capa do Reels | `instagram-reels` (capa) | PNG 1080×1920, legível no recorte 3:4 central | `producao/renderizacoes/reels-onde-esta/capa-reels-onde-esta-v01.png` | motion-director (frame dedicado da mesma composição) | HyperFrames/Playwright |
| 3 | Legenda | — | texto | `criacao/copy.md` → `entrega/legendas/` | copywriter (pronta) | — |

Capa com o motion-director (não graphic-designer): é um frame da mesma composição, mesmo sistema — evita redundância (regra 9).

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| 5 | `motion-design`, `hyperframes`, `hyperframes-cli`, `producao-de-video` | Pipeline de motion + render/export |
| 6 | `controle-de-qualidade` | QA + `validar-midia.mjs` |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| HyperFrames CLI | 0.10.23 (via npx) | a verificar pelo motion-director |
| GSAP | 3.15.0 (local ao projeto) | instalar dentro da pasta da peça |
| FFmpeg | sistema | disponível |
| Chromium/Playwright | pré-instalado | disponível |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Inter Display / Inter / JetBrains Mono | reaproveitadas de `projetos/2026-001-demo-agents-movix/producao/recursos/fontes/` | SIL OFL (texto de licença copiado junto) | `producao/recursos/fontes/` |
| Logo Movix Track (PNG) | `marca/logotipos/movix-track/` | Fornecido pelo usuário (marca própria) | referenciado |
| Ilustração de celular/interface e glifo do carro | desenho próprio (SVG/CSS) | próprio do estúdio | arquivos-fonte |
| Áudio | nenhum de terceiros; faixa AAC de silêncio digital | n/a | — |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Storyboard curto + composição HyperFrames | motion-director | brief-producao.md | — |
| 2 | Preview de frames-chave, check, correções | motion-director | 1 | — |
| 3 | Render MP4 + capa PNG + `validar-midia.mjs` | motion-director | 2 | — |
| 4 | QA (≤ 2 ciclos) | creative-qa | 3 | — |

## Briefing audiovisual

- Duração: 15 s (tempos por cena em `criacao/brief-producao.md`)
- Proporção / resolução / fps: 9:16 · 1080×1920 · 30 fps
- Som: sem trilha e sem locução (faixa AAC silenciosa); leitura 100 % sem som
- Plataformas e zonas seguras: Instagram Reels; `zona_segura_vertical` de `ferramentas/formatos.json` (y 288–1248, x 120–888; abaixo de y 840 até x 780); composição centralizada
- Técnicas previstas: kinetic type, ponto do "?" que se solta e pousa no celular estilizado (transição motivada), 2.5D leve, fecho estático de 1,5 s

## Riscos de produção

- Zona segura vem do HyperFrames, não de medida oficial do Instagram → conferir no preview do app (HIPÓTESE).
- Lufga PENDENTE → substituta Inter Display (registrar).
- Peça sem som pode perder sinal de áudio no ranking (HIPÓTESE) — aceito no briefing.
