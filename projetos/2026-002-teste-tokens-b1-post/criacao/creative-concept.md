# Conceito criativo — teste-tokens-b1-post

> **[DADOS DE DEMONSTRAÇÃO]**: projeto de teste (linha de base da medição de economia de tokens, briefing B1). Nada é publicado.
> Projeto: `2026-002-teste-tokens-b1-post` · Agente: art-director (copy em paralelo com o copywriter) · Data: 2026-12-14
> Status: **RECOMENDAÇÃO (não aprovada)**. Base CONFIRMADA: mensagem B1, cores, Inter, JetBrains Mono, logotipo PNG, direção "premium, minimalista, tecnológica", anti-referência "empresa de rastreamento".
> Fontes: `briefing/briefing.md` (BR) · `estrategia/research.md` (RS) · `estrategia/strategy.md` (ST) · `marca/brandbook/02-identidade-visual.md` (IV) · `marca/perfil-da-marca.md` (PM)

## Territórios avaliados

| Território | Ideia (1 frase) | Adjetivos | Referência de mundo | Decisão |
|---|---|---|---|---|
| A — "Antes, agora, depois" | As três funções são três **tempos** do seu veículo, desenhados como três traços numa só tela: o histórico é o que passou (traço pontilhado), a localização é o agora (um ponto), a rota é o que vem (linha contínua). A tela sai da borda inferior do post, como se estivesse na mão de quem olha. | preciso, sereno, tátil | Cartografia editorial e interfaces de produto de precisão (legenda de mapa, desenho técnico limpo); aparelho como objeto premium sobre fundo escuro | **Escolhido** |
| B — "Três camadas, um lugar" | Três cartões translúcidos (localização, histórico, rotas) flutuam e se encaixam numa única tela, num diagrama de sobreposição. | sistemático, arquitetônico, frio | Diagramas de produto em camadas ("exploded view") e apresentações de software | Descartado |

**Por que A.** A mensagem é de posse e controle (ST: "promessa de controle e posse, não de vigilância"). O território A traduz "num só app" sem diagrama: os três traços **convivem numa única tela**, e a leitura "passado, presente, próximo passo" dá às três funções um sentido humano, não técnico (BR: sem descrever funcionamento). O enquadramento da tela saindo pela borda inferior expressa "na palma da mão" **sem desenhar mão**, um clichê que o estúdio evita. O território B fica mais próximo de uma apresentação de software (menos premium) e transforma as funções em módulos, que é o que a estratégia quer evitar ("listar funções vira lista técnica", ST Riscos).

## Conceito escolhido

- **Nome do conceito:** Antes, agora, depois.
- **Ideia:** o seu veículo cabe numa tela que você segura, e nela os três tempos dele (por onde passou, onde está, para onde vai) aparecem juntos, como três traços simples.
- **Headline-mãe:** `[HEADLINE — copywriter, ver criacao/copy.md]`. Requisito visual: no máximo 2 linhas a 92 px (≈ 40 caracteres com espaços). Precisa carregar "na palma da mão" ou equivalente aprovado (BR §2).
- **Narrativa** (leitura de cima para baixo, em ~3 s):
  1. **Início:** assinatura Movix Track e headline (a promessa).
  2. **Tensão:** subtítulo nomeia as três coisas que normalmente ficam espalhadas.
  3. **Resolução:** a tela única, segurada, com os três traços, e a legenda de três rótulos ao lado, que usa **os mesmos símbolos** da tela. O CTA fecha.
- **Como imagem e texto trabalham juntos:** os três rótulos (localização, histórico, rotas) são a **legenda do mapa** da tela. Cada rótulo tem o símbolo idêntico ao traço correspondente na interface (ponto, pontilhado, linha contínua com destino). O texto não descreve a tela, ele a **decodifica**. Sem setas nem linhas de chamada: a correspondência é por forma e cor.
- **Por que é da marca e memorável:** é uma imagem de autonomia (essência: controle, autonomia, tecnologia, PM), sem radar, satélite, pin vermelho, sirene ou cadeado (IV, Do/Don't). O código "pontilhado = passou, ponto = agora, linha = vai" é simples o bastante para virar assinatura gráfica reutilizável em peças futuras (RECOMENDAÇÃO (não aprovada)).
- **CTA:** "Saiba mais no link da bio" (CONFIRMADO, BR). Texto + seta própria; sem forma de botão (não é clicável no feed).

## Regras do conceito

- A interface é **ILUSTRATIVA**: formas abstratas, sem textos de interface, sem horário, sem endereços, sem nomes de ruas, sem números, sem velocidades e sem mapa real. O post traz a nota "Interface ilustrativa" (BR §5; RS Guardrails).
- O aparelho é genérico: retângulo arredondado próprio, sem entalhe, sem "ilha", sem botões laterais, sem câmera e sem logotipo de fabricante (não sugerir Apple nem outra marca de aparelho).
- Nada de mão, rosto, carro fotografado ou carro desenhado. O veículo é representado só pelo **ponto** (localização), o que mantém o foco no controle e não no objeto.
- Comandos e bloqueio/desbloqueio ficam fora da peça (ST: recorte de 3 funções).

## Desdobramento por peça

| Peça | Como o conceito aparece | Formato de execução | Ferramenta |
|---|---|---|---|
| Post "Na palma da mão" (`instagram-feed-retrato`, 1080×1350) | Headline + subtítulo no topo; à direita, a tela ilustrativa saindo pela base com os três traços; à esquerda, a legenda de três rótulos com os mesmos símbolos; CTA e nota de interface ilustrativa na base | PNG 1080×1350 | HTML/CSS + SVG inline próprio, exportado com Playwright (skill `design-grafico`). Sem 3D: peça estática simples, o 3D não acrescenta ao conceito |

## Conceito de movimento (não há vídeo nesta rodada)

- Registro para uso futuro, RECOMENDAÇÃO (não aprovada): os traços se desenham na ordem do tempo, pontilhado (passou), ponto (agora), linha (vai). Ritmo: calmo, preciso, contínuo. Detalhes em `art-direction.md` §8.
