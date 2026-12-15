# Checklist de qualidade

Use em cada peça. Itens marcados com ⛔ são falhas críticas.

## Texto
- [ ] ⛔ Sem erro ortográfico em headline, CTA, nome de marca/produto
- [ ] Ortografia e gramática revisadas no restante
- [ ] ⛔ Nenhum dado, cliente, case ou estatística não confirmado apresentado como fato
- [ ] Tom de voz conforme `marca/tom-de-voz.md`
- [ ] CTA único e claro
- [ ] Limites de caracteres da plataforma respeitados
- [ ] ⛔ Dados de demonstração marcados `[DADOS DE DEMONSTRAÇÃO]`

## Visual
- [ ] Hierarquia clara (1 mensagem dominante)
- [ ] Contraste AA (4,5:1 corpo; 3:1 títulos grandes)
- [ ] ⛔ Nada essencial cortado ou fora da zona segura
- [ ] Alinhamento ao grid; margens consistentes
- [ ] Legível em tela de celular

## Marca
- [ ] Paleta, tipografia e estilo conforme direção de arte
- [ ] Logo correto (ou pendência registrada)
- [ ] Coerência entre todas as peças da campanha

## Técnico
- [ ] ⛔ Dimensões e proporção corretas (`validar-midia.mjs` sem erro)
- [ ] ⛔ Arquivo abre/reproduz (não corrompido)
- [ ] Vídeo: H.264/AAC, yuv420p, fps correto, sem frames pretos no início/fim
- [ ] Áudio: pico ≤ -1 dBTP; loudness próximo do alvo
- [ ] Arquivos-fonte editáveis presentes e reexportáveis
- [ ] ⛔ Licenças de todos os assets registradas
- [ ] Texto integral das licenças junto das fontes versionadas
- [ ] Texto de interface ilustrativo sem claims, números ou ações que o produto não faz

## Plataforma
- [ ] Specs verificadas há ≤ 90 dias
- [ ] Práticas nativas (hook, legendas, capa)
- [ ] ⛔ Nada publicado/agendado sem autorização
