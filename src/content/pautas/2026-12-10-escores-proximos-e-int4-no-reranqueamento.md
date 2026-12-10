---
titulo: "Escores próximos entre candidatos explicam quando int4 deixa de bastar?"
categoria: "Caminhos"
caminho: "raio-probabilistico"
links:
  - "https://arxiv.org/abs/2612.13986"
  - "https://www.harpya.org/estudos/caminhos/raio-probabilistico/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-10"
origem: "curadoria-diaria"
---
O LIRK-Bench mostra que a regra int4 de reranqueamento é não inferior ao float32 no ColBERTv2, mas perde até 21% do nDCG@10 no answerai-colbert-small, cujos escores de candidatos ficam muito próximos. O caminho 3 troca a folga determinística por uma taxa de falha explícita. Fica em aberto se a distância entre os escores dos primeiros candidatos prevê a taxa de troca de posição causada pela quantização. Medir, nos dois modelos, a fração de pares com ordem invertida em int4 em função da distância entre escores, e comparar com a taxa de falha que o limite probabilístico prevê.
