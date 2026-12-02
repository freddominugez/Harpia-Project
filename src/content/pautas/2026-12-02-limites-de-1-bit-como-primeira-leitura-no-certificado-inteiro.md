---
titulo: "Limites de 1 bit do RaBitQ servem de primeira leitura no certificado inteiro?"
categoria: "Caminhos"
caminho: "certificado-inteiro"
links:
  - "https://arxiv.org/abs/2612.00706"
  - "https://www.harpya.org/estudos/caminhos/certificado-inteiro/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-02"
origem: "curadoria-diaria"
---
O SiftMax compõe limites de produto interno do RaBitQ em limites de MaxSim, avalia primeiro códigos de 1 bit e só refina a similaridade dos candidatos que ainda podem vencer. O caminho 1 segue a mesma lógica de leitura progressiva, mas com os 4 bits altos de cada linha int8 e um limite conservador. Fica em aberto qual primeira leitura descarta mais candidatos com o mesmo número de bytes lidos. Medir a fração de candidatos excluídos e os bytes lidos por consulta com 1 bit do RaBitQ e com 4 bits altos de int8, na mesma base.
