---
titulo: "A norma das linhas da tabela cresce com a frequência dos itens recuperados?"
categoria: "Caminhos"
caminho: "escala-diagonal"
links:
  - "https://arxiv.org/abs/2612.08068"
  - "https://www.harpya.org/estudos/caminhos/escala-diagonal/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-08"
origem: "curadoria-diaria"
---
O artigo dá condições suficientes para que, em modelos de duas torres treinados com InfoNCE, a norma do embedding de um item cresça com a frequência dele, o que faz o produto interno favorecer itens populares. O caminho 2 reescala colunas, não linhas, e não mediu a relação entre norma por linha e frequência de recuperação. Fica em aberto se a tabela usada nos testes tem esse acoplamento e se ele afeta quem sobrevive ao certificado. Medir a correlação entre norma da linha e frequência no top-10, antes e depois da escala diagonal.
