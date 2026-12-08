# Briefing — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Criado em: 2026-12-08 · Responsável: Creative Director
> Etiquetas: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`

## 1. Solicitação original

> exclui o projeto demo que vc criou e crie um projeto demo chamado "demo-agents-movix" e monte uma publicação e um motion explicando como funciona os agents do repositório e qual é o passo a passo para orquestrar eles. O publico não é tecnico então monte algo intuitivo

## 2. Briefing consolidado

| Campo | Conteúdo | Status |
|---|---|---|
| Objetivo | Explicar de forma intuitiva **como funcionam os agentes** do estúdio criativo da Movix (este repositório) e **o passo a passo para orquestrá-los**: do pedido à aprovação | CONFIRMADO (pedido do usuário) |
| Público | **Não técnico.** Hipótese: sócios, equipe e parceiros da Movix e o público profissional do LinkedIn que quer entender como a Movix produz conteúdo com IA | Não técnico: CONFIRMADO · perfil detalhado: HIPÓTESE |
| Produto / serviço | O "estúdio de agentes" da Movix: uma equipe de agentes de IA especialistas (estratégia, criação, produção, qualidade) coordenada por um Diretor Criativo, que transforma um pedido em peças prontas para aprovação | CONFIRMADO (repositório: `CLAUDE.md`, `documentacao/agentes.md`, skill `orquestracao-criativa`) |
| Mensagem principal | A definir na estratégia. Ponto de partida: "Você faz o pedido; uma equipe de especialistas cuida do resto, e nada é publicado sem a sua aprovação." | RECOMENDAÇÃO (não aprovada) |
| Canal(is) | LinkedIn (carrossel); motion horizontal para LinkedIn, YouTube, site ou apresentações | CONFIRMADO (rodada 1) |
| Formato(s) | Carrossel PDF 4:5 + motion horizontal 16:9 de ~45 s | CONFIRMADO (rodada 1) |
| Prazo | Não informado | PENDENTE |
| Referências | Direção estética da marca: premium, minimalista, tecnológica; referências citadas: Apple, Tesla, Linear (inspiram, não são copiadas) | CONFIRMADO (usuário) |
| Restrições (legais, marca, técnicas) | Ver seção 5 | — |
| Orçamento de mídia / recursos | Não informado; peça orgânica | PENDENTE |

## 3. Entregáveis

| # | Peça | Canal | Formato | Especificação (ID em `ferramentas/formatos.json`) |
|---|---|---|---|---|
| 1 | Carrossel "como funcionam os agentes" (6–8 lâminas) | LinkedIn | PDF 4:5, 1080×1350 | `linkedin-documento-retrato` |
| 2 | Motion explicativo (~45 s) | LinkedIn, YouTube, site, apresentações | MP4 16:9, 1920×1080 | `video-horizontal-1080p` |
| + | Legenda do post do LinkedIn (+ legendas de tela do motion) | LinkedIn | `.txt` / `.srt` | — |

## 4. Perguntas feitas e respostas

| Rodada | Pergunta | Resposta |
|---|---|---|
| 1 | Formato da publicação | Carrossel PDF LinkedIn |
| 1 | Formato e duração do motion | Horizontal 16:9, ~45 s |
| 1 | Como a marca aparece | Usuário enviou os dados da marca Movix (abaixo). Logos enviados logo depois (`movixtrack.zip`, 2026-12-08) |

### Dados de marca enviados pelo usuário (CONFIRMADO, 2026-12-08, texto integral)

> MOVIX — Gestão & Monitoramento Inteligente
>
> Posicionamento: tecnologia aplicada ao controle e monitoramento de veículos, com uma proposta mais premium, moderna e tecnológica — sem parecer uma rastreadora tradicional.
>
> Essência da marca: controle, inteligência, segurança, tecnologia e autonomia.
>
> Taglines que definimos:
>
> "Seu veículo, seu controle. Nossa tecnologia."
> "Seu carro. Seu controle. Sempre."
>
> Arquitetura de marca:
>
> Movix — marca principal.
> Movix Track — solução voltada ao consumidor/rastreamento veicular.
> Movix Fleet — futura frente B2B para gestão de frotas.
>
> Identidade visual:
>
> Azul principal: #0E2D8C
> Azul secundário: #4A7FF3
> Verde/teal de destaque: #2DD4BF
> Tipografia: Lufga para identidade/títulos e Inter para textos/interface.
> JetBrains Mono para elementos técnicos, números e informações de sistema.
> Ícones: Iconsax.
>
> Direção estética: premium, minimalista e tecnológica, com referências de marcas como Apple, Tesla e Linear. Interface limpa, bastante espaço, animações suaves e sensação de produto tecnológico — evitando aquela estética genérica de "empresa de rastreamento".
>
> E o ponto mais importante: a Movix não deve ser apresentada simplesmente como "rastreador". A proposta é vender a sensação de que o proprietário tem o veículo na palma da mão: localização, histórico, rotas, comandos, bloqueio/desbloqueio e gestão em um único lugar.

## 5. Premissas e restrições

- **Linguagem para leigos:** nada de jargão técnico (subagente, skill, YAML, HyperFrames, Blender, pipeline, frontmatter). Explicar com metáforas do dia a dia (ex.: uma equipe de agência com um diretor que distribui o trabalho). Os nomes técnicos podem aparecer só como detalhe secundário, se ajudarem. — RECOMENDAÇÃO (não aprovada)
- **Fatos sobre os agentes vêm do repositório** (`CLAUDE.md`, `documentacao/agentes.md`, `.claude/skills/orquestracao-criativa/SKILL.md`): 1 Diretor Criativo + 8 especialistas em 4 camadas; 7 etapas; QA com nota mínima de 85/100 e até 2 ciclos de correção; nada é publicado sem autorização. Não inventar capacidades, números de tempo/economia ou resultados.
- **Exemplo de pedido** mostrado nas peças (se houver) é ilustrativo e deve ser identificado assim; não pode prometer resultados.
- **Logo:** usar os arquivos oficiais da **Movix Track** em `marca/logotipos/movix-track/` (enviados pelo usuário em 2026-12-08; o nome do arquivo indica a cor do fundo). Não redesenhar nem recolorir. Logo "Movix" sem "Track" e SVG: PENDENTE. — CONFIRMADO
- **Fontes:** Lufga é a fonte de títulos da marca, mas não há arquivo nem licença verificada no repositório → usar substituta licenciada (Inter Display) até o usuário fornecer arquivos e licença. Inter e JetBrains Mono já têm licença verificada. — PENDENTE (Lufga)
- **Ícones:** Iconsax só pode ser usado se a licença for verificada e os arquivos estiverem disponíveis localmente; senão, ícones geométricos próprios. — PENDENTE (verificação)
- **Não posicionar a Movix como "rastreador"** (regra da marca). Estas peças falam do estúdio de agentes, não do produto, mas o tom deve refletir a marca: premium, minimalista, tecnológico, com controle e autonomia.
- **Áudio:** sem trilha licenciada no estúdio → motion pensado para funcionar sem som (texto na tela). — HIPÓTESE
- **Nada é publicado ou agendado** sem autorização explícita.

## 6. Critérios de sucesso

- Uma pessoa sem conhecimento técnico entende, em uma leitura do carrossel ou uma exibição do motion: (1) quem faz parte da equipe de agentes, (2) a ordem das etapas, (3) o que ela precisa fazer (pedir, responder perguntas, aprovar) e (4) que nada sai sem a aprovação dela.
- Peças reconhecíveis como Movix (cores, tipografia de texto, estética premium) mesmo sem logo.
- QA ≥ 85/100, sem falha crítica.
