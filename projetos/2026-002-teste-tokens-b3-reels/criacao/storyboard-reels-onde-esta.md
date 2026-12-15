# Storyboard — reels-onde-esta (v01)

> **[DADOS DE DEMONSTRAÇÃO]** · Projeto: `2026-002-teste-tokens-b3-reels` · Agente: motion-director · 2026-12-15
> Duração: 15,0 s · 1080×1920 · 30 fps · Trilha: nenhuma (faixa AAC de silêncio) · Conceito "O ponto da pergunta" · Status: RECOMENDAÇÃO (não aprovada)
> Fonte: `producao/arquivos-fonte/motion/reels-onde-esta/` · Ferramenta: HyperFrames + GSAP (2D/2.5D; Blender não se justifica)

| Cena | Tempo (s) | Visual / elementos | Técnica e curva | Texto (literal) |
|---|---|---|---|---|
| 1 | 0,0–3,3 | Pergunta branca 104 px; ponto teal do "?" (16 px) já no lugar no quadro 0 | "Onde está" no quadro 0; demais palavras 0,0–0,6 (0,12 s cada, passo 0,16; opacidade + y 24 + blur 6→0). Sai para cima 3,0–3,3 (power3.in) | Onde está / o seu carro / agora? |
| 2 | 3,3–5,85 | O ponto fica sozinho (3,3–3,6), se solta e cai 3,6–5,9 (y power2.in, x sine.inOut até o eixo 540) | Palavras de 3,6 a 4,1; "você." só às 4,7 (o ponto já saiu da linha de base). Sai 5,85 | A resposta / está com você. |
| 3 | 5,5–8,3 | Celular sobe da base 5,5–6,4 (expo.out, 1040 px). Pouso 5,9 no centro da tela (540, 1080), acompanhando o fim da subida; cresce a 120 px 6,0–6,6 (expo.out); glifo do carro 6,35 | Texto entra 6,15; sai 8,0 | Na palma da mão. |
| 4 | 8,0–10,9 | Ruas (5 curvas, traço 6 px) se desenham 8,0–9,5 (sine.inOut); cartão branco sem texto sobe 9,4 (expo.out); aproximação 1→1,04 8,0–11,0 (power2.inOut) em torno do marcador | Texto entra 8,35 (80 px: "Sem complicação." passa de 696 px a 88 px); sai 10,6 | Sem adivinhar. / Sem complicação. |
| 5a | 10,9–12,7 | Celular parado e resolvido | Entra 10,9; sai 12,4 | Seu carro. / Seu controle. / Sempre. |
| 5b | 12,7–15,0 | Logo `logo-preto.png` 600 px, topo y 600 (12,7); CTA 56 px topo y 752 (12,93); celular parado | expo.out; tudo parado a partir de ~13,5 s (1,5 s de fecho) | Conheça o Movix Track |

**Capa (quadro dedicado, `capa.html`):** pergunta 120 px em y 636–1003; ponto teal 18 px solto 80 px abaixo do lugar do ponto do "?"; logo 360 px topo y 1300. Tudo em y 400–1520 (recorte 3:4 = y 240–1680). Sem celular.

## Notas

- Zona segura: texto em x 192–888, y ≤ 820 (CTA); marcador em y ≤ 1145; cartão branco (decorativo, sem texto) em y 1168–1271 com a aproximação de 4%, ou seja, até ~23 px além de y 1248. Eixo x 540 em tudo.
- Desvios de tempo vs. brief (≤ 0,3 s): cena 2 termina 5,85 e a cena 3 entra 6,15 (o texto 2 precisava de leitura e o ponto não pode cruzar "você."); 5a 10,9–12,4 e fecho 12,7 (o CTA precisa de ≥ 2 s na tela, aviso do `check`).
- Leitura curta (HIPÓTESE de risco para o QA): cena 2 com a frase completa ~1,1 s; 5a ~0,7 s (a fórmula pede 2,0 s; os tempos de `copy.md` não comportam com entrada palavra a palavra).
- Sincronia sonora: nenhuma (sem trilha). Se houver trilha licenciada, um toque suave no pouso (5,9 s).
