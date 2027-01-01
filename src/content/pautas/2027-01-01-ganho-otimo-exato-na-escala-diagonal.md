---
titulo: "O ganho ótimo exato por coluna muda os sobreviventes da escala diagonal?"
categoria: "Caminhos"
caminho: "escala-diagonal"
links:
  - "https://arxiv.org/abs/2612.45115"
  - "https://www.harpya.org/estudos/caminhos/escala-diagonal/"
status: "proposta"
discussao_url: ""
proposta_em: "2027-01-01"
origem: "curadoria-diaria"
---
O artigo mostra como achar, em tempo linear, o ganho que minimiza o erro quadrático de um vetor quantizado num código fixo de níveis, e mede o codificador em grades RaBitQ de vários bits. O caminho 2 escala cada coluna pela faixa máxima, que não é o ganho ótimo para o erro. Fica em aberto se trocar a faixa pelo ganho ótimo exato reduz a fração de sobreviventes do certificado ou só o erro de reconstrução. Medir as duas coisas na mesma tabela int8, com e sem a rotação aleatória.
