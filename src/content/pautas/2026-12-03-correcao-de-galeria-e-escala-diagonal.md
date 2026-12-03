---
titulo: "Correção dobrada nos vetores da galeria preserva o ganho da escala diagonal?"
categoria: "Caminhos"
caminho: "escala-diagonal"
links:
  - "https://arxiv.org/abs/2612.03666"
  - "https://www.harpya.org/estudos/caminhos/escala-diagonal/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-03"
origem: "curadoria-diaria"
---
O RGCC soma um resíduo de posto baixo à consulta e dobra offline correções nos vetores da galeria, sem mudar a dimensão nem o índice estático, e relata ganho de R@1 em recuperação composta de imagens. O caminho 2 também reescreve a tabela de forma fixa, com centralização e escala por coluna, e mede a fração de sobreviventes do certificado. Fica em aberto se uma correção aprendida por item altera as faixas por coluna e desfaz parte da redução de candidatos. Medir sobreviventes e erro de ranqueamento com e sem a correção dobrada, antes e depois da escala diagonal.
