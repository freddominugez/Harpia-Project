---
titulo: "O certificado único deve contar também o número de vetores por item?"
categoria: "Caminhos"
caminho: "certificado-bits-dimensoes"
links:
  - "https://arxiv.org/abs/2612.23342"
  - "https://www.harpya.org/estudos/caminhos/certificado-bits-dimensoes/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-16"
origem: "curadoria-diaria"
---
Em recuperação multivetor, os autores comparam compressores com os mesmos bytes por página e relatam que mais centroides com 1 a 2 bits por dimensão superam menos centroides em bf16 em todos os orçamentos até 4 KB. O caminho 4 soma o resíduo de bits e a cauda de dimensões, mas não o erro de juntar vetores em um centroide. Fica em aberto se esse terceiro termo cabe no mesmo limite sem deixá-lo frouxo demais para excluir candidatos. Medir, em bytes iguais, o nDCG@5, a folga do limite e a fração excluída para combinações de número de centroides e bits.
