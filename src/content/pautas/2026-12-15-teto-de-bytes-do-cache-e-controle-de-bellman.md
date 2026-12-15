---
titulo: "O teto de bytes do cache KV serve como custo no controle do caminho 7?"
categoria: "Caminhos"
caminho: "controle-bellman"
links:
  - "https://arxiv.org/abs/2612.19087"
  - "https://www.harpya.org/estudos/caminhos/controle-bellman/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-15"
origem: "curadoria-diaria"
---
O artigo deriva, por um modelo roofline, um teto de bytes de cache KV por token que depende dos parâmetros ativos e do tamanho do contexto, e relata que cinco modelos abertos passam do próprio teto em 128 mil tokens. O caminho 7 escreve o contexto como problema de controle e precisa de um custo por estado. Fica em aberto se esse custo derivado muda a política ótima em relação a um custo proporcional ao número de tokens. Medir a latência por token em vários tamanhos de contexto, com hardware declarado, e comparar as políticas obtidas com os dois custos.
