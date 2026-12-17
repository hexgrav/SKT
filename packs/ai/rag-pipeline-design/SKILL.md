---
name: "Pipeline RAG"
description: "Use ao projetar RAG: ingestão, chunking, metadados, recuperação, reranking e citação."
---

# Pipeline RAG

## Fluxo
1. Defina a pergunta de negócio e as fontes confiáveis que devem responder
2. Escolha ingestão com limpeza, metadados e atualização incremental
3. Ajuste chunking por estrutura do documento (títulos, seções, tamanho)
4. Implemente recuperação híbrida com reranking e filtros por metadado
5. Exija citação da fonte e avalie respostas com dataset próprio

## Checklist
- [ ] Respostas citam a fonte recuperada
- [ ] Atualização do índice reflete mudanças
- [ ] Avaliação com casos sem resposta e perguntas ambíguas

## Cuidados
- Recuperar o trecho errado com o melhor modelo ainda responde errado; invista em busca e chunking.
