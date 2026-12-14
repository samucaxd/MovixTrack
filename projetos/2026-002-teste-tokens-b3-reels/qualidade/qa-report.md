# Relatório de QA — Teste tokens B3 — Reels "Onde está o seu carro agora?"

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (medição de economia de tokens, briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: creative-qa · Skill: `controle-de-qualidade` · Nota mínima: 85/100 · Falhas críticas reprovam

## Ciclo 1 — 2026-12-14

### Escopo e método

- Documentos lidos: `briefing/briefing.md`, `estrategia/strategy.md`, `criacao/copy.md`, `criacao/roteiro-reels-onde-esta.md`, `criacao/art-direction.md`, `criacao/storyboard-reels-onde-esta.md`, `production-plan.md`, `producao/recursos/LICENCAS.md`, `marca/perfil-da-marca.md`, `marca/tom-de-voz.md`, `marca/brandbook/02-identidade-visual.md`.
- Inspeção visual: folha de contato a 2 fps (30 quadros), 18 quadros avulsos (0; 1,5; 2,7; 3,0; 3,5; 4,2; 5,0; 5,8; 6,6; 7,5; 8,5; 9,5; 10,3; 11,0; 11,8; 12,4; 13,5; 14,96 s), quadros 268–280 quadro a quadro (troca cartela 4 → 5), recorte do painel do celular (8,5 s) e a capa em resolução cheia.
- Medições: varredura de linhas com luminância > 150 nos quadros de 8,5 s e 14,0 s para posição vertical de texto/logo; `ebur128` para loudness; decodificação completa para integridade; `blackdetect` para quadros pretos.

### Entregáveis verificados

| Peça | Arquivo | Existe | Validação automática (comando → resultado) |
|---|---|---|---|
| Reels 15 s | `producao/renderizacoes/reels-onde-esta/reels-onde-esta-v01.mp4` | Sim | `node ferramentas/validar-midia.mjs <mp4> --formato instagram-reels` → **APROVADO** (1080×1920, h264, yuv420p, 30 fps, 15,0 s, AAC 48 kHz, 4,324 MB, -14,1 LUFS, pico -7 dBTP). Avisos: limites de tamanho e de duração não verificados no `formatos.json` (null) |
| Reels — integridade | idem | — | `ffmpeg -v error -i <mp4> -f null -` → sem erros; 450 quadros lidos; `blackdetect` → 0 trechos pretos; perfil High@4.0; AAC estéreo 192 kbps |
| Reels — composição | `producao/arquivos-fonte/motion/reels-onde-esta/` | Sim | `npx hyperframes@0.10.23 check` → **Check passed**: runtime 0/0, layout 0 problemas em 9 amostras, motion 0/0, contraste 12/12 AA, craft 0/0, áudio 0/0 (relatório `.hyperframes/artifacts/checks/7bbc2bed-…json`) |
| Capa | `producao/renderizacoes/reels-onde-esta/capa-reels-onde-esta-v01.png` | Sim | `node ferramentas/validar-midia.mjs <png> --formato instagram-stories` → **APROVADO** (1080×1920 PNG, 0,976 MB). Aviso: limite de tamanho não verificado |
| Legenda + alt text | `criacao/copy.md` (seções "Legenda" e "Texto alternativo") | Sim | Contagem: legenda 230 caracteres, 1ª linha 45; alt text 357 caracteres |
| Fontes editáveis | `producao/arquivos-fonte/motion/reels-onde-esta/` (`index.html`, `compositions/cena.html`, `capa.html`, `gerar-mapa.mjs`, `gerar-som.sh`) | Sim | Presentes e reexportáveis |

Specs: `ferramentas/formatos.json` → `verificado_em: 2026-12-08` (6 dias, ≤ 90 dias).

### Pontos levantados pela produção (verificação dirigida)

| Ponto | Verificação | Conclusão |
|---|---|---|
| Tempo de leitura de "Bateu a dúvida?" e "A resposta" | Storyboard: 0,75 s parado (1,35 s visível) cada. Mínimo da direção de arte (§7.4: 1,0 s + 0,2 s/palavra): 1,6 s e 1,4 s. Mínimo do storyboard (0,5 + 0,3/palavra): 1,4 s e 1,1 s. Conferido na folha de contato: "Bateu a dúvida?" nítida em 3,5–4,5 s; "A resposta" em 5,0–6,2 s | **Abaixo dos dois mínimos.** São frases curtas e previsíveis, e "A resposta" se completa com "na palma da mão." (1,9 s parado), por isso não comprometem a mensagem. Problema MÉDIO (#1) |
| Rótulo "Seu carro" no painel repetindo a tagline | Painel visível de 6,9 s até a saída do celular (~12 s). Em 9,2–11,65 s a linha "Seu carro." da tagline (88 px) e o rótulo "Seu carro" do painel (≈ 28 px, y 940–956) aparecem no mesmo quadro | Redundância literal no mesmo quadro; não confunde, mas dilui a primeira batida da tagline. Problema BAIXO (#3) |
| "Sempre." como garantia técnica | A palavra entra em 10,1 s como 3ª linha da tagline CONFIRMADA pelo usuário (`marca/perfil-da-marca.md`), acima do celular com o ponto. Não há texto de interface que fale em tempo real, precisão ou cobertura | Lida como fecho de "Seu controle", não como promessa de localização ininterrupta. Não é dado inventado nem termo a evitar ("100%", "garantido"). **Aceita.** A regra de uso da tagline continua PENDENTE: registrar na entrega para decisão humana (#6) |
| Zona segura | Medido: gancho y 441–759; cartelas y 470–565; tagline y 300–580; celular y 666–1234, x 401–679; logo y 470–559; CTA y 638–693. Zona do estúdio: y 288–1248, x 120–888, x ≤ 780 abaixo de y 840. Capa: texto y 452–788, ponto y ≈ 1010, logo y 1150–1212 (miolo 1:1 y 420–1500) | **Tudo dentro.** Nada essencial fora da zona nem cortado no recorte 1:1/4:5 da capa |
| Estética de rastreadora / medo | Quadros inspecionados: sem vermelho, pin, radar, anel pulsante, alarme ou sirene; único acento teal; tons azul-noite; texto calmo; legenda sem "rastreador/rastreamento" | **Conforme** à regra CONFIRMADA do usuário |
| Dados inventados | Texto visível no `cena.html`: só as 6 cartelas e o rótulo "Seu carro". Mapa e painel sem dígitos, endereços, placas, nomes, horários; barras-esqueleto sem conteúdo. Legenda sem número, link ou @ | **Nenhum dado inventado** |
| Marcação [DADOS DE DEMONSTRAÇÃO] | Presente em briefing, estratégia, pesquisa, copy, roteiro, conceito, direção de arte, storyboard, plano, LICENCAS (nas notas), `tokens.css`, `index.html`, `cena.html`, `capa.html`, estado. Ausente em `entrega/relatorio-de-entrega.md` e `producao/renderizacoes/LEIAME.md` (modelos ainda vazios) e em `CLAUDE.md`/`AGENTS.md` do scaffold HyperFrames (sem dados) | **Conforme.** As peças não contêm dado de demonstração (o projeto é teste, mas nenhum dado fictício aparece no vídeo/capa). Incluir a marcação no relatório de entrega quando ele for preenchido (#7) |
| Licenças | Inter/Inter Display (OFL 1.1) e JetBrains Mono (Apache 2.0, não usada) com texto integral em `recursos/fontes/`; cópias em `assets/fontes/` idênticas (`cmp` OK); logo idêntico ao oficial `marca/logotipos/movix-track/logo-preto.png` (`cmp` OK); som sintetizado localmente com comando reproduzível; mapa/UI próprios; GSAP Standard License; Lufga/Iconsax não usados | **Conforme**: todos os assets com origem e licença registradas |
| Alt text coerente com o vídeo final | Alt text diz "Um celular surge na palma de uma mão, com um mapa simplificado e um marcador de carro". No vídeo **não há mão** (decisão do CD: o celular de frente representa a palma) e o "marcador" é um ponto teal, não ícone de carro. Também omite o rótulo "Seu carro" do painel. O próprio `copy.md` pede revisão pós-render | **Incoerente.** Problema MÉDIO (#2) |

### Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---:|---:|---|
| Aderência ao briefing | 25 | 23 | Os 3 entregáveis existem e seguem o briefing: 15,0 s, 9:16, motion sem filmagem nem locução, gancho legível desde o quadro 0, CTA confirmado com logo, composição centralizada, sem descrição técnica. −2: a "palma da mão" é só verbal (celular sem mão, decisão registrada do CD), e o arco de virada fica apressado por causa das duas cartelas curtas (#1) |
| Identidade da marca | 20 | 18 | Paleta CONFIRMADA (`#2DD4BF` como único acento, azuis da marca), Inter como substituta documentada da Lufga, logo oficial sem alteração sobre fundo escuro, tom calmo e anti-rastreadora, tagline com grafia exata. −1: rótulo "Seu carro" repete a tagline no mesmo quadro (#3); −1: respiro logo→CTA de 78 px, abaixo dos ≈ 90 px provisórios da direção de arte (#5) |
| Qualidade visual | 20 | 16 | Hierarquia limpa, uma mensagem por cartela, contraste AA 12/12, câmera 2.5D suave, mapa sem ruído atrás do texto. −2: leitura parada de 0,75 s em duas cartelas (#1); −1: quadro 277 (≈ 9,23 s) com "Seu carro." e "na palma da mão." sobrepostos em baixa opacidade (#4); −1: quadro final (12,3–15 s) concentra logo + CTA em y 470–693 e deixa ~1 200 px vazios abaixo, com o celular pequeno (277×568) nas cenas 4–5, o que dá pouco peso visual ao payoff |
| Qualidade da comunicação | 15 | 12 | Gancho claro, CTA único, ortografia e acentuação corretas em todas as cartelas, legenda e hashtags; nenhum termo a evitar, nenhum dado inventado. −2: alt text descreve elementos que não estão no vídeo (#2); −1: "Bateu a dúvida?" passa rápido para o papel de retenção que tem (#1) |
| Qualidade técnica | 15 | 15 | validar-midia APROVADO nos 2 arquivos; H.264 High/yuv420p/30 fps/AAC 48 kHz; 450 quadros sem erro de decodificação; sem quadros pretos; -14,1 LUFS e pico -7 dBTP; `hyperframes check` sem problemas; fontes editáveis e licenças versionadas |
| Adequação à plataforma | 5 | 5 | Zona segura respeitada, capa legível nos recortes 1:1/4:5, legenda de 230 caracteres com primeira linha de 45, 4 hashtags, specs verificadas há 6 dias. A duração e o tamanho estão sem limite no `formatos.json`, mas 15 s e 4,3 MB não oferecem risco |
| **Total** | **100** | **89** | |

### Falhas críticas

- [x] Nenhuma. Conferidas as 10: fatos (nenhum dado inventado), ortografia de headline/CTA/marca (corretas), dimensões/integridade (OK), zona segura (OK), licenças (todas registradas), cópia de concorrente (não há), credenciais (nenhuma encontrada), entregáveis (3/3), marcação de demonstração (presente nos arquivos com conteúdo do projeto), publicação (nenhuma).

### Problemas encontrados

| # | Peça | Evidência (arquivo · slide/frame/tempo · valor) | Severidade | Agente responsável | Correção pedida |
|---|---|---|---|---|---|
| 1 | Reels v01 | `reels-onde-esta-v01.mp4` · "Bateu a dúvida?" parado 3,8–4,55 s e "A resposta" parado 5,45–6,2 s = 0,75 s cada (storyboard, tabela "Leitura"; conferido nos quadros de 3,5–4,5 s e 5,0–6,2 s) · mínimo `art-direction.md` §7.4 = 1,6 s / 1,4 s | MÉDIA | motion-director | Numa v02, estender o tempo parado de cada cartela para ≥ 1,2 s (ajuste de ±0,3 s permitido pela direção de arte), tirando o tempo do intervalo da queda do ponto ou da troca 3→4, sem passar de 15,0 s. Outra opção: usar a cartela única "A resposta: na palma da mão." já prevista no roteiro |
| 2 | Alt text | `criacao/copy.md` · seção "Texto alternativo" · "Um celular surge na palma de uma mão… marcador de carro" × vídeo: sem mão; ponto teal; painel "Seu carro" | MÉDIA | copywriter | Reescrever o alt text de acordo com o vídeo final, por exemplo: mapa abstrato em azul-noite; o ponto da interrogação cai e pousa no mapa; a câmera recua e mostra que o mapa está na tela de um celular, com o rótulo "Seu carro"; textos na ordem exibida; logo e CTA no fim. Sem mão, sem "marcador de carro" |
| 3 | Reels v01 | `cena.html` linha 100 (rótulo "Seu carro") · visível junto com a tagline "Seu carro." em 9,2–11,65 s (quadros de 9,5–11,0 s) | BAIXA | motion-director | Opcional: na cena 5, esmaecer ou recolher o painel quando a tagline entrar, ou trocar o rótulo por um ícone neutro sem texto. Manter sem dados |
| 4 | Reels v01 | Quadro 277 (≈ 9,23 s): "Seu carro." (entrando) e "na palma da mão." (saindo) visíveis juntos, sobrepostos verticalmente, em baixa opacidade (quadros 268–280 inspecionados um a um) | BAIXA | motion-director | Garantir que a cartela 4 chegue a opacidade 0 antes do primeiro quadro da tagline (atraso de ≥ 1 quadro ou saída 1 quadro mais cedo) |
| 5 | Reels v01 | Quadro de 14,0 s · logo y 470–559, CTA y 638–693 → respiro de 78 px; `art-direction.md` §8 pede área de proteção provisória de ≈ 90 px (altura do ícone "X") | BAIXA | motion-director | Afastar o CTA ou o logo em ≥ 12 px (ex.: CTA em y ≥ 650), mantendo o bloco centrado na faixa superior. A área de proteção oficial continua PENDENTE na marca |
| 6 | Tagline na peça | `marca/perfil-da-marca.md` · regra de uso das taglines = PENDENTE; "Seu carro. Seu controle. Sempre." usada na cena 5 e na legenda | BAIXA (decisão, não defeito) | marketing-strategist (encaminhar ao usuário via Creative Director) | Registrar no relatório de entrega que o uso da tagline é RECOMENDAÇÃO (não aprovada) e que existe a versão sem tagline no roteiro. O QA não vê leitura de garantia técnica em "Sempre." |
| 7 | Relatório de entrega | `entrega/relatorio-de-entrega.md` (modelo ainda não preenchido) sem `[DADOS DE DEMONSTRAÇÃO]` | BAIXA | creative-director (etapa 7) | Incluir a marcação no topo ao preencher a entrega |

Observação do QA: rodar `npx hyperframes@0.10.23 check` gravou um novo relatório em `producao/arquivos-fonte/motion/reels-onde-esta/.hyperframes/artifacts/checks/7bbc2bed-e8e3-4e97-b758-f7f49a9deb12.json`. É um efeito colateral da ferramenta; nenhuma peça foi alterada.

### Decisão

**APROVADO**: nota **89/100**, nenhuma falha crítica.

Os problemas #1–#5 não bloqueiam a entrega. Recomendação ao Creative Director: aplicar #2 (alt text, só texto) antes de apresentar ao usuário. #1, #3, #4 e #5 entram numa v02 do vídeo se o usuário pedir ajuste; nesse caso, a v02 passa por um ciclo de QA de verificação (as correções e as regressões de tempo, zona segura e duração de 15,0 s).
