# Pesquisa — Demo — Como funcionam os agentes do estúdio Movix

> Projeto: `2026-001-demo-agents-movix` · Agente: brand-researcher · Data: 2026-12-08
> Tipo: **pesquisa enxuta**. O assunto das peças é o próprio estúdio de agentes deste repositório, então os fatos vêm dos arquivos do repositório (fonte primária, lidos em 2026-12-08). A marca Movix foi registrada em `marca/` nesta mesma data (dados do usuário).
> Etiquetas: `CONFIRMADO` (fato com arquivo de origem) · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)`
> Pesquisa web: **não feita**. Os fatos são internos, e números ou estudos externos não entrariam nas peças (restrição do briefing).

**Abreviações de fonte** (todas no repositório, lidas em 2026-12-08):

| Sigla | Arquivo |
|---|---|
| [CL] | `CLAUDE.md` |
| [AG] | `documentacao/agentes.md` |
| [AR] | `documentacao/arquitetura.md` |
| [OC] | `.claude/skills/orquestracao-criativa/SKILL.md` |
| [QA] | `.claude/skills/controle-de-qualidade/SKILL.md` |
| [a:nome] | `.claude/agents/<camada>/<nome>.md` (ex.: [a:copywriter] = `.claude/agents/criacao/copywriter.md`) |

## Perguntas de pesquisa

1. Quem faz parte da equipe de agentes, e o que cada um faz em linguagem simples?
2. Quais são as etapas, do pedido à entrega, e em que ordem?
3. O que o usuário precisa fazer (e em que momentos ele participa)?
4. Como funciona a revisão de qualidade (nota, ciclos, falhas que reprovam)?
5. Quais garantias o estúdio dá por regra (publicação, dados, versões, licenças)?
6. Como traduzir os termos técnicos para quem não é técnico, e o que **não** pode ser afirmado?

## Empresa e oferta

| Item | Informação | Etiqueta | Fonte (link · data de acesso) |
|---|---|---|---|
| Produto / serviço (assunto das peças) | Um estúdio criativo operado por agentes de IA: uma "agência de marketing e produção criativa operada por agentes", com um Diretor Criativo que coordena especialistas de estratégia, criação, produção e qualidade | CONFIRMADO | [CL] · [AR] · 2026-12-08 |
| Proposta de valor (do estúdio, para as peças) | Você faz o pedido; uma equipe de especialistas cuida das etapas; nada é publicado sem a sua aprovação | Conteúdo: CONFIRMADO ([CL] regra 1 e papel do CD; [OC] etapa 7) · redação: RECOMENDAÇÃO (não aprovada) | Briefing seção 2 · 2026-12-08 |
| Diferenciais (como regras de processo, não como resultados) | Um único ponto de contato; cada tarefa tem um dono; revisão de qualidade com nota mínima; nada publicado sem autorização; fatos etiquetados; versões preservadas; licenças registradas | CONFIRMADO (como regras) | [CL] · [AR] princípios 1–7 · [QA] · 2026-12-08 |
| Marca que assina as peças | Movix — Gestão & Monitoramento Inteligente. Tom: premium, minimalista, tecnológico; controle e autonomia. **Não apresentar como "rastreador"** | CONFIRMADO (usuário, 2026-12-08) | `marca/perfil-da-marca.md` |

### F1 · A equipe (quem são e o que fazem)

Composição: **1 Diretor Criativo + 8 especialistas, em 4 camadas** (Estratégia 2, Criação 2, Produção 3, Qualidade 1). — CONFIRMADO · [CL] tabela "Equipe de especialistas"; [AG]

| Papel (nome técnico) | O que faz, em linguagem simples | Etiqueta | Fonte |
|---|---|---|---|
| Diretor Criativo (`creative-director`) | É o **único contato do usuário**. Entende o pedido, faz as perguntas que faltam, organiza o projeto, decide quem participa, distribui as tarefas, revisa cada resultado contra o pedido e apresenta a entrega para aprovação. É o **único** que aciona os outros agentes | CONFIRMADO | [CL] "Seu papel…"; [a:creative-director]; [AG] regra 1 |
| Pesquisador de marca (`brand-researcher`) | Levanta os fatos: empresa, mercado, concorrentes, referências. Separa o que é confirmado do que é suposição ou está faltando | CONFIRMADO | [CL] tabela; [a:brand-researcher] |
| Estrategista (`marketing-strategist`) | Define objetivo, público, mensagem principal, canais, chamada para ação e como medir o resultado | CONFIRMADO | [CL] tabela; [a:marketing-strategist] |
| Redator (`copywriter`) | Escreve títulos, legendas, textos de carrossel e roteiros, no tom da marca | CONFIRMADO | [CL] tabela; [a:copywriter] |
| Diretor de arte (`art-director`) | Define como a peça vai parecer: conceito visual, cores, fontes, composição, estilo de movimento | CONFIRMADO | [CL] tabela; [a:art-director] |
| Designer gráfico (`graphic-designer`) | Monta as peças estáticas (posts, carrosséis, banners) e as exporta no tamanho certo de cada rede | CONFIRMADO | [CL] tabela; [a:graphic-designer] |
| Diretor de motion (`motion-director`) | Faz vídeos e animações: roteiro visual cena a cena (storyboard), animação, som e versão final | CONFIRMADO | [CL] tabela; [a:motion-director] |
| Artista 3D (`3d-artist`) | Cria objetos e cenas em 3D quando a peça precisa (só quando precisa) | CONFIRMADO | [CL] tabela; [a:3d-artist]; [OC] etapa 4 ("não force Blender") |
| Revisor de qualidade (`creative-qa`) | Confere tudo antes da entrega, dá nota, aponta o que corrigir e quem corrige. **Avalia, mas não conserta** | CONFIRMADO | [CL] tabela; [a:creative-qa]; [AG] regra 4 |

Fatos complementares:

| Fato | Etiqueta | Fonte |
|---|---|---|
| Nem todo pedido usa todos os especialistas: o Diretor Criativo decide quem participa e quais habilidades usar | CONFIRMADO | [CL] papel do CD, item 4; [OC] etapa 4 (tabela de roteamento) |
| Especialistas não acionam outros especialistas; só o Diretor Criativo aciona ("um orquestrador, sem cadeias") | CONFIRMADO | [AR] princípio 1; [AG] regra 1 |
| Cada tipo de trabalho tem um único dono; cada especialista escreve apenas nos próprios arquivos | CONFIRMADO | [AR] princípio 2; [AG] regra 2; [CL] regra 9 |
| Conflito entre especialistas (ex.: texto não cabe no layout): o especialista relata, o Diretor Criativo decide | CONFIRMADO | [AG] regra 3 |
| Alguns trabalhos rodam ao mesmo tempo: texto e visual em paralelo; design e motion em paralelo; o 3D vem antes do motion que depende dele | CONFIRMADO | [AG] regra 5; [AR] pipeline |
| Existem 5 agentes auxiliares de uma ferramenta de design (Impeccable) usados internamente; **não fazem parte da equipe** apresentada nas peças | CONFIRMADO | [AG] parágrafo após a tabela |

### F2 · As 7 etapas

Sequência: **1 Briefing → 2 Pesquisa e estratégia → 3 Criação → 4 Plano de produção → 5 Produção → 6 QA (até 2 ciclos) → 7 Entrega**. — CONFIRMADO · [OC] "Etapas"; [AR] "Pipeline"

| # | Etapa (nome técnico) | Em linguagem simples | Quem | Fonte |
|---|---|---|---|---|
| 1 | Briefing | Entender o pedido: objetivo, público, canal, formato, prazo. Perguntas só sobre o que falta (até 3 por rodada) | Diretor Criativo + usuário | [OC] etapa 1; [CL] item 2 |
| 2 | Pesquisa e estratégia | Levantar os fatos e decidir a mensagem, o público e o canal | Pesquisador → Estrategista | [OC] etapa 2; [AR]; [AG] regra 5 |
| 3 | Desenvolvimento criativo | Escrever os textos e definir o visual, em paralelo, depois harmonizar | Redator ∥ Diretor de arte | [OC] etapa 3 |
| 4 | Plano de produção | Decidir quem produz o quê, com quais ferramentas, formatos e tamanhos | Diretor Criativo | [OC] etapa 4 |
| 5 | Produção | Fazer as peças (posts, carrosséis, vídeos, 3D), sempre com arquivo editável | Designer ∥ Motion (← 3D, se houver) | [OC] etapa 5; [AR] princípio 5 |
| 6 | QA (revisão de qualidade) | Conferir tudo, dar nota e mandar corrigir quando necessário | Revisor de qualidade → especialistas → Revisor | [OC] etapa 6; [QA] |
| 7 | Entrega | Apresentar as peças aprovadas no QA, com resumo, arquivos e pendências, e pedir a aprovação do usuário | Diretor Criativo + usuário | [OC] etapa 7 |

Observação de consistência: [OC] etapa 2 diz "acione **em paralelo** brand-researcher e, **depois que a pesquisa existir**, marketing-strategist", o que se contradiz no próprio texto. [AG] regra 5 e [AR] dizem "pesquisa → estratégia em sequência". **Para as peças, usar sequência** (pesquisa, depois estratégia). — HIPÓTESE sobre a intenção do texto (sinalizar ao Creative Director)

### F3 · O papel do usuário

| Momento | O que o usuário faz | Etiqueta | Fonte |
|---|---|---|---|
| Início | **Faz o pedido**, em linguagem comum, ao Diretor Criativo (o único com quem conversa) | CONFIRMADO | [CL] papel do CD, item 1; [a:creative-director] |
| Briefing | **Responde a perguntas**: no máximo 3 por rodada, só sobre o que falta e bloqueia, com opções sugeridas | CONFIRMADO | [CL] papel do CD, item 2; [OC] etapa 1, passo 3 |
| Briefing | Se não souber responder, tudo bem: a informação vira "pendente" ou uma suposição explícita, e o trabalho segue | CONFIRMADO | [OC] etapa 1, passo 3 |
| Impasse de qualidade | Se as peças forem reprovadas 2 vezes na revisão, o estúdio **para e pede a decisão do usuário** | CONFIRMADO | [OC] etapa 6; [QA] "Processo e ciclos" item 4; [CL] "Qualidade" |
| Fim | **Aprova** (ou pede ajustes) na entrega final | CONFIRMADO | [OC] etapa 7, passo 4; [AR] princípio 7 ("Humano no fim") |
| Depois da aprovação | **Publicar é outro pedido**, explícito e separado. Aprovar não publica | CONFIRMADO | [OC] etapa 7, passo 4; [CL] regra 1 |

### F4 · Revisão de qualidade (QA)

| Fato | Etiqueta | Fonte |
|---|---|---|
| QA é obrigatório antes de qualquer entrega | CONFIRMADO | [CL] "Qualidade"; [QA] "Quando usar" |
| Nota de 0 a 100 em 6 critérios: aderência ao pedido 25 · identidade da marca 20 · qualidade visual 20 · comunicação 15 · técnica 15 · adequação à rede 5 | CONFIRMADO | [QA] "Rubrica" |
| Aprovação exige **nota ≥ 85 e nenhuma falha crítica** | CONFIRMADO | [QA]; [CL]; [OC] etapa 6 |
| Falha crítica reprova **mesmo com nota alta**. São 10, entre elas: informação falsa ou não confirmada como fato; erro de português em título, CTA ou nome da marca; tamanho errado ou arquivo corrompido; texto essencial cortado; asset sem licença; cópia de concorrente; credencial exposta; entregável faltando; dado de demonstração sem marcação; publicação sem autorização | CONFIRMADO | [QA] "Falhas críticas" |
| O revisor aponta cada problema com evidência, gravidade e o especialista responsável; quem fez a peça corrige | CONFIRMADO | [QA] "Processo e ciclos" item 2; [a:creative-qa] |
| O revisor não tem permissão de editar as peças (só escreve o relatório) | CONFIRMADO | [a:creative-qa] "Limites"; [AG] tabela ("sem Edit") |
| **No máximo 2 ciclos automáticos de correção** por etapa; reprovou no 2º, para e chama o humano. Não existe 3º ciclo automático | CONFIRMADO | [QA] item 4; [OC] etapa 6; [CL] "Qualidade" |
| Há verificação automática de tamanho e formato dos arquivos contra as especificações de cada rede | CONFIRMADO | [QA] "Ferramentas"; [CL] "Ferramentas e validação" |

### F5 · Garantias (regras invioláveis)

Formular sempre como **regra do estúdio**, não como garantia de resultado (ver "O que NÃO afirmar").

| Garantia | Etiqueta | Fonte |
|---|---|---|
| **Nada é publicado, agendado ou enviado** a redes sociais sem autorização explícita do usuário na conversa; mesmo aprovado, publicar exige pedido separado | CONFIRMADO | [CL] regra 1; [OC] etapa 7; [a:creative-director] |
| **Não inventa dados** da empresa, cases, depoimentos, clientes, números ou estatísticas. O que falta vira "pendente"; suposição é marcada como suposição; sugestão criativa é marcada como "não aprovada" | CONFIRMADO | [CL] regra 2; [AR] princípio 6 |
| Dados de demonstração sempre marcados como tal | CONFIRMADO | [CL] regra 3 |
| **Não copia** campanhas, layouts ou textos de concorrentes; referências só inspiram | CONFIRMADO | [CL] regra 4 |
| **Licenças**: não usa fonte, imagem, áudio, vídeo, modelo 3D ou template sem licença verificada; registra origem e licença de cada item | CONFIRMADO | [CL] regra 5 |
| Credenciais nunca escritas em arquivos | CONFIRMADO | [CL] regra 6 |
| **Versões preservadas**: nunca sobrescreve originais nem entregas anteriores; cria v01, v02… | CONFIRMADO | [CL] regra 7 |
| Decisões relevantes registradas no histórico do projeto | CONFIRMADO | [CL] regra 8 |
| Não instala ferramentas sem explicar e pedir autorização | CONFIRMADO | [CL] regra 10 |
| O andamento fica salvo em arquivo: a conversa pode se perder sem perder o projeto | CONFIRMADO | [AR] princípio 4; [OC] "Estado do projeto" |
| Arquivos editáveis sempre (o resultado final é derivado deles), o que permite, por exemplo, trocar o nome em texto pelo logo quando ele existir | Arquivos editáveis: CONFIRMADO ([AR] princípio 5; [OC] etapa 5) · exemplo do logo: HIPÓTESE | — |
| Se uma ferramenta necessária não estiver disponível (ex.: o programa de 3D), o especialista para e avisa, sem simular resultado | CONFIRMADO | [a:3d-artist] "Processo" item 1 |

## Tradução para leigos

Tudo nesta seção é **RECOMENDAÇÃO (não aprovada)**: proposta de linguagem para o redator e o diretor de arte. A metáfora-mãe recomendada é **"uma agência criativa completa, com um diretor que é seu único contato"**, que é literalmente como o repositório se descreve ([CL]: "agência de marketing e produção criativa operada por agentes").

| Termo técnico | Explicação simples | Metáfora do dia a dia | Etiqueta |
|---|---|---|---|
| Agente / subagente | Um especialista da equipe, com uma função só | Cada profissional de uma agência: o redator escreve, o designer desenha, o revisor confere | RECOMENDAÇÃO (não aprovada) |
| Diretor Criativo (orquestrador) | Quem recebe o pedido e coordena a equipe | O maestro: não toca todos os instrumentos, mas decide quem entra e quando. Alternativa: o gerente de projeto que é seu único contato | RECOMENDAÇÃO (não aprovada) |
| Orquestração | A coordenação: quem faz o quê, em que ordem, e quem trabalha ao mesmo tempo | Uma cozinha de restaurante: o chef distribui os pratos, cada cozinheiro cuida da sua parte, e nada sai sem passar pelo chef | RECOMENDAÇÃO (não aprovada) |
| Skill | O manual de procedimentos que o especialista segue para fazer seu trabalho no padrão do estúdio | A receita da casa, ou o manual de boas práticas de cada profissão | RECOMENDAÇÃO (não aprovada) |
| Pipeline (as 7 etapas) | O caminho fixo do pedido até a entrega | A obra de uma casa: projeto, fundação, estrutura, acabamento, vistoria, entrega das chaves. Alternativa: linha de montagem | RECOMENDAÇÃO (não aprovada) |
| QA (controle de qualidade) | A revisão final, com nota mínima e itens que reprovam na hora | A vistoria antes da entrega das chaves, ou a inspeção de qualidade de uma fábrica: quem inspeciona aponta, quem fez conserta | RECOMENDAÇÃO (não aprovada) |
| Falha crítica | Um erro que reprova a peça mesmo que o resto esteja ótimo | Uma prova com questão eliminatória | RECOMENDAÇÃO (não aprovada) |
| Ciclo de correção (até 2) | Até duas voltas de ajuste automático; depois, a decisão volta para você | Duas tentativas de conserto antes de chamar o dono para decidir | RECOMENDAÇÃO (não aprovada) |
| Estado do projeto (`estado.md`) | O registro de onde o projeto está, quem fez o quê e o que falta | O diário de obra, ou o prontuário: qualquer pessoa retoma de onde parou. Ligação com a marca Movix: um painel que mostra onde tudo está (controle) | RECOMENDAÇÃO (não aprovada) |
| Briefing | A conversa inicial para entender o pedido | A conversa com o arquiteto antes do projeto | RECOMENDAÇÃO (não aprovada) |
| Etiquetas (CONFIRMADO, HIPÓTESE, PENDENTE…) | Cada informação recebe um selo dizendo se é fato, suposição ou se está faltando | Carimbos num documento: "conferido", "a confirmar", "falta" | RECOMENDAÇÃO (não aprovada) |
| Versões (v01, v02) | Toda mudança vira uma nova versão; a anterior é guardada | "Salvar como" em vez de "salvar por cima" | RECOMENDAÇÃO (não aprovada) |

Ponte com a marca (RECOMENDAÇÃO, não aprovada): a essência da Movix é **controle e autonomia** (`marca/perfil-da-marca.md`). A peça pode refletir isso dizendo que **o usuário fica no controle**: pede, responde e aprova, e nada sai sem ele. A ponte deve ficar no tom, sem misturar o estúdio com o produto de monitoramento veicular e sem usar a palavra "rastreador".

Nomes dos papéis nas peças (RECOMENDAÇÃO, não aprovada): usar nomes em português ("Diretor Criativo", "Pesquisador", "Estrategista", "Redator", "Diretor de arte", "Designer", "Motion", "Artista 3D", "Revisor de qualidade") e, se fizer sentido, o nome técnico em inglês como detalhe secundário.

Jargão a evitar nas peças (briefing, seção 5): subagente, skill, YAML, frontmatter, HyperFrames, Blender, pipeline, Playwright, GSAP, `estado.md`, nomes de pastas e comandos.

## O que NÃO afirmar

Nenhuma destas afirmações tem base nos arquivos do repositório. Usar qualquer uma é **falha crítica 1** do QA ([QA]).

1. **Tempo economizado** ("em minutos", "10x mais rápido", "entrega no mesmo dia").
2. **Custo ou economia** ("custa menos que uma agência", "reduz custos em X%").
3. **Volume** ("X peças por dia", "produção ilimitada").
4. **Que funciona sozinho, sem humano** ("100% autônomo", "você não precisa fazer nada"). O usuário pede, responde e aprova, e é chamado em caso de impasse ([OC] etapas 1, 6, 7). Cuidado: [AR] princípio 7 fala em "produção autônoma"; nas peças, usar "a equipe produz e você aprova".
5. **Que publica ou agenda sozinho.** É o contrário: publicar exige pedido explícito e separado ([CL] regra 1).
6. **Que substitui pessoas** (designers, agências, equipe de marketing).
7. **Qualidade ou acerto garantidos** ("zero erros", "nunca erra", "nunca inventa"). O correto é falar em regra e processo: "a equipe é instruída a não inventar e marca o que falta"; "tudo passa por revisão com nota mínima de 85".
8. **Resultados de desempenho** (engajamento, alcance, vendas, leads) ou cases e clientes que usam o estúdio.
9. **Números de testes internos** (ex.: notas de QA de projetos anteriores em `documentacao/relatorio-final.md`). São testes do próprio estúdio, não prova de resultado.
10. **Que todos os 9 agentes trabalham em todo pedido.** O Diretor Criativo escolhe quem participa ([CL] item 4).
11. **Que os agentes "aprendem", "lembram de você" ou "pensam como humanos".** Nada disso está descrito nos arquivos.
12. **Contagens técnicas sem contexto** (ex.: "14 agentes" contando arquivos, ou o número de skills externas). Não são falsas, mas confundem; a equipe apresentada é 1 + 8 ([CL]).
13. **Que a Movix é um "rastreador"**, ou misturar o estúdio com promessas do produto de monitoramento veicular (regra da marca, `marca/perfil-da-marca.md`).
14. **Exemplo de pedido como caso real.** Se houver exemplo nas peças, identificar como ilustrativo e sem promessa de resultado (briefing, seção 5).

## Mercado e contexto

| Achado | Etiqueta | Fonte |
|---|---|---|
| Não se aplica nesta pesquisa enxuta. A peça explica um processo interno; dados de mercado não entrariam nas peças (restrição do briefing) | — | Briefing seção 5 |

## Concorrentes (dados públicos)

| Concorrente | Posicionamento | Pilares / formatos observados | Tom | Fonte |
|---|---|---|---|---|
| Não se aplica. Peça institucional sobre processo interno; nenhum concorrente foi pedido | — | — | — | — |

## Referências (inspiração — não reproduzir)

| Referência | O que aproveitar | Link | Licença / uso |
|---|---|---|---|
| Apple | Direção estética premium, minimalista, muito espaço (leitura: HIPÓTESE) | Não fornecido (marca citada pelo usuário) | Só inspiração; não copiar |
| Tesla | Sensação de produto tecnológico, controle (leitura: HIPÓTESE) | Não fornecido | Só inspiração; não copiar |
| Linear | Interface limpa, precisão, animações suaves (leitura: HIPÓTESE) | Não fornecido | Só inspiração; não copiar |

Fonte das referências: usuário, 2026-12-08 (`marca/brandbook/02-identidade-visual.md`).

## Lacunas críticas

Nenhuma lacuna bloqueia a criação: os fatos sobre os agentes estão completos no repositório. Pontos de atenção:

- **Logo, arquivos da Lufga e licença do Iconsax**: PENDENTES. Não bloqueiam (há o nome em texto, a substituta e os ícones próprios), mas limitam a identidade visual (`marca/brandbook/00-indice-e-status.md`).
- **Inter Display** (substituta provisória da Lufga): os arquivos **não estão no repositório**. Os únicos arquivos de Inter disponíveis são `Inter-400.woff2` e `Inter-700.woff2`, na pasta de fontes de um preset do HyperFrames. A licença OFL da família Inter está verificada, mas o art-director precisa obter e versionar o corte Display, ou decidir usar Inter.
- **Contradição de texto em [OC] etapa 2** ("em paralelo" × "depois"): as peças devem mostrar pesquisa → estratégia em sequência, como em [AG] e [AR].
- **Prazo**: PENDENTE (briefing).

## Perguntas para o usuário (máx. 5, priorizadas)

1. **Como chamar o estúdio nas peças?** Opções: "estúdio de agentes da Movix" / "AI Creative Studio" (nome usado em `CLAUDE.md`) / outro nome.
2. **Podemos citar a tecnologia por trás** (o assistente de IA e o fornecedor que o estúdio usa)? Ou as peças ficam só no conceito de "equipe de agentes de IA", sem nomear fornecedores? Recomendação: não nomear, por ser jargão e envolver marca de terceiros.
3. **Qual tagline da Movix assina as peças**, se alguma: "Seu veículo, seu controle. Nossa tecnologia.", "Seu carro. Seu controle. Sempre." ou nenhuma (porque as peças falam do estúdio, não do produto)?
4. **Podemos mostrar um exemplo de pedido ilustrativo** (ex.: "Quero um carrossel sobre X"), identificado como exemplo? Se sim, há um tema preferido?
5. **Prazo** para a entrega do carrossel e do motion?
