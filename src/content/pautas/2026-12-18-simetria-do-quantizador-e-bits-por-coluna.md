---
titulo: "No cache de chaves, a simetria do quantizador pesa mais que os bits por coluna?"
categoria: "Caminhos"
caminho: "bits-por-coluna"
links:
  - "https://arxiv.org/abs/2612.27635"
  - "https://www.harpya.org/estudos/caminhos/bits-por-coluna/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-18"
origem: "curadoria-diaria"
---
Feng mostra que quantizar as chaves quebra a invariância do RoPE a deslocamentos e gera harmônicos nos logits, com regras de seleção que dependem da simetria do quantizador e não do número de bits; os experimentos ainda são exploratórios e as curvas brutas estão em auditoria. O caminho 6 distribui bits por coluna segundo a sensibilidade. Fica em aberto se uma alocação de bits desigual entre colunas muda esses harmônicos ou se só a troca do referencial de quantização os remove. Medir a amplitude dos dois primeiros harmônicos com bits uniformes, com bits por coluna e com o referencial trocado, no mesmo orçamento de memória.
