---
titulo: "Guardar os valores extremos à parte muda a conta de bits por coluna do caminho 6?"
categoria: "Caminhos"
caminho: "bits-por-coluna"
links:
  - "https://arxiv.org/abs/2612.11732"
  - "https://www.harpya.org/estudos/caminhos/bits-por-coluna/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-09"
origem: "curadoria-diaria"
---
O ResRound reduz o erro do treino em NVFP4 separando os valores extremos das ativações num resíduo esparso em BF16 e arredondando os pesos conforme as ativações. O caminho 6 distribui bits entre colunas segundo a sensibilidade, sem separar extremos. Fica em aberto se tirar os poucos valores extremos de cada coluna antes de quantizar reduz o número de bits que a regra de sensibilidade atribui. Medir, na tabela de embeddings, o erro por byte das duas variantes, com e sem resíduo esparso, no mesmo orçamento total.
