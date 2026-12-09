---
titulo: "A semelhança CKA entre camadas indica onde o atalho linear do caminho 9 perde menos?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://arxiv.org/abs/2612.11737"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-09"
origem: "curadoria-diaria"
---
O artigo mede, no BERT-base, a deformação entre camadas vizinhas por CKA, a informação acessível por sondas lineares e o posto efetivo, e mostra que a deformação geométrica não acompanha a perda de informação. O caminho 9 troca as camadas finais do encoder por um mapa linear, e fica em aberto se a CKA entre a camada de corte e a saída prevê o erro desse atalho. Medir, no MiniLM, a CKA e o posto efetivo das camadas 3 a 5 contra a saída e comparar com o nDCG@10 obtido com o atalho em cada ponto de corte.
