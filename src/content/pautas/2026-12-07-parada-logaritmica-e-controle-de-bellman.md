---
titulo: "A lei de parada logarítmica vale para a abertura de grupos no controle de Bellman?"
categoria: "Caminhos"
caminho: "controle-bellman"
links:
  - "https://arxiv.org/abs/2612.06454"
  - "https://www.harpya.org/estudos/caminhos/controle-bellman/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-07"
origem: "curadoria-diaria"
---
O artigo prova que, com notas por passo calibradas e independentes dada a resposta, o número médio de passos para decidir com confiança 1-δ cresce como log((1-δ)/δ)/K, em que K é a evidência que cada nota acrescenta, e deriva daí uma regra de parada e uma divisão de orçamento. O caminho 7 escreve a busca como controle com custo por passo e custo terminal de erro, e no regime estatístico supõe uma política de limiar. Fica em aberto se a leitura de cada grupo se comporta como uma nota com evidência K aproximadamente constante e se as hipóteses de independência se sustentam. Medir, na mesma tabela, o número de grupos abertos em função da confiança alvo e verificar se a curva é logarítmica, comparando a regra de parada do artigo com o controle embaralhado.
