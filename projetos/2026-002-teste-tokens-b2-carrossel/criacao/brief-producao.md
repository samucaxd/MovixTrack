# Brief de produção — carrossel "5 sinais"

> **[DADOS DE DEMONSTRAÇÃO]** · art-director · 2026-12-15 · v01

## Peça 1 — `linkedin-documento-retrato`, 1080×1350, PDF 6 pág.

**Ideia:** 5 módulos de controle soltos (tracejados, inclinados) que se encaixam numa faixa única na lâmina 6.

**Textos (literais de `copy.md`, sem alterar nada):**

| Lâm. | Rótulo | Título | Apoio |
|---|---|---|---|
| 1 | Controle do veículo | 5 sinais de que você precisa de mais controle sobre o seu veículo | Situações comuns do dia a dia. Se alguma soa familiar, o carro é seu, mas o controle ainda não é. |
| 2 | Sinal 1/5 | Você não lembra onde estacionou. | Volta de viagem, mala na mão, e para diante do estacionamento do aeroporto: era o piso 2 ou o 3? Os próximos minutos são de fileira em fileira, apertando a chave. |
| 3 | Sinal 2/5 | O carro sai, e você fica sem notícia. | Alguém da família pegou o carro no sábado à noite. A mensagem fica sem resposta e, quando a chave volta para a mesa, a única informação é: "deu tudo certo". |
| 4 | Sinal 3/5 | Seus trajetos só existem na memória. | Fim do mês, hora de prestar contas das visitas a clientes. Você abre a agenda, tenta lembrar por quais bairros passou na terça e completa o resto por aproximação. |
| 5 | Sinal 4/5 | Sua tranquilidade depende da chave no bolso. | O carro ficou na rua, a duas quadras da reunião. Você confere a chave no bolso e, entre um slide e outro, pensa mais nele do que na pauta. |
| 6 | Sinal 5/5 | As respostas estão espalhadas. | Uma mensagem aqui, uma anotação ali, uma ligação para confirmar. Para saber do seu carro, você junta peças. |

Lâm. 6, em ordem: virada **O Movix Track reúne localização, histórico, rotas, comandos e bloqueio/desbloqueio em um único lugar.** · tagline **Seu carro. Seu controle. Sempre.** · CTA **Comente 'controle' para receber mais informações** · logo. Capa: **Deslize →**.

**Visual:** `criacao/tokens.css` (cores, escala, grade). Margens x 96 / y 88; área útil 888×1174; fundo sólido `--cor-fundo`.

**Composição (y em px):** lâm. 2–5: cabeçalho 88–128 · âncora 176–656 · rótulo/título/apoio 712–1160 · rodapé 1196–1262. Capa: rótulo 176, título 80px (≤4 linhas) e apoio até ~700; âncora 760–1150. Lâm. 6: título 56px / apoio 30px até ~500 · faixa de módulos 540–700 · virada 36px · tagline teal · CTA em pílula contorno teal · logo no rodapé.

**Âncora visual por lâmina** (SVG próprio, traço 3px; detalhes `art-direction.md §5`):

| Lâm. | Âncora | Área |
|---|---|---|
| 1 | 5 módulos soltos espalhados (-8° a +6°), cada um com um glifo pequeno | 760–1150, largura total |
| 2 | Módulo solto 400px: 3 planos isométricos empilhados, 2 tracejados (piso incerto) | 176–656, alinhado à esq. |
| 3 | Módulo solto: balão enviado sólido + balão de resposta vazio tracejado (sem texto, só barras) | idem |
| 4 | Módulo solto: trajeto entre 4 anéis com 2 trechos faltando, grade de pontos | idem |
| 5 | Módulo solto: interruptor de trava com o botão parado no meio | idem |
| 6 | Os 5 módulos encaixados: 160×160, calha 22, rot. 0, preench. `--cor-azul-principal`, borda sup. teal | 540–700 |

**Navegação e assinatura:** barra de 6 segmentos (teal até a atual) + `n/6` em mono no cabeçalho; capa com "Deslize →" junto do `1/6`. Lâm. 1–5: `icon-branco.png` 44px no rodapé à esq. Lâm. 6: `logo-branco.png` 300px de largura (proporção original).

**Assets:** `marca/logotipos/movix-track/` (PNG, marca própria); fontes em `producao/recursos/fontes/` (OFL). Registrar em `producao/recursos/LICENCAS.md`.

**Não fazer:** pin, mapa, radar, mira, GPS, cadeado/escudo; números, horários, %, nomes ou status em UI simulada; gradiente, glow, roxo; teal como texto nas lâm. 2–5; recolorir logo; Lufga; `local()`; mexer na copy (se não couber, reduza a escala em 4px e avise).

**Consultar só se precisar:** `art-direction.md §1–§5, §9`; `creative-concept.md`.
