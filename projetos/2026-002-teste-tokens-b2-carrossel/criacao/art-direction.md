# Direção de arte — teste-tokens-b2-carrossel

> **[DADOS DE DEMONSTRAÇÃO]** — projeto de teste B2 (medição de tokens).
> Projeto: `2026-002-teste-tokens-b2-carrossel` · Agente: art-director · Data: 2026-12-15 · Modo expresso · Versão vigente: v01
> Status da identidade usada: cores, Inter, JetBrains Mono e logo `CONFIRMADO`; neutras, escala, grade, glifos e regras de uso `RECOMENDAÇÃO (não aprovada)`.

## §1 Paleta

| Token | HEX | OKLCH | Uso | Proporção |
|---|---|---|---|---|
| `--cor-fundo` | #070F2B | oklch(18.1% 0.058 267.7) | Fundo de todas as lâminas (sólido, sem gradiente) | ~80% |
| `--cor-azul-principal` | #0E2D8C | oklch(34.9% 0.161 264.7) | Preenchimento dos módulos encaixados (lâm. 6) | ~5% |
| `--cor-azul-secundario` | #4A7FF3 | oklch(62.1% 0.183 263.5) | Traço dos glifos, contorno dos módulos soltos, rótulos | ~5% |
| `--cor-teal` | #2DD4BF | oklch(78.5% 0.133 181.9) | Cor do "controle": barra de progresso, tagline, CTA, borda dos módulos encaixados | ≤3% (lâm. 1–5 só na barra) |
| `--cor-texto` | #F4F6FB | oklch(97.3% 0.007 268.5) | Títulos | — |
| `--cor-texto-apoio` | #B4BEDA | oklch(80.3% 0.041 269.9) | Apoio, navegação | — |
| `--cor-linha` | #24345F | oklch(33.5% 0.079 266.8) | Só decorativo: trilho da barra, grade de pontos | — |

Neutras derivadas do matiz do azul principal; as neutras da marca estão `PENDENTE`.

**Contraste (calculado por script com a fórmula WCAG 2.x, 2026-12-15):** texto/fundo 17,46:1 · apoio/fundo 10,18:1 · azul secundário/fundo 5,05:1 (rótulo 24px aprovado AA) · teal/fundo 10,14:1 · texto/azul principal 10,96:1 · apoio/azul principal 6,38:1. Azul secundário sobre azul principal 3,17:1: **só para traço de glifo, nunca texto**. Linha/fundo 1,56:1: decorativo, sem informação.

## §2 Tipografia

| Papel | Família | Licença | Peso | Tamanho (1080 px) | Entrelinha / tracking |
|---|---|---|---|---|---|
| Título de capa | Inter | SIL OFL 1.1 | 700 | 80px, máx. 4 linhas | 1.05 / -0.025em |
| Título lâminas 2–5 | Inter | SIL OFL 1.1 | 700 | 64px | 1.08 / -0.02em |
| Título lâmina 6 | Inter | SIL OFL 1.1 | 700 | 56px | 1.08 / -0.02em |
| Virada (lâm. 6) | Inter | SIL OFL 1.1 | 700 | 36px | 1.3 |
| Apoio | Inter | SIL OFL 1.1 | 400 | 32px (lâm. 6: 30px) | 1.4 |
| Tagline / CTA | Inter | SIL OFL 1.1 | 700 / 400 | 30px / 28px | 1.3 |
| Rótulo ("Sinal 1/5") | JetBrains Mono | SIL OFL 1.1 | 400 | 24px | 1 / 0.04em |
| Navegação ("2/6", "Deslize →") | JetBrains Mono | SIL OFL 1.1 | 400 | 22px | 1 / 0.04em |

Arquivos e licenças: `producao/recursos/fontes/` (copiados de `.claude/skills/hyperframes/assets/frame-presets/code-editorial/fonts/`). Só existem os pesos 400 e 700: não usar 500/600 (o navegador sintetizaria). Lufga: licença `PENDENTE`, **não usar**; não há substituta de display, Inter 700 assume os títulos. Sem caixa-alta forçada (o texto aparece como está em `copy.md`).

## §3 Grid e zonas seguras

| Formato | Canvas | Margens | Zona segura | Observações |
|---|---|---|---|---|
| `linkedin-documento-retrato` | 1080×1350 | x 96 · topo 88 · base 88 | 888×1174 | 6 colunas, calha 24px |

Faixas verticais (lâminas 2–5): cabeçalho 88–128 (barra + `n/6`) · âncora 176–656 · texto 712–1160 · rodapé 1196–1262 (ícone X). Lâmina 1 e 6: ver `brief-producao.md`. Alinhamento à esquerda em tudo; nada centralizado exceto o glifo dentro do módulo.

## §4 Imagem

- Estilo: **sem fotografia, sem ilustração figurativa, sem 3D.** Glifos geométricos próprios em SVG inline, desenhados para este projeto (traço 3px, pontas arredondadas). Motivo: premium/minimalista, licença própria, e nenhum risco de estética de "rastreadora".
- Fonte e licença: produção própria do estúdio. Iconsax: licença `PENDENTE`, não usar.

## §5 Elementos gráficos (sistema "módulo")

- **Módulo:** quadrado com `--raio-modulo` (28px). Dois estados:
  - *Solto* (lâm. 1–5): sem preenchimento, contorno `--cor-azul-secundario` 3px tracejado (`--traco-tracejado`), rotação `--rotacao-solto` (-4°; na capa varia entre -8° e +6°).
  - *Encaixado* (lâm. 6): preenchido `--cor-azul-principal`, contorno sólido, borda superior teal 4px, rotação 0, alinhados em faixa única.
- **Glifos** (mesmo desenho reaparece pequeno na lâm. 6): (1) três planos isométricos empilhados, dois inferiores tracejados; (2) balão de mensagem enviado sólido + balão de resposta vazio tracejado; (3) linha de trajeto entre 4 anéis, com dois trechos faltando, sobre grade de pontos; (4) interruptor de trava com o botão parado no meio, trilho tracejado; (5) os quatro glifos anteriores como fragmentos dispersos.
- **Grade de pontos** `--cor-linha` (passo 24px) só dentro da área da âncora, opcional.
- **Barra de progresso:** 6 segmentos de 48×4px, calha 8px; preenchidos até a lâmina atual em teal, restantes em `--cor-linha`.

## §6 Motion

Peça estática. Para adaptação futura: `--easing-encaixe` (expo-out) 600 ms para o módulo que assenta; transições 400 ms; texto entra por linha, nunca letra a letra; sem bounce.

## §7 3D

Não se aplica (forçar 3D aqui seria custo sem ganho de leitura).

## §8 Moodboard (inspiração — não reproduzir)

| Referência | O que tirar dela | Link |
|---|---|---|
| Apple (páginas de produto) | Respiro, uma ideia por tela, tipografia grande | https://www.apple.com/br/ |
| Tesla (interface do veículo) | Fundo escuro, controles como estados claros | https://www.tesla.com/ |
| Linear (site e produto) | Precisão de grade, traço fino, contraste sóbrio | https://linear.app/ |

Nenhum layout, ícone, texto ou fonte proprietária dessas marcas é reproduzido.

## §9 Do / Don't

| Fazer | Não fazer |
|---|---|
| Um módulo + um glifo por lâmina, representando a ideia daquela lâmina | Pin de mapa, radar, mira, mapa de ruas, satélite, sinal de GPS, escudo/cadeado de "segurança" |
| Teal guardado para controle (barra, lâm. 6) | Gradiente roxo, brilho/neon, glow sem função |
| UI simulada só com formas e barras neutras | Números, horários, distâncias, %, velocidades, nomes ou status em UI simulada |
| Logo PNG oficial sem alteração | Recolorir, redesenhar ou escrever "Movix Track" em fonte imitando o logo |
| Texto literal de `copy.md` | Reescrever, abreviar ou trocar caixa da copy |
| Inter / JetBrains Mono do projeto | Lufga, Inter Display, fontes do sistema, `local()` |

## §10 Ferramenta por peça

| Peça | Ferramenta | Justificativa |
|---|---|---|
| Carrossel 6 lâminas | HTML/CSS + SVG inline → Playwright → `ferramentas/exportar-design.mjs --pdf` | Estático, texto editável, glifos vetoriais nítidos no PDF; sem motion nem 3D |
