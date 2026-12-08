# Plano de produção — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Responsável: Creative Director · Data: 2026-12-08
> Base: `criacao/copy.md`, `criacao/roteiro-motion.md`, `criacao/creative-concept.md` (conceito "O circuito: começa em você, termina em você"), `criacao/art-direction.md`, `criacao/tokens.css`.

## Entregáveis

| # | Peça | Formato (ID) | Dimensões | Arquivo final | Agente | Ferramenta |
|---|---|---|---|---|---|---|
| 1 | Carrossel "Como funciona o estúdio criativo da Movix" (8 lâminas) | `linkedin-documento-retrato` (+ `linkedin-imagem-retrato` por lâmina) | 1080×1350 | `entrega/finais/carrossel-linkedin/carrossel-linkedin-v01.pdf` + `slide-01…08.png` | graphic-designer | HTML/CSS → PNG/PDF (`ferramentas/exportar-design.mjs`) |
| 2 | Motion "Do pedido à aprovação" (~46 s, sem áudio) | `video-horizontal-1080p` | 1920×1080, 30 fps | `entrega/finais/motion-horizontal/motion-horizontal-v01.mp4` + quadro de capa PNG 1920×1080 | motion-director | HyperFrames 0.10.23 + GSAP 3.15.0 (local) |
| + | Legendas dos posts (carrossel e motion) | — | — | `entrega/legendas/*.txt` | Creative Director (texto do `copy.md`, sem reescrita) | — |

Sem `.srt`: o vídeo não tem fala (decisão registrada no `estado.md`).

## Skills selecionadas

| Etapa | Skill(s) | Motivo |
|---|---|---|
| Carrossel | `design-grafico`, `impeccable` (crítica/polish) | Padrão HTML/CSS → PNG/PDF do estúdio |
| Motion | `motion-design`, `hyperframes`, `hyperframes-cli`, `producao-de-video` | Motion 2D vetorial com anel, glifos e kinetic type; export e validação |
| QA | `controle-de-qualidade` | Rubrica 100 pts |

## Ferramentas necessárias

| Ferramenta | Versão | Status no ambiente |
|---|---|---|
| Node.js | 22.x | ✅ |
| Playwright + Chromium | pré-instalado | ✅ |
| HyperFrames CLI | 0.10.23 (`npx`) | ✅ testado |
| GSAP | 3.15.0, `npm install --save-exact` dentro do projeto de motion | ✅ (CDN bloqueada; só local) |
| FFmpeg / ffprobe | 6.1.1 | ✅ |

## Assets

| Asset | Origem | Licença | Local |
|---|---|---|---|
| Logo e ícone Movix Track (`logo-preto.png` = para fundo escuro) | Usuário (2026-12-08) | Propriedade da marca | `marca/logotipos/movix-track/` |
| Inter Display (substituta da Lufga), Inter, JetBrains Mono | Pacotes Debian `fonts-inter` 4.0 / `fonts-jetbrains-mono` | OFL-1.1 / Apache-2.0 (textos em `producao/recursos/fontes/`) | `producao/recursos/fontes/` |
| Glifos (pessoa, diretor, 8 especialistas, aprovado, volta, publicar, pedido) | Produção própria, desenhos da `art-direction.md` §5 | Própria do estúdio | `producao/recursos/glifos/` (criados pelo graphic-designer; reutilizados pelo motion) |
| Iconsax | — | Licença não verificada | **Não usar** (PENDENTE) |

## Etapas de execução e dependências

| # | Etapa | Agente | Depende de | Paralelizável |
|---|---|---|---|---|
| 1 | Glifos SVG em `producao/recursos/glifos/` | graphic-designer | art-direction §5 | Primeiro passo do designer |
| 2 | Carrossel: HTML/CSS, export, validação, revisão visual | graphic-designer | 1 | Sim, com 3–4 |
| 3 | Storyboard `criacao/storyboard-motion-horizontal.md` | motion-director | roteiro + direção de arte | Sim, com 1–2 |
| 4 | Motion: composição HyperFrames, check, snapshots, render, validação | motion-director | 1 (glifos; até existirem, usar os mesmos SVG da art-direction §5) | Sim, com 2 |
| 5 | QA | creative-qa | 2 e 4 | — |
| 6 | Entrega | Creative Director | 5 | — |

## Briefing audiovisual

- **Duração:** ~46 s (roteiro aprovado pelo Creative Director); tolerância ±1 s por ajuste de leitura, registrada no storyboard.
- **Proporção / resolução / fps:** 16:9 · 1920×1080 · 30 fps · H.264 + yuv420p · MP4 com faststart.
- **Som:** desligado — sem trilha licenciada; todo o entendimento vem do texto na tela (o validador vai avisar "sem áudio", intencional).
- **Plataformas e zonas seguras:** LinkedIn nativo, YouTube, site, apresentações. Área de título x 160–1760, y 108–972 (art-direction §4).
- **Técnicas previstas:** anel vetorial com traço desenhado, cartão que percorre o anel (path), câmera que aproxima nós, kinetic type por linha, glifos SVG. Sem 3D.
- **Texto:** literal do `roteiro-motion.md`. Rótulos essenciais ≥ 48 px. Assinatura final com `logo-preto.png` (≥ 360 px de largura, respiro 0,5× a altura).

## Decisões do Creative Director para a produção

1. Nomes das etapas = os da **copy** (Entender · Planejar · Criar · Revisar); rótulo do especialista de vídeo = **"Diretor de vídeo"** (não "Motion"). A redação final é do copywriter.
2. Exemplo de pedido com texto, acompanhado da marcação **`EXEMPLO ILUSTRATIVO`**, como está na copy.
3. Fontes declaradas **sem `local()`** (nomes "MX …" do `tokens.css`), carregadas só dos arquivos do projeto; conferir no navegador.
4. Nenhum dado inventado; nada de números além dos fatos da research.md (ex.: "nota mínima 85 em 100").
5. Texto de interface criado na produção (rótulos, linhas de exemplo) não pode conter claims; listar no retorno para o QA.

## Riscos de produção

- Texto pequeno no celular (carrossel) → mínimos de 30 px já definidos; revisar os PNGs a 50%.
- Leitura em 46 s sem som → respeitar ~2 palavras/s e no máximo 8 por cartela.
- Logo com "Track" sobre o estúdio (decisão revisável) → só na capa, na lâmina final e na assinatura do motion.
- Fontes do sistema substituindo as do projeto → nomes próprios e checagem no navegador.
- PDF rasterizado pelo exportador (texto não selecionável) → aceito; registrar no QA.
