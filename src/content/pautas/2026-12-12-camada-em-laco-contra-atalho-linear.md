---
titulo: "Repetir uma camada do encoder em laço compete com o atalho linear do caminho 9?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://www.youtube.com/watch?v=ZRtNxKWro5Y"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-12"
origem: "curadoria-diaria"
---
O vídeo explica transformers em laço, que reusam as mesmas camadas para somar passos de cálculo sem somar parâmetros. O caminho 9 vai no sentido oposto: corta as camadas finais do encoder e põe um mapa linear no lugar para reduzir custo. Fica em aberto se, com o mesmo orçamento de camadas executadas, repetir uma camada intermediária preserva melhor a busca do que o mapa linear. Medir nDCG@10 e tempo por documento no MiniLM com as duas variantes, contra o encoder completo.
