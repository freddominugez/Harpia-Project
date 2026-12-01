---
titulo: "Quantizar para preservar produto interno muda a alocação de bits por coluna?"
categoria: "Caminhos"
caminho: "bits-por-coluna"
links:
  - "https://arxiv.org/abs/2606.00289"
  - "https://www.harpya.org/estudos/caminhos/bits-por-coluna/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-01"
origem: "curadoria-diaria"
---
O artigo formula objetivos de quantização que preservam produtos internos com vetores não vistos, em vez de minimizar só o erro quadrático médio, e liga esses objetivos à quantização estocástica adaptativa (ASQ), com algoritmos exatos e aproximados. O caminho 6 também escolhe a precisão pelo efeito no produto interno, mas por coluna e com limite determinístico. Fica em aberto se os níveis adaptativos do artigo servem de base de comparação para a alocação do caminho 6. Medir o erro de recuperação no mesmo orçamento de bits com bits uniformes, com bits por coluna e com os níveis adaptativos do artigo.
