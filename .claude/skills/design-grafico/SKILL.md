---
name: design-grafico
description: Padrão de produção gráfica do estúdio — posts estáticos, carrosséis (Instagram e PDF do LinkedIn), banners, capas, infográficos e adaptações de formato construídos como HTML/CSS editável e exportados para PNG/PDF com Playwright, com validação de dimensões. Use na etapa 5 para qualquer peça estática.
when_to_use: >-
  Exemplos de pedidos: produza o post, monte o carrossel, exporte os slides, crie o banner, adapte para stories, faça um infográfico.
---

# Design gráfico

## Quando usar / quando não usar

- **Usar:** peças estáticas e documentos multipágina para redes sociais.
- **Não usar:** peças com movimento (use `motion-design`), cenas 3D (use `producao-3d`), definição de identidade (use `direcao-de-arte`).

## Por que HTML/CSS

Arquivo-fonte em texto (versionável, diffável, editável por agentes), tipografia real, tokens compartilhados com o motion (HyperFrames também é HTML), export determinístico via Chromium.

## Estrutura de uma peça

```
producao/arquivos-fonte/design/<peca>/
├── peca.json          # { "formato": "instagram-feed-retrato", "largura": 1080, "altura": 1350, "paginas": ["slide-01.html", ...] }
├── slide-01.html      # um arquivo por página/slide (ou index.html para peça única)
├── estilos.css        # importa ../../../../criacao/tokens.css
└── recursos/          # imagens, ícones, fontes licenciadas desta peça
```

Cada HTML: `<html>` com `width`/`height` fixos em px iguais ao formato, `overflow: hidden`, fontes carregadas localmente (`@font-face` com arquivo em `recursos/` ou em `marca/tipografia/`). Não dependa de CDN. **Sem `local()`**: se a fonte estiver instalada no sistema, o Chromium usa a cópia local e o export deixa de ser portátil. Se o `tokens.css` usar `local()`, redeclare as famílias com nomes próprios (ex.: `"Campanha Display"`) apontando só para os arquivos. Olhar o PNG não prova a origem da fonte, porque o fallback do sistema pode ser a mesma família; confira no navegador (`document.fonts`).

## Fluxo de trabalho

1. Leia `production-plan.md`, `criacao/art-direction.md`, `criacao/tokens.css`, `criacao/copy.md`.
2. Confirme formato e zona segura em `documentacao/formatos-redes-sociais.md` (IDs de formato usados pelas ferramentas).
3. Construa as páginas. Copie o texto exatamente da copy aprovada.
4. Exporte:
   ```bash
   node ferramentas/exportar-design.mjs projetos/<id>/producao/arquivos-fonte/design/<peca> \
     --saida projetos/<id>/producao/renderizacoes/<peca> [--pdf]
   ```
   Gera um PNG por página (dimensão nominal exata) e, com `--pdf`, um PDF multipágina (carrossel do LinkedIn).
5. Valide: `node ferramentas/validar-midia.mjs <png|pdf> --formato <id>`.
6. Inspecione visualmente cada PNG (leia a imagem). Corrija e reexporte.
7. Crítica de craft com `impeccable` (craft floor, `polish`, `typeset`) antes de mandar ao QA.
8. Registre licenças em `producao/recursos/LICENCAS.md` (com o texto integral junto das fontes). Texto de interface ilustrativo criado por você (e-mails, rascunhos, rótulos de UI) não pode conter claim, número ou ação que o produto não faz; liste-o no retorno para revisão do copywriter e do QA.

## Regras de composição (base; o brandbook prevalece)

- Margem mínima de 64 px em 1080 px de largura.
- Verticais 1080×1920 (Stories, capas de Reels/TikTok): texto e produto dentro da zona segura comum documentada pelo HyperFrames — **y 288–1248 px, x 120–888 px** (estreitando para 780 px abaixo de y 840 por causa da barra de ações do TikTok). Fora dela, só textura/decoração. Ver `documentacao/formatos-redes-sociais.md`. A zona é **limite**, não caixa para centralizar: o eixo da composição é o centro do canvas (x 540), com margens simétricas.
- Hierarquia: 1 mensagem dominante por peça/slide.
- Corpo ≥ 28 px; headline 64–120 px em 1080 px de largura.
- Carrossel: capa promete; slides com numeração/progressão; último slide com CTA e marca. Detalhe na seção abaixo.

## Carrossel: densidade e riqueza (piso obrigatório)

Minimalismo é poucos elementos bem resolvidos, não lâmina vazia. Todo carrossel cumpre:

1. **Âncora visual em toda lâmina**, além do texto: ilustração, glifo, diagrama, mockup de interface ou composição gráfica própria que **represente a ideia daquela lâmina** (não um enfeite repetido). Numeral sozinho não conta.
2. **Sem vazio morto:** nenhuma faixa vazia maior que ~35% da altura sem função na composição (respiro intencional é declarado no brief).
3. **Três níveis de hierarquia** por lâmina de conteúdo: rótulo/numeral, título, apoio.
4. **Navegação:** barra ou indicador de progresso + posição (ex.: `2/6`); "deslize" ou seta na capa.
5. **Assinatura discreta da marca** em todas as lâminas (símbolo ou nome no rodapé); logo completo na última.
6. **Progressão visual:** a âncora evolui de lâmina a lâmina e fecha a ideia na última (ex.: peças soltas que se juntam).

Antes de mandar ao QA, monte uma folha de contato com todas as lâminas lado a lado e confira os 6 itens. Se o brief de produção levar a uma lâmina que não cumpre o piso (ex.: proíbe qualquer elemento visual), não invente: produza a versão do brief **e** aponte a lacuna no retorno, para o CD acionar o `art-director`.
- Logo: somente arquivos de `marca/logotipos/`; sem logo → nome em texto + pendência.

## Critérios de qualidade

- Dimensão exata e proporção correta (validador sem erro).
- `node ferramentas/verificar-design.mjs <pasta-da-peca>` sem erro (logo × fundo, `peca.json`); avisos de aspas, palavras soltas e corpo mínimo resolvidos ou justificados.
- Contraste AA; nada cortado; alinhamento ao grid.
- Fonte e imagens licenciadas; sem dependência de rede no export.
- Reexport reproduz o mesmo resultado.

## Skills externas relacionadas

`impeccable`, `carousel-writer`, `image-prompt`, `platform-specs-and-validation` (somente especificações).
