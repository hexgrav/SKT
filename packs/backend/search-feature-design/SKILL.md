---
name: "Busca e Relevância"
description: "Use ao implementar busca: indexação, relevância, filtros, facetas, sinônimos e fallback."
---

# Busca e Relevância

## Fluxo
1. Defina o que precisa ser buscado, filtrado e ordenado
2. Escolha mecanismo (LIKE, full-text, índice dedicado) pela escala
3. Configure tokenização, idioma, sinônimos e relevância
4. Implemente filtros facetados e estado vazio com sugestões
5. Meça qualidade com consultas reais e testes de relevância

## Checklist
- [ ] Resultados relevantes nas 10 consultas mais comuns
- [ ] Erros de digitação e sinônimos tratados
- [ ] Filtros combináveis sem travar

## Cuidados
- Full-text sem ajuste de relevância devolve lixo; teste consultas reais antes de lançar.
