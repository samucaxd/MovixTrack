# Diretrizes de produção

## 1. Organização de arquivos

- Um projeto por campanha: `projetos/AAAA-NNN-slug/` (criar com `node ferramentas/novo-projeto.mjs "<slug>"`).
- Nunca misture materiais de campanhas diferentes. Assets reutilizáveis vão para a biblioteca `producao/` na raiz (com licença registrada).
- Nomes de arquivo: minúsculas, sem acentos, kebab-case, com versão: `<id>-<peca>-<plataforma>-v01.mp4`.
- Versões nunca sobrescrevem: `v01`, `v02`… O QA referencia a versão avaliada.

```
projetos/2026-001-lancamento-solucao-ia/
├── estado.md                 # estado vivo do projeto
├── production-plan.md
├── briefing/briefing.md
├── estrategia/{research,strategy}.md
├── criacao/{copy,creative-concept,art-direction,brief-producao}.md, tokens.css, storyboard-*.md, roteiro-*.md
│   └── _versoes/             # rodadas anteriores (o arquivo principal guarda só a vigente)
├── producao/
│   ├── recursos/             # assets da campanha + LICENCAS.md
│   ├── arquivos-fonte/{design,motion,3d}/
│   └── renderizacoes/        # trabalho (NÃO versionado)
├── qualidade/{qa-report,checklist}.md, _ciclos/   # qa-report.md = ciclo atual
└── entrega/
    ├── finais/               # aprovados pelo QA (versionados)
    ├── legendas/
    └── relatorio-de-entrega.md
```

## 2. O que é versionado

| Versionado | Não versionado (`.gitignore`) |
|---|---|
| Documentos, fontes HTML/CSS, projetos HyperFrames, scripts `bpy`, `.blend` pequenos, finais aprovados, legendas | `node_modules/`, caches, previews, `producao/renderizacoes/` de trabalho, `.blend1`, sequências de frames, `.env`, credenciais |

Arquivos grandes (> 50 MB, ex.: `.blend` com texturas, masters ProRes): use **Git LFS** (`git lfs track "*.blend" "*.mov"`) — ainda não configurado; decidir com a equipe antes de habilitar.

## 3. Licenças

Todo asset de terceiros (fonte, imagem, ícone, áudio, vídeo, modelo 3D, HDRI, template) precisa de linha em `producao/recursos/LICENCAS.md` do projeto: asset · tipo · origem/autor · licença · link · onde é usado. Sem licença verificada → não usar (falha crítica no QA).

## 4. Dados e veracidade

- Etiquetas obrigatórias: `CONFIRMADO` · `HIPÓTESE` · `PENDENTE` · `RECOMENDAÇÃO (não aprovada)` · `APROVADO`.
- Nenhuma estatística, case, cliente, depoimento ou prêmio sem fonte/autorização.
- Dados fictícios só em testes, marcados `[DADOS DE DEMONSTRAÇÃO]` no topo de cada arquivo e visivelmente nas peças.

## 5. Ferramentas por tipo de peça

| Peça | Ferramenta | Por quê |
|---|---|---|
| Post, carrossel, banner, infográfico | HTML/CSS → PNG/PDF (`exportar-design.mjs`) | Fonte editável em texto, export determinístico |
| Motion 2D/2.5D, kinetic type, Reels/TikTok animado | HyperFrames + GSAP | Timeline programática, render MP4 determinístico |
| Produto 3D, materiais, simulação | Blender 5.2+ | Luz e materiais físicos |
| Conversão, loudness, cortes, capas | FFmpeg | Padrão da indústria |

Carrossel tem piso de densidade e riqueza (âncora visual em toda lâmina, navegação, assinatura da marca, apoio com cena concreta): regra em `design-grafico`, campo no `brief-producao.md` e desconto na rubrica do QA.

Não force Blender em peças simples; não force HyperFrames em simulações 3D complexas.

## 6. Padrões técnicos

- Imagens: PNG (sRGB), dimensão exata do formato.
- Vídeo: MP4 H.264 High, yuv420p, 30 fps, AAC 48 kHz, `+faststart`; loudness -14 LUFS, pico ≤ -1 dBTP.
- Fontes carregadas localmente (sem CDN) para export reprodutível, declaradas sem `local()` e acompanhadas do texto integral da licença.
- Texto de interface ilustrativo (telas, e-mails, rascunhos) passa pelo mesmo crivo de claims da copy.
- HyperFrames sempre com `--skip-skills` no `init` e versão fixada (`hyperframes@0.10.23`).

## 7. Segurança

- Credenciais apenas em `.env` (ignorado) ou nos segredos do ambiente; documente só o **nome** da variável.
- Nunca publicar/agendar sem autorização explícita.
- Não instalar dependências globais sem autorização; dependências de produção ficam no projeto.

## 8. Fluxo de revisão humana

O usuário aprova na **entrega final** (`entrega/relatorio-de-entrega.md`). Pedidos de alteração após a entrega abrem nova rodada: o Creative Director registra no `estado.md`, aciona os agentes necessários e repete o QA.
