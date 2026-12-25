---
titulo: "Os escores de atenção de uma camada preveem os da seguinte no encoder de busca?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://arxiv.org/abs/2612.40067"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-25"
origem: "curadoria-diaria"
---
O PSA treina preditores pequenos que usam os escores de atenção antes do softmax de uma camada para prever os da camada seguinte, num decodificador de 31B com contexto longo. O caminho 9 supõe que as camadas finais de um encoder pequeno são próximas de um mapa simples a partir das anteriores. Fica em aberto se essa previsibilidade entre camadas vale para um MiniLM de 6 camadas em textos curtos, que o artigo não avalia. Medir o acerto do conjunto de chaves previsto por camada e relacioná-lo com o nDCG@10 do atalho linear nas mesmas camadas.
