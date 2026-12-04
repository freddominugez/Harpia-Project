---
titulo: "A centralização do caminho 2 reduz o viés a candidatos frequentes na busca?"
categoria: "Caminhos"
caminho: "escala-diagonal"
links:
  - "https://arxiv.org/abs/2612.04601"
  - "https://www.harpya.org/estudos/caminhos/escala-diagonal/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-04"
origem: "curadoria-diaria"
---
O artigo mostra que subtrair a média dos embeddings, sem treino, remove boa parte do ganho atribuído ao raciocínio em embedders multimodais, porque um deslocamento comum nos vetores favorece candidatos frequentes em vez dos corretos. O caminho 2 também centraliza a tabela antes de reescalar cada coluna, mas mediu o efeito em sobreviventes do certificado, não em viés de ranqueamento. Fica em aberto quanto do ganho de qualidade da escala diagonal vem só da centralização. Medir recall e a frequência dos itens mais recuperados com tabela original, só centralizada e centralizada com escala por coluna.
