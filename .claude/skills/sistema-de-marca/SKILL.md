---
name: sistema-de-marca
description: Brand Discovery e construção do brandbook do estúdio a partir de informações reais da empresa — pesquisa, identidade visual, identidade verbal, motion e 3D — distinguindo fatos confirmados, hipóteses e recomendações não aprovadas. Use para criar ou atualizar marca/perfil-da-marca.md, marca/tom-de-voz.md e marca/brandbook/, ou quando uma peça precisar de contexto de marca que ainda não existe.
when_to_use: >-
  Exemplos de pedidos: construir a identidade da marca, brand discovery, montar o brandbook, qual o tom de voz da empresa, atualizar o perfil da marca.
---

# Sistema de marca

A empresa ainda não tem brandbook estruturado. Esta skill define **como** o estúdio constrói e mantém a identidade sem inventar nada.

## Quando usar / quando não usar

- **Usar:** Brand Discovery inicial; atualização de perfil, voz ou identidade visual; antes da primeira campanha; quando o QA apontar inconsistência de marca sem referência oficial.
- **Não usar:** para escrever peças (use `redacao-publicitaria`) ou para direção de arte de uma campanha específica (use `direcao-de-arte`) — elas **consomem** o brandbook.

## Etiquetas obrigatórias

| Etiqueta | Significado | Quem pode promover |
|---|---|---|
| `CONFIRMADO` | Fornecido pelo usuário ou fonte verificável (link + data) | — |
| `HIPÓTESE` | Inferência razoável a confirmar | Usuário confirma → `CONFIRMADO` |
| `PENDENTE` | Informação necessária ausente | Usuário fornece |
| `RECOMENDAÇÃO (não aprovada)` | Proposta criativa do estúdio | Usuário aprova → `APROVADO` |
| `APROVADO` | Decisão criativa aprovada pelo usuário (com data) | — |

Somente `CONFIRMADO` e `APROVADO` podem ser tratados como regra pelo QA. Todo o resto é provisório e deve aparecer como tal nas entregas.

## Fluxo de Brand Discovery

| Fase | Responsável | Saída | Skills externas |
|---|---|---|---|
| 1. Coleta | brand-researcher | `marca/perfil-da-marca.md`, `marca/brandbook/01-pesquisa-de-marca.md` | `brand-profile`, `audience-research`, `competitor-analysis`, `content-research-and-sourcing` |
| 2. Identidade visual | art-director | `marca/brandbook/02-identidade-visual.md` (+ arquivos em `marca/cores/`, `marca/tipografia/`) | `impeccable` (colorize, typeset, foundations) |
| 3. Identidade verbal | copywriter | `marca/tom-de-voz.md`, `marca/brandbook/03-identidade-verbal.md` | `voice-builder`, `writing-style-and-tone` |
| 4. Motion e 3D | art-director (com motion-director/3d-artist consultivos via Creative Director) | `marca/brandbook/04-motion-e-3d.md` | `hyperframes` (references de motion) |
| 5. Aplicações | art-director + graphic-designer | `marca/brandbook/05-aplicacoes.md` (+ exemplos renderizados) | `impeccable` |
| 6. Aprovação | Creative Director + usuário | `marca/brandbook/00-indice-e-status.md` atualizado | — |

### 1. Coleta (o que o brand-researcher deve buscar)

História da empresa · produtos e serviços · público-alvo · proposta de valor · diferenciais competitivos · concorrentes · posicionamento · personalidade da marca · referências visuais · referências de comunicação.

Fontes, em ordem: materiais do usuário → site e canais oficiais → documentos públicos → imprensa. Se nada existir, faça a **entrevista curta** (até 8 perguntas, em 2 rodadas) definida em `marca/brandbook/00-indice-e-status.md`.

### 2. Identidade visual (art-director)

Paleta (primária, secundária, neutras, semânticas; HEX + OKLCH; contraste AA) · tipografia (famílias licenciadas, escala, uso em vídeo) · estilo visual · direção fotográfica · direção de ilustração · elementos gráficos · estilo de motion · estilo de animação 3D · exemplos de aplicação.

### 3. Identidade verbal (copywriter)

Tom de voz (3–4 atributos com "é / não é") · vocabulário · mensagens institucionais · proposta de valor · termos recomendados · termos a evitar · adaptação por plataforma.

## Regras

- Nunca preencha lacunas com suposições silenciosas: use a etiqueta.
- Logo: só use arquivos fornecidos pelo usuário em `marca/logotipos/`. Sem logo → peças usam o nome da empresa em texto e o QA registra pendência.
- Toda alteração no brandbook entra no *Histórico de versões* de `00-indice-e-status.md`.
- Compatibilidade com Social Media Skills: `brand-profile.md` ⇔ `marca/perfil-da-marca.md`; `voice.md` ⇔ `marca/tom-de-voz.md`.

## Critérios de qualidade

- 100% das afirmações etiquetadas; fontes para todo `CONFIRMADO` externo.
- Brandbook executável: um produtor consegue aplicar sem perguntar (valores, exemplos, do/don't).
- Seções pendentes listam exatamente o que falta e quem fornece.
