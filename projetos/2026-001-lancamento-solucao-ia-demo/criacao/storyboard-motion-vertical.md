# Storyboard: motion vertical "Fila em ordem" [DADOS DE DEMONSTRAÇÃO]

> **[DADOS DE DEMONSTRAÇÃO]**: DemoTech Soluções e Pulso IA são fictícios. Esta peça não pode ser publicada.
> Projeto: `2026-001-lancamento-solucao-ia-demo` · Peça 3 · Agente: motion-director · Data: 2026-12-08 · Versão: v01
> Duração total: **15,7 s** (roteiro: 15,0 s; +0,3 s na cena 2 e +0,4 s na cena 3, ver "Ajustes de tempo") · Formato: `instagram-reels` (também `tiktok-video`, `linkedin-video-vertical`) · 1080×1920 · FPS: 30 · Trilha: **nenhuma** (sem áudio licenciado; filme pensado para som desligado) (BPM: não se aplica)
> Fontes: `criacao/roteiro-motion.md` v01 (texto), `criacao/creative-concept.md` (conceito "Fila em ordem"), `criacao/art-direction.md` (roteiro de batidas, easings, durações), `criacao/tokens.css`.

## Gramática visual aplicada

1. **Posição = urgência**: depois da cena 3, a ordem vertical é a informação (topo = mais urgente).
2. **Tracejado = sugestão da IA**: rastro da reordenação, contorno da nova posição e o rascunho da resposta, sempre em tracejado `--cor-papel` (2 px, traço 8, vão 6).
3. **Laranja sólido = decisão humana**: o laranja (`--cor-sinal`) aparece pela primeira vez na cena 5 (palavras "Seu time", contorno fechado e selo) e depois inunda a tela no encerramento/CTA.

## Layout fixo (zona segura Reels/TikTok: y 288–1248; x 120–888, x 120–780 abaixo de y 840)

| Camada | Posição | Observação |
|---|---|---|
| Título de cena | x 120, topo y 300, largura 768, até 3 linhas (≤ y 600) | Inter Display Bold 96 px, `--cor-papel` |
| Fila (6 tiras de 80 px, gap 12) | x 120–780, y 612–1152 | Largura constante 660 px (não cruza o estreitamento de y 840) |
| Rodapé de aviso | x 120, y ≈ 1180–1246 | "Interface ilustrativa" (cenas 1–5) e "Peça de demonstração · dados fictícios" (filme todo), Inter Medium 28 px |
| Textura "fila longa" | y ≥ 1264 até a borda | Tiras sem texto, esmaecendo; fora da zona segura de propósito (só textura) |

## Cenas

| Cena | Início–fim (s) | Duração | Descrição visual | Câmera | Elementos animados | Técnica | Transição de saída | Áudio (música / SFX / VO) | Texto na tela |
|---|---|---|---|---|---|---|---|---|---|
| 1 · Espera | 0,0–2,5 | 2,5 | **Quadro 0 já completo (miniatura):** fundo noite; título inteiro; 6 tiras por ordem de chegada com o texto bruto do cliente truncado, marcadores de urgência vazios e canal (E-MAIL/CHAT) à direita; abaixo do rodapé, tiras-textura esmaecendo (fila longa). A última tira visível é o chamado "Urgente! Cobraram duas vezes…" | Fixa, enquadramento da fila inteira | 0,45–1,05 s: foco seletivo, as 5 tiras de cima desfocam 3 px e caem para 40% de opacidade; a tira urgente fica nítida e o texto dela clareia. 2,25–2,5 s: o foco volta à fila inteira | Rack focus (blur + opacidade, `power2.inOut`) | Troca por desfoque do título (saída 0,13 s, blur 8 px) | Nenhum | "Chamado urgente no fim da fila." |
| 2 · Lê e resume | 2,5–5,8 | 3,3 | Um marca-texto neutro (`--cor-noite-linha`) varre o texto bruto de cada tira, de cima para baixo; o texto bruto vira o resumo curto ("Troca de senha", "Cobrança em dobro"…) | Fixa | Título palavra por palavra (blur 6→0, 0,13 s, 67 ms entre palavras; pronto em 0,6 s). Por tira: varredura 0,32 s (`expo.out`), troca por desfoque bruto→resumo (0,13 + 0,13 s), marca-texto some; cascata de 0,2 s entre tiras (termina ≈ 4,6 s) | Kinetic type + varredura de leitura + troca por desfoque | Troca por desfoque do título | Nenhum | "O Pulso IA lê e resume cada chamado." |
| 3 · Ordem | 5,8–8,2 | 2,4 | Os marcadores se preenchem (■■■ URGENTE, ■■□ ALTA, ■□□ NORMAL) e o canal dá lugar ao nível de urgência; as tiras se reordenam; **o mesmo chamado da cena 1** faz o caminho mais longo (5 posições) e chega ao topo, com contorno tracejado (posição sugerida pela IA). No lugar de onde saiu fica o rastro tracejado, que some em 0,3 s | Fixa | Título: palavras acendem de `--cor-noite-linha` para `--cor-papel` (80 ms entre palavras), sem mudar de posição. Marcadores em cascata 5,95–6,35 s; reordenação a partir de 6,45 s: 0,7 s `power2.inOut` por tira, stagger 60 ms (a urgente sai primeiro), motion blur vertical | Reordenação (transição 1) com motion blur | Objeto vira mundo | Nenhum | "Ordena a fila por urgência." |
| 4 · Sugere | 8,2–10,2 | 2,0 | A tira do topo cresce para baixo e vira o cartão do chamado; as outras tiras desfocam (15 px) e somem. No cartão: a linha do chamado, o campo de dado "RESPOSTA SUGERIDA" e o rascunho (36 px, 5 linhas) dentro de um contorno **tracejado** | Fixa | Título em linha inteira (blur 8→0, 0,18 s). Cartão cresce 0,65 s `power2.inOut` a partir de 8,25 s; conteúdo entra enquanto ainda cresce; linhas do rascunho com stagger de 80 ms | Objeto vira mundo (transição 2) | Troca por desfoque do título; o cartão fica | Nenhum | "Sugere uma resposta." |
| 5 · Seu time decide | 10,2–12,7 | 2,5 | "Seu time" do título em laranja. O contorno tracejado do rascunho é percorrido por uma linha laranja sólida de 4 px que se fecha; o cartão ganha a única elevação do filme; o selo "Seu time decide" pousa sobre a borda do rascunho. Em 12,3 s o laranja do selo cresce e toma a tela | Fixa | Título palavra por palavra (blur). Contorno laranja 10,4–10,8 s (`power4.out`); selo 10,75–11,35 s (`expo.out`, escala 0,96→1, sem quique). Inundação 12,3–12,7 s (`power2.inOut`, `clip-path: circle()` a partir do selo) | Momento autoral: tracejado → sólido; inundação de cor | Inundação de cor (transição 3) | Nenhum | "Seu time revisa e decide." |
| 6 · Encerramento | 12,7–15,7 | 3,0 | Fundo `--cor-sinal`; "Pulso IA," (herói 144 px) e "da DemoTech." (64 px) em tinta; CTA "Agende uma demonstração." em bloco noite com texto papel. Último quadro parado ≥ 2,4 s | Fixa | Linha inteira blur 8→0 (0,16 s): herói em 12,75 s, "da DemoTech." em 12,85 s, CTA em 13,15 s; nada se move depois de pousar | Kinetic type (linha inteira) | Fim (segura o último quadro) | Nenhum | "Pulso IA, da DemoTech. Agende uma demonstração." |

Transições entre batidas: troca por desfoque (títulos), reordenação, objeto vira mundo, inundação de cor. Nenhum crossfade entre mundos, nenhum corte seco.

## Marcas de sincronia

Sem trilha. Os acentos visuais abaixo são os pontos de corte naturais caso uma trilha licenciada entre depois.

| Tempo (s) | Evento musical | Ação visual |
|---|---|---|
| 0,45 | (acento 1) | Foco seletivo na tira urgente |
| 2,5 | (corte) | Início da leitura/resumo |
| 6,45 | (downbeat principal) | Início da reordenação; a urgente sobe |
| 8,25 | (corte) | A tira vira o cartão |
| 10,4 | (acento autoral) | Contorno laranja se fecha |
| 12,3 | (subida) | Inundação de cor |
| 12,75 | (resolução) | "Pulso IA," pousa |

## Ajustes de tempo (registro)

| Cena | Roteiro | Storyboard | Motivo |
|---|---|---|---|
| 2 | 3,0 s | 3,3 s (+0,3) | 8 palavras disputando atenção com a varredura e a troca de texto nas 6 tiras; a regra 0,5 s + 0,3 s/palavra pede 2,9 s com o texto parado, e aqui a fila se move durante a leitura |
| 3 | 2,0 s | 2,4 s (+0,4) | 5 palavras no limite exato (2,0 s pedidos) e a reordenação, o movimento principal do filme, acontece ao mesmo tempo |
| Total | 15,0 s | 15,7 s | Dentro do limite de +0,5 s por cena autorizado; texto do roteiro inalterado |

## Conteúdo ilustrativo das tiras (sem números, IDs, nomes ou horários)

| Ordem de chegada | Texto bruto (cenas 1–2) | Resumo (cena 2 em diante) | Nível (cena 3) | Canal |
|---|---|---|---|---|
| 1 | "Oi, esqueci minha senha e…" | Troca de senha | NORMAL ■□□ | E-MAIL |
| 2 | "Bom dia, como faço para…" | Exportar relatório | NORMAL ■□□ | E-MAIL |
| 3 | "O painel não abre desde…" | Erro ao abrir o painel | ALTA ■■□ | CHAT |
| 4 | "Queria entender meu plano…" | Dúvida sobre o plano | NORMAL ■□□ | E-MAIL |
| 5 | "A integração parou de…" | Integração parada | ALTA ■■□ | CHAT |
| 6 | "Urgente! Cobraram duas vezes…" | Cobrança em dobro | URGENTE ■■■ | E-MAIL |

Ordem por urgência (cena 3): Cobrança em dobro → Erro ao abrir o painel → Integração parada → Troca de senha → Exportar relatório → Dúvida sobre o plano.

Rascunho sugerido (cena 4, ilustrativo): "Olá! Vimos a cobrança em dobro na sua fatura. Já pedimos a correção e avisamos por aqui quando concluir." Não há indicação de envio: o cartão só mostra o rascunho e a decisão do time.

## Notas de produção

- Ferramenta por cena: HyperFrames 0.10.23 + GSAP 3.15.0 (local) em todas as cenas; FFmpeg só para a capa e validação. Blender não usado (decisão do art-director).
- Estrutura do projeto: `index.html` (raiz, 15,7 s) monta 4 subcomposições: `fila` (0–12,7 s: fila, cartão, decisão, inundação), `titulos` (0–12,7 s: títulos das cenas 1–5), `encerramento` (12,7–15,7 s) e `aviso` (0–15,7 s: rodapé "Interface ilustrativa" + "Peça de demonstração · dados fictícios").
- Assets necessários: fontes Inter Display (Bold, SemiBold), Inter (Medium, SemiBold), JetBrains Mono (Medium), copiadas para `assets/fontes/` com os textos de licença. Nenhuma imagem, ícone, áudio ou vídeo de terceiros; todos os gráficos em HTML/CSS/SVG.
- Capa (`tiktok-capa`): quadro do fim da cena 3 (fila já ordenada, título "Ordena a fila por urgência." pousado). Texto de capa sugerido pelo copywriter para a grade do Instagram é o gancho; a capa do app pode ser escolhida no próprio Reels a partir do quadro 0, que já traz o gancho completo.
- Motion blur: `data-motion-blur="on"` na composição `fila` (reordenação vertical).
- Fontes: famílias próprias `Pulso Inter Display`, `Pulso Inter`, `Pulso Mono` com `@font-face` apontando só para `assets/fontes/` (sem `local()`), porque o Inter do sistema é o fallback `sans-serif` desta máquina e o HyperFrames empacota/baixa "Inter" e "JetBrains Mono". Conferido no preview: os 5 arquivos respondem 200 e as 5 faces ficam `loaded`.
- Cartão (cenas 4–5), ajustado na revisão dos quadros: 660×540 px (y 612–1152, ocupa a área da fila); rascunho em Inter Medium 36/46 px em 5 linhas, caixa 596×304 px; selo abaixo do rótulo "RESPOSTA SUGERIDA" (antes encostava nele). A inundação parte do centro do selo (x 580, y 808).
- Rodapé na inundação: "Interface ilustrativa" sai em 12,3 s; "Peça de demonstração · dados fictícios" muda de papel-suave para tinta entre 12,38 e 12,48 s (tinta sobre laranja, 4,84:1).
- Determinismo: dois renders `-q delivery` com framemd5 idêntico.
