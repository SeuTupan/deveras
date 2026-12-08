# DESIGN.md — Carlos Veras · Deveras

## 1. Filosofia Visual ("Caderno de Engenharia Editorial")
Este portfólio traduz a interseção entre **Engenharia de Software** e **Matemática Aplicada / Pesquisa Operacional** em um sistema visual tátil, claro e verificável.

- **Norte conceitual:** Em vez da estética genérica de "dark mode roxo com brilho neon", o site parte de **papel técnico quente (`#F4F2EF`)** contrastado com **tinta carbono (`#141417`)** e **vermelho matemático (`#F23B45` / `#B81D2B`)**.
- **Psicologia do Vermelho Matemático:** Usado com disciplina (5–10% da área visual) como tinta de anotação técnica, marcação de revisão, vetor de direção e destaque do **caminho ótimo** em um grafo — nunca como urgência promocional.
- **Símbolo `Y` (Bifurcação de Rota):** Um traço principal que se bifurca para uma nova rota otimizada (ramo direito em vermelho terminando em nó). Representa encontrar um caminho estruturalmente melhor diante de restrições reais.

## 2. Paleta de Cores (Tokens)
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--paper` | `#F4F2EF` | Superfície principal clara (papel arquivístico quente) |
| `--paper-card` | `#FFFFFF` | Cartões arquitetônicos sobre papel com borda `1px solid #DFDCD7` |
| `--ink` | `#141417` | Texto principal e superfícies escuras de contraste (Lab, Footer, Stage 3D) |
| `--ink-muted` | `#52505A` | Texto secundário sobre papel (contraste >= 7:1) |
| `--math-red` | `#F23B45` | Vermelho primário em superfícies escuras, nó `Y` e rota ótima |
| `--math-red-deep` | `#B81D2B` | Vermelho editorial sobre papel claro (WCAG AA/AAA) |
| `--line-light` | `#DFDCD7` | Linhas estruturais e grids matemáticos em modo claro |
| `--line-dark` | `#2B2B31` | Linhas estruturais em superfícies escuras |

## 3. Tipografia (Tríade Editorial)
- **Display & UI Sans:** `Bricolage Grotesque` (tracking negativo `-0.035em` a `-0.05em` em títulos).
- **Editorial Serif Accent:** `Instrument Serif` (itálico em palavras-chave estratégicas como *rota ótima*, *método*, *deveras*).
- **Technical Mono:** `JetBrains Mono` (índices `01 //`, coordenadas, pesos de grafo, custos `∑ w(e)`, metadados).
- **Body Sans:** `Inter` (leitura confortável em parágrafos longos).

## 4. Regras Anti-Slop (`unslop` + `hallmark` + `copywriting`)
1. **Zero telas de carregamento artificiais:** Valor, headline, foto e provas aparecem em `t = 0`.
2. **Zero clichês visuais de IA:** Sem gradientes roxos, sem sombras difusas coloridas, sem selos "Available for work ✨" genéricos.
3. **Zero clichês de copy:** Proibido usar "soluções inovadoras", "transformação digital", "alavancar", "experiências fluidas".
4. **Provas reais verificáveis:** Apenas projetos, formações e contatos reais de Carlos Veras (ARGUS/MPE, HU-UFMA, Porto do Itaqui, UFMA, UFF).
5. **Performance & Acessibilidade:** Three.js leve (`dpr <= 2`), botão explícito de pausar animação e suporte a `prefers-reduced-motion`.
