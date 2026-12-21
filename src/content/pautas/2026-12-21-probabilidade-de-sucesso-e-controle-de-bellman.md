---
titulo: "A probabilidade de sucesso por ação serve como estado do controle de Bellman?"
categoria: "Caminhos"
caminho: "controle-bellman"
links:
  - "https://arxiv.org/abs/2612.29495"
  - "https://www.harpya.org/estudos/caminhos/controle-bellman/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-21"
origem: "curadoria-diaria"
---
O TTS-Route estima a probabilidade de sucesso de cada ação e escolhe modelo e estratégia por consulta com uma seleção lagrangiana sob orçamento médio de computação. O caminho 7 escreve a decisão de continuar ou parar como problema de Bellman, com custo e risco de erro. Fica em aberto se esse sinal por consulta reduz o custo esperado também na busca vetorial, que o artigo não avalia. Medir o custo e a taxa de erro da política com o sinal, com o sinal embaralhado entre consultas e com orçamento fixo.
