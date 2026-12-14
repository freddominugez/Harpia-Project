---
titulo: "Ajustar o ganho depois do código soma com a escala diagonal do caminho 2?"
categoria: "Caminhos"
caminho: "escala-diagonal"
links:
  - "https://arxiv.org/abs/2612.17676"
  - "https://www.harpya.org/estudos/caminhos/escala-diagonal/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-14"
origem: "curadoria-diaria"
---
O artigo mostra que os ganhos escalares usados em quantização de embeddings pertencem a uma família de um parâmetro, que o código ótimo não depende desse parâmetro e que fixar o código e ajustar só o ganho fica à frente do OSQ do Lucene em recall@10 com 2 bits nos 16 conjuntos do VIBE. O caminho 2 reescala cada coluna; o ganho atua em cada vetor. Fica em aberto se os dois ajustes são independentes ou se um absorve o outro. Medir o recall na tabela do ensaio com escala diagonal sozinha, ganho ajustado sozinho e os dois juntos, no mesmo orçamento de bits.
