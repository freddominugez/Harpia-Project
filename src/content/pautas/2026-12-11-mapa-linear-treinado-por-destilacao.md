---
titulo: "Ajustar o mapa linear do caminho 9 por destilação reduz a perda frente ao destilado?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://arxiv.org/abs/2612.15818"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-11"
origem: "curadoria-diaria"
---
O artigo comprime o cache KV com codificadores e decodificadores lineares por bloco de 16 camadas, treinados com os pesos do modelo congelados por destilação das saídas e dos estados ocultos, e relata 96,9% da nota no LongBench com compressão de 47x. O caminho 9 ajusta seu mapa linear por mínimos quadrados contra o embedding final e espera que um destilado de mesmo custo vença. Fica em aberto se treinar o mesmo mapa com perda de destilação sobre o embedding final, em vez de mínimos quadrados, fecha parte dessa diferença. Medir nDCG@10 nas camadas 3 a 5 do MiniLM com os dois ajustes, contra o destilado de mesmo custo.
