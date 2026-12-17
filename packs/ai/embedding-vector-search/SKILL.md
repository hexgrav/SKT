---
name: "Busca Vetorial e Embeddings"
description: "Use ao implementar busca vetorial: escolha de embeddings, índice, métricas e atualização."
---

# Busca Vetorial e Embeddings

## Fluxo
1. Escolha o modelo de embedding adequado ao idioma e domínio
2. Normalize vetores e escolha métrica de similaridade
3. Escolha índice apropriado à escala (HNSW, IVF) e meça recall
4. Versione o modelo junto ao índice, pois trocar exige reindexar
5. Defina atualização incremental e monitore qualidade com consultas reais

## Checklist
- [ ] Recall medido em consultas reais
- [ ] Modelo e índice versionados juntos
- [ ] Reindexação planejada

## Cuidados
- Trocar o modelo de embeddings sem reindexar devolve resultados sem sentido; trate como migração.
