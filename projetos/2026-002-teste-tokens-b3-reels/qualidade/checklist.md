# Checklist de qualidade — Reels "Onde está o seu carro agora?" (ciclo 1)

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (briefing B3). Não publicar.
> Projeto: `2026-002-teste-tokens-b3-reels` · Agente: creative-qa · Data: 2026-12-14 · Peças: Reels v01, capa v01, legenda e alt text (`criacao/copy.md`)
> Itens marcados com ⛔ são falhas críticas. Detalhes e evidências: `qualidade/qa-report.md`.

## Texto
- [x] ⛔ Sem erro ortográfico em headline, CTA, nome de marca/produto (6 cartelas, capa, legenda: corretas)
- [x] Ortografia e gramática revisadas no restante
- [x] ⛔ Nenhum dado, cliente, case ou estatística não confirmado apresentado como fato
- [x] Tom de voz conforme `marca/tom-de-voz.md` (calmo, 2ª pessoa, sem medo e sem "rastreador")
- [x] CTA único e claro ("Conheça o Movix Track")
- [x] Limites de caracteres da plataforma respeitados (legenda 230 caracteres; 1ª linha 45)
- [x] ⛔ Dados de demonstração marcados `[DADOS DE DEMONSTRAÇÃO]` (as peças não contêm dado fictício; documentos marcados)
- [ ] Alt text coerente com o vídeo final: **não** (cita mão e "marcador de carro", que não aparecem). Problema #2, MÉDIA, copywriter

## Visual
- [x] Hierarquia clara (1 mensagem dominante por cartela)
- [x] Contraste AA (hyperframes check: 12/12)
- [x] ⛔ Nada essencial cortado ou fora da zona segura (medido: textos y 300–759, celular y 666–1234, x 401–679)
- [x] Alinhamento ao grid; margens consistentes (eixo x = 540)
- [x] Legível em tela de celular
- [ ] Tempo de leitura mínimo em todas as cartelas: **não** ("Bateu a dúvida?" e "A resposta" com 0,75 s parados). Problema #1, MÉDIA, motion-director
- [ ] Transições sem sobreposição de cartelas: **não** (quadro 277, ≈ 9,23 s). Problema #4, BAIXA, motion-director

## Marca
- [x] Paleta, tipografia e estilo conforme direção de arte (teal único, azul-noite, Inter Display)
- [x] Logo correto (`logo-preto.png` oficial, idêntico ao de `marca/`, sobre fundo escuro). A área de proteção é provisória: respiro de 78 px < ≈ 90 px (#5, BAIXA)
- [x] Coerência entre todas as peças (capa = gancho + ponto + logo, mesmo mapa e tokens)
- [x] Sem estética de rastreadora/medo (sem vermelho, pin, radar, alarme)

## Técnico
- [x] ⛔ Dimensões e proporção corretas (`validar-midia.mjs` APROVADO: instagram-reels e instagram-stories)
- [x] ⛔ Arquivo abre/reproduz (450 quadros decodificados sem erro)
- [x] Vídeo: H.264/AAC, yuv420p, 30 fps, 15,0 s, sem quadros pretos no início/fim
- [x] Áudio: pico -7,0 dBTP (≤ -1); -14,1 LUFS (alvo -14)
- [x] Arquivos-fonte editáveis presentes e reexportáveis (HyperFrames + `gerar-mapa.mjs` + `gerar-som.sh`)
- [x] ⛔ Licenças de todos os assets registradas (`producao/recursos/LICENCAS.md`)
- [x] Texto integral das licenças junto das fontes versionadas (OFL 1.1, Apache 2.0, copyright Debian; cópias idênticas)
- [x] Texto de interface ilustrativo sem claims, números ou ações que o produto não faz (só "Seu carro" + barras-esqueleto; localização = função CONFIRMADA)

## Plataforma
- [x] Specs verificadas há ≤ 90 dias (`formatos.json` 2026-12-08). Duração e tamanho máximos = null (o validador avisa)
- [x] Práticas nativas (gancho no quadro 0, pensado para assistir sem som, capa legível em 1:1/4:5, final em loop)
- [x] ⛔ Nada publicado/agendado sem autorização

## Resultado

**Nota 89/100 · nenhuma falha crítica · APROVADO** (ciclo 1).
