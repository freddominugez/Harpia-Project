---
titulo: "Logits por intervalo bastam para certificar o núcleo antes da cabeça inteira?"
categoria: "Caminhos"
caminho: "cabeca-de-saida"
links:
  - "https://arxiv.org/abs/2612.18824"
  - "https://www.harpya.org/estudos/caminhos/cabeca-de-saida/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-14"
origem: "curadoria-diaria"
---
Song e Shah calculam cotas exatas para as probabilidades do amostrador de núcleo quando cada peso de saída só é conhecido por um intervalo, e relatam que o ganho de custo na geração completa em CPU não passou o limite que eles mesmos fixaram. O caminho 8 propõe logits incrementais, que dão justamente um valor aproximado com erro limitado. Fica em aberto se o intervalo dos logits incrementais é estreito o bastante para fechar o núcleo sem recalcular a cabeça. Medir, em traços reais de decodificação, a fração de passos em que o certificado fecha só com os incrementos.
