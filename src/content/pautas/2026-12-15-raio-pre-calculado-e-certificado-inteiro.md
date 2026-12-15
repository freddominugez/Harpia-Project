---
titulo: "Um raio pré-calculado por item fecha o certificado só com os 4 bits altos?"
categoria: "Caminhos"
caminho: "certificado-inteiro"
links:
  - "https://arxiv.org/abs/2606.03225"
  - "https://www.harpya.org/estudos/caminhos/certificado-inteiro/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-15"
origem: "curadoria-diaria"
---
O HRNN trata a busca de vizinhos reversos e guarda, para cada vetor, a distância ao seu k-ésimo vizinho, de modo que a verificação compara a consulta com um limiar já conhecido. O caminho 1 usa um limiar que só aparece durante a varredura, a k-ésima melhor pontuação já vista. Fica em aberto se um limiar fixo por item permite decidir mais candidatos só com os 4 bits altos. Medir, na mesma tabela int8, a fração de itens decididos na primeira leitura e os bytes lidos, com limiar fixo por item e com limiar corrente.
