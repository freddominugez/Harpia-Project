---
titulo: "Ler camadas intermediárias sem treino basta para dispensar o mapa linear?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://arxiv.org/abs/2612.29933"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-21"
origem: "curadoria-diaria"
---
O TRIM recupera a partir de camadas intermediárias de um LLM sem treino e, com saída antecipada, retém 91,6% do nDCG@10 da profundidade total em sete conjuntos, com redução de 26,8% a 30,5% no tempo de codificação da consulta na configuração cronometrada pelos autores. O caminho 9 propõe um mapa linear ajustado sobre a camada intermediária. Fica em aberto se o mapa ajustado supera a leitura por atenção com calibração geométrica em um encoder pequeno como o MiniLM. Medir nDCG@10 e tempo de codificação nas camadas 3 a 5 com as duas leituras, contra o encoder truncado e o destilado de mesmo custo.
