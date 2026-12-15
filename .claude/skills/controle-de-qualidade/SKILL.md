---
name: controle-de-qualidade
description: Rubrica e processo de QA do estúdio — pontuação de 100 pontos (briefing 25, marca 20, visual 20, comunicação 15, técnica 15, plataforma 5), falhas críticas não compensáveis, validação automática de mídia contra especificações de redes sociais, atribuição de correções e limite de 2 ciclos automáticos. Use antes de toda entrega e para validar arquivos isolados.
when_to_use: >-
  Exemplos de pedidos: faça o QA, valide as peças, isso está pronto para entregar, confira as dimensões, revise antes de aprovar.
---

# Controle de qualidade

## Quando usar / quando não usar

- **Usar:** etapa 6 de todo projeto; validação técnica de qualquer arquivo; revisão pós-correção.
- **Não usar:** para corrigir peças (o QA aponta; o agente responsável corrige).

## Rubrica (100 pontos)

| Critério | Peso | O que avalia |
|---|---:|---|
| Aderência ao briefing | 25 | Objetivo, público, mensagem, formato e entregáveis pedidos |
| Identidade da marca | 20 | Tom de voz, paleta, tipografia, estilo, logo — segundo `marca/` (só `CONFIRMADO`/`APROVADO` são regra; `APROVADO (provisório)` vale como regra e não gera desconto por ser provisório) |
| Qualidade visual | 20 | Hierarquia, composição, legibilidade, contraste, acabamento, movimento |
| Qualidade da comunicação | 15 | Clareza, hook, CTA, ortografia, gramática, veracidade |
| Qualidade técnica | 15 | Dimensões, codec, fps, duração, tamanho, áudio, integridade, fontes editáveis |
| Adequação à plataforma | 5 | Specs atuais, zonas seguras, limites de texto, práticas nativas |

**Aprovação:** nota ≥ **85** e **nenhuma falha crítica**.

**Checagens automáticas:** `verificar-design.mjs` (design) e `verificar-motion.mjs` (motion) rodam antes da pontuação; os erros delas descontam no critério correspondente. Cada problema do relatório leva uma **Lição** de uma linha (ver `documentacao/autoaprendizado.md`).

**Carrossel (qualidade visual):** confira o piso de `design-grafico` → *Carrossel: densidade e riqueza*. Lâmina de conteúdo sem âncora visual própria ou com vazio morto: −3 por lâmina (até −12); sem navegação ou sem assinatura da marca: −2 cada. Atribua ao `art-director` quando o brief não previu a âncora e ao `graphic-designer` quando não a executou.

## Falhas críticas (reprovam independentemente da nota)

1. Informação falsa ou não confirmada apresentada como fato (dados, clientes, estatísticas, depoimentos).
2. Erro ortográfico/gramatical em headline, CTA ou nome da marca/produto.
3. Dimensão/proporção errada ou arquivo corrompido/não reproduzível.
4. Texto essencial cortado ou fora da zona segura.
5. Asset sem licença verificada (fonte, imagem, áudio, modelo 3D).
6. Cópia de campanha/peça de concorrente.
7. Credencial ou dado sensível exposto em arquivo.
8. Entregável obrigatório ausente.
9. Dados de demonstração sem a marcação `[DADOS DE DEMONSTRAÇÃO]`.
10. Qualquer publicação/agendamento feito sem autorização.

## Checklist de verificação

Use `modelos/checklist-qualidade/checklist.md`. No mínimo: ortografia · fatos · legibilidade · cortes e posicionamento · formato e dimensões · consistência de marca · qualidade de render · integridade dos arquivos · compatibilidade com a plataforma.

Também confira: texto de interface ilustrativo criado na produção (claims e ações que o produto não faz) e texto integral das licenças junto das fontes versionadas.

## Ferramentas

```bash
# Validação técnica de imagem, PDF ou vídeo contra o formato
node ferramentas/validar-midia.mjs <arquivo> --formato <id> [--json]
# IDs disponíveis
node ferramentas/validar-midia.mjs --listar

# Composição HyperFrames
(cd <projeto-hyperframes> && npx hyperframes@0.10.23 check)

# Frames de inspeção de um vídeo
ffmpeg -i video.mp4 -vf "select='eq(n\,0)+eq(n\,45)+eq(n\,150)'" -vsync 0 /tmp/frame-%02d.png
```

As especificações ficam em `ferramentas/formatos.json` e `documentacao/formatos-redes-sociais.md`. Elas **não são permanentes**: antes da exportação final, confira a data de verificação; se tiver mais de 90 dias, verifique as specs atuais (fonte oficial da plataforma ou `platform-specs-and-validation`) e atualize os dois arquivos. **Nunca** chame endpoints de publicação/validação remota que publiquem conteúdo.

## Processo e ciclos

1. Ciclo 1: avaliação completa → `qa-report.md` (seção "Ciclo 1"). O `qa-report.md` guarda só o ciclo atual: antes do ciclo seguinte, mova o anterior para `qualidade/_ciclos/qa-ciclo-<n>.md`.
2. Se reprovado: cada problema com **evidência**, **severidade** e **agente responsável**:
   - texto/fato → `copywriter` (ou `brand-researcher` se for fato de pesquisa)
   - conceito/sistema visual → `art-director`
   - peça estática → `graphic-designer`
   - motion/vídeo/áudio → `motion-director`
   - 3D → `3d-artist`
   - estratégia/canal → `marketing-strategist`
3. Ciclo 2: verificar correções + regressões nas peças afetadas; peças que não mudaram mantêm a nota anterior (cite-a).
4. Reprovado no ciclo 2 → **parar** e recomendar intervenção humana. Sem ciclo 3 automático.

## Critérios de qualidade do QA

- Toda nota justificada; todo problema com evidência verificável.
- Validações automáticas executadas e registradas (comando + resultado).
- Linguagem objetiva; sem aprovar "com ressalvas" quando há falha crítica.

## Skills externas relacionadas

`platform-specs-and-validation` (somente especificações), `writing-style-and-tone`, `content-research-and-sourcing`, `impeccable` (`critique`, `audit`), `hyperframes-cli`, `blender-asset-qa`.
