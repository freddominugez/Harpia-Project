---
titulo: "Um alvo de parada sem gabarito serve para treinar o controle do caminho 7?"
categoria: "Caminhos"
caminho: "controle-bellman"
links:
  - "https://arxiv.org/abs/2612.25461"
  - "https://www.harpya.org/estudos/caminhos/controle-bellman/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-17"
origem: "curadoria-diaria"
---
O SkipStop trata o tamanho do raciocínio como um tempo de parada e o aprende com uma cópia congelada do próprio modelo, que indica onde a resposta deixa de mudar, sem usar gabarito. O caminho 7 também escreve a leitura como parada com custo por passo, mas com custo terminal de erro. Fica em aberto se o ponto em que o resultado parcial deixa de mudar é um bom substituto desse custo na busca, já que um resultado estável pode estar errado. Medir, na mesma tabela, a revocação e o número de grupos abertos da parada por estabilidade contra a parada ótima calculada com o resultado exato e contra o controle embaralhado.
