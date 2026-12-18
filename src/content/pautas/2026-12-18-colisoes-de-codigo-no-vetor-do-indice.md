---
titulo: "Colisões de código residual também ocorrem no vetor quantizado do índice?"
categoria: "Caminhos"
caminho: "reticulados-e8-leech"
links:
  - "https://arxiv.org/abs/2612.27569"
  - "https://www.harpya.org/estudos/caminhos/reticulados-e8-leech/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-18"
origem: "curadoria-diaria"
---
Fang e coautores mostram que um autoencoder de quantização residual dá o mesmo código a itens diferentes e que separar essas colisões, com livros de código que aprendem com o próprio resíduo, melhora em média 20% o recall@10 estrito em cinco bases públicas. O caminho 5 propõe códigos de reticulado para o vetor guardado no índice. Fica em aberto quantos vetores distintos caem no mesmo ponto do reticulado E8 no orçamento de bits do caminho, em comparação com a quantização residual. Medir a taxa de colisão e o recall@10 nas duas codificações, com o mesmo número de bits por vetor.
