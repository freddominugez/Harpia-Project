---
titulo: "Atenção de Born em fluxo residual complexo ajuda os pesos de fase {±1, ±i}?"
categoria: "Caminhos"
caminho: "pesos-de-fase"
links:
  - "https://arxiv.org/abs/2612.02459"
  - "https://www.harpya.org/estudos/caminhos/pesos-de-fase/"
status: "proposta"
discussao_url: ""
proposta_em: "2026-12-03"
origem: "curadoria-diaria"
---
O artigo usa consultas e chaves complexas com pesos de atenção |⟨Q,K⟩|², o que dá um núcleo finito exato, decodificação com estado constante e, em escala pequena, empate com softmax a 1 mil tokens quando todo o fluxo residual é complexo. O caminho 10 compara pesos complexos de 2 bits com pesos reais de 2 bits no mesmo orçamento, mas mantém a atenção em softmax. Fica em aberto se um modelo inteiramente complexo, com pesos em {±1, ±i} e atenção de Born, perde menos que a versão real ao quantizar. Medir perplexidade e memória por token nas duas versões, com a mesma contagem de bits e mais de uma semente.
