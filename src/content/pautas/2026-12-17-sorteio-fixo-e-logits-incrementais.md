---
titulo: "Com o sorteio fixo, os logits incrementais bastam para certificar o token?"
categoria: "Caminhos"
caminho: "cabeca-de-saida"
links:
  - "https://arxiv.org/abs/2612.25280"
  - "https://www.harpya.org/estudos/caminhos/cabeca-de-saida/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-17"
origem: "curadoria-diaria"
---
Yau, Re e Liang fixam os bits aleatórios da amostragem, o que torna determinística a sequência do modelo alvo, e usam isso para montar o rascunho da decodificação especulativa. O caminho 8 propõe logits incrementais, que dão um valor aproximado antes da conta completa. Fica em aberto se, com o sorteio fixo, a distância entre o primeiro e o segundo candidato supera o erro dos incrementos com frequência suficiente para dispensar a cabeça inteira. Medir, em traços reais e em várias temperaturas, a fração de passos em que o token fica certificado só com os incrementos, e o tempo total com hardware declarado.
