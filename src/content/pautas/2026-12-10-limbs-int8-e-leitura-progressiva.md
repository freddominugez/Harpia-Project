---
titulo: "Partir cada valor em fatias de 8 bits ajuda a leitura progressiva do caminho 1?"
categoria: "Caminhos"
caminho: "certificado-inteiro"
links:
  - "https://arxiv.org/abs/2612.14014"
  - "https://www.harpya.org/estudos/caminhos/certificado-inteiro/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-10"
origem: "curadoria-diaria"
---
O BitExact LLM decompõe pesos BF16, bit a bit, em três fatias inteiras de 8 bits mais um resíduo esparso e faz as projeções em aritmética inteira, com resultado idêntico entre GPUs e CPUs. O caminho 1 lê primeiro os 4 bits altos de cada linha int8 e só lê os baixos dos candidatos que sobrevivem ao limite. Fica em aberto se a mesma decomposição em fatias, aplicada à tabela guardada em precisão maior, permite um certificado em mais de dois estágios sem perder exatidão. Medir quantos candidatos cada estágio elimina e quantos bytes são lidos por consulta, contra a leitura em dois estágios de 4 bits.
