---
titulo: "TT ou QTT na cabeça de saída, no mesmo orçamento de bytes do int4?"
categoria: "Caminhos"
caminho: "tensor-train-na-cabeca"
links:
  - "https://arxiv.org/abs/2612.39875"
  - "https://www.harpya.org/estudos/caminhos/tensor-train-na-cabeca/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-25"
origem: "curadoria-diaria"
---
Num operador neural para simulação de plasma, a decomposição tensor-train comum ficou mais precisa, enquanto a versão quantizada (QTT) chegou a modelos até 85 vezes menores com erro maior e mais sensível à semente. O artigo não trata vocabulário nem cabeça de saída de modelo de linguagem. Fica em aberto se a mesma troca entre tamanho e erro aparece na matriz de unembedding. Medir perplexidade e custo de reconstrução das linhas para TT, QTT e int4 simples no mesmo número de bytes, com várias sementes.
