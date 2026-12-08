---
titulo: "A fração de camadas poupadas prevê a velocidade real do atalho do caminho 9?"
categoria: "Caminhos"
caminho: "atalho-entre-camadas"
links:
  - "https://arxiv.org/abs/2612.08211"
  - "https://www.harpya.org/estudos/caminhos/atalho-entre-camadas/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-08"
origem: "curadoria-diaria"
---
O artigo mostra que configurações de salto de camadas com concordância parecida entregam vazões diferentes, e por isso escolhe a configuração pela taxa de tokens por segundo medida, tendo a proporção de camadas puladas como variável principal. O caminho 9 estima o trabalho poupado pela fração (6-ℓ)/6 e já avisa que isso não é a latência total. Fica em aberto o quanto essa fração se afasta do tempo medido ponta a ponta no MiniLM. Medir, para as camadas 3 a 5, o tempo real por lote junto com o nDCG@10 e comparar com a fração estimada.
