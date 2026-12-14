# Checklist de qualidade

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (linha de base da medição de economia de tokens, briefing B1). Nada é publicado.
> Projeto: `2026-002-teste-tokens-b1-post` · Peça: post "Na palma da mão" v01 + legenda/hashtags/alt text · creative-qa · Ciclo 1 · 2026-12-14
> Detalhes e evidências: `qualidade/qa-report.md`.

Use em cada peça. Itens marcados com ⛔ são falhas críticas.

## Texto
- [x] ⛔ Sem erro ortográfico em headline, CTA, nome de marca/produto: "Seu veículo na palma da mão." · "Saiba mais no link da bio" · "Movix Track"
- [x] Ortografia e gramática revisadas no restante (subtítulo, rótulos, legenda, hashtags)
- [x] ⛔ Nenhum dado, cliente, case ou estatística não confirmado apresentado como fato: sem números, preço ou provas; sem descrição técnica
- [x] Tom de voz conforme `marca/tom-de-voz.md`: 2ª pessoa, frases curtas, sem "rastreador/rastreamento/rastrear", sem medo nem promessa absoluta
- [x] CTA único e claro
- [x] Limites de caracteres da plataforma respeitados: legenda com 355 caracteres
- [x] ⛔ Dados de demonstração marcados `[DADOS DE DEMONSTRAÇÃO]` em todos os documentos e fontes do projeto (o relatório de entrega ainda é modelo: #4, BAIXA)
- [ ] Alt text final: **incompleto**, ainda tem o trecho `[Visual: …]` (#1, ALTA, copywriter; texto final no `qa-report.md`)

## Visual
- [x] Hierarquia clara (1 mensagem dominante): headline
- [x] Contraste AA (4,5:1 corpo; 3:1 títulos grandes): de 7,35:1 a 16,97:1 nos textos
- [x] ⛔ Nada essencial cortado ou fora da zona segura: texto em x 96–731, y 96–1249
- [x] Alinhamento ao grid; margens consistentes (96 px)
- [x] Legível em tela de celular (o menor texto é a nota de 24 px)
- [ ] Ligação subtítulo com dois-pontos → rótulos: vão de ~307 px, contrariando a regra de `copy.md` (#2, MÉDIA, graphic-designer)

## Marca
- [x] Paleta, tipografia e estilo conforme direção de arte (Inter Display substituindo a Lufga: HIPÓTESE registrada)
- [x] Logo correto: `logo-preto.png` oficial, versão para fundo escuro, 44 px, sem alteração
- [x] Coerência entre todas as peças da campanha (peça única; glifos iguais aos da tela)

## Técnico
- [x] ⛔ Dimensões e proporção corretas: `validar-midia.mjs` APROVADO, 1080×1350, PNG, 0,433 MB
- [x] ⛔ Arquivo abre/reproduz (não corrompido)
- [ ] Vídeo: H.264/AAC, yuv420p, fps correto, sem frames pretos no início/fim: **não se aplica**
- [ ] Áudio: pico ≤ -1 dBTP; loudness próximo do alvo: **não se aplica**
- [x] Arquivos-fonte editáveis presentes e reexportáveis: a reexportação é idêntica ao pixel
- [x] ⛔ Licenças de todos os assets registradas (`producao/recursos/LICENCAS.md`)
- [x] Texto integral das licenças junto das fontes versionadas (OFL 1.1 e Apache 2.0)
- [x] Texto de interface ilustrativo sem claims, números ou ações que o produto não faz: a tela não tem texto, e a nota "Interface ilustrativa" está visível

## Plataforma
- [x] Specs verificadas há ≤ 90 dias (2026-12-08)
- [x] Práticas nativas (hook, legendas, capa): o gancho da legenda aparece antes do "mais" e complementa a arte
- [x] ⛔ Nada publicado/agendado sem autorização

**Resultado do ciclo 1:** 87/100 · nenhuma falha crítica · **APROVADO**. Antes da entrega, o alt text final (#1) precisa estar integrado.
