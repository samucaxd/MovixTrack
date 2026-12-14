# Checklist de qualidade — teste-tokens-b2-carrossel · Ciclo 1 (2026-12-14)

> **[DADOS DE DEMONSTRAÇÃO]** · creative-qa · Peças: carrossel "5 sinais" (PDF + 6 PNG) e legenda LinkedIn. Itens com ⛔ são falhas críticas. Detalhes e evidências em `qa-report.md`.

## Texto
- [x] ⛔ Sem erro ortográfico em headline, CTA, nome de marca/produto
- [x] Ortografia e gramática revisadas no restante
- [x] ⛔ Nenhum dado, cliente, case ou estatística não confirmado apresentado como fato
- [x] Tom de voz conforme `marca/tom-de-voz.md` (provisório)
- [ ] CTA único e claro — L6 OK; legenda com aspas duplas, não literal (problema #1, MÉDIA)
- [x] Limites de caracteres da plataforma respeitados (legenda 787 caracteres)
- [x] ⛔ Dados de demonstração marcados `[DADOS DE DEMONSTRAÇÃO]`

## Visual
- [x] Hierarquia clara (1 mensagem dominante)
- [x] Contraste AA (menor valor: numerais 4,88:1; corpo 11,16:1)
- [x] ⛔ Nada essencial cortado ou fora da zona segura (x 96–984, y 112–1254)
- [x] Alinhamento ao grid; margens consistentes
- [x] Legível em tela de celular

## Marca
- [x] Paleta, tipografia e estilo conforme direção de arte (Inter Display substituta: HIPÓTESE registrada)
- [x] Logo correto (cópia idêntica ao original; SVG/ícone sem fundo: pendência registrada)
- [x] Coerência entre todas as peças da campanha

## Técnico
- [x] ⛔ Dimensões e proporção corretas (`validar-midia.mjs`: 7/7 APROVADO)
- [x] ⛔ Arquivo abre/reproduz (não corrompido)
- [ ] Vídeo: — (não se aplica)
- [ ] Áudio: — (não se aplica)
- [x] Arquivos-fonte editáveis presentes e reexportáveis
- [x] ⛔ Licenças de todos os assets registradas
- [x] Texto integral das licenças junto das fontes versionadas
- [x] Texto de interface ilustrativo sem claims, números ou ações que o produto não faz (não há interface ilustrativa)

## Plataforma
- [x] Specs verificadas há ≤ 90 dias (2026-12-08)
- [x] Práticas nativas (hook, legendas, capa)
- [x] ⛔ Nada publicado/agendado sem autorização

**Resultado:** 88/100 · nenhuma falha crítica · **APROVADO**
