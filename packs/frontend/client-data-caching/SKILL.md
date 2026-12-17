---
name: "Cache de Dados no Cliente"
description: "Use ao definir cache de dados no cliente: invalidação, revalidação, optimistic updates e freshness."
---

# Cache de Dados no Cliente

## Fluxo
1. Liste os dados remotos e sua frequência de mudança
2. Escolha chaves de cache estáveis por recurso e parâmetros
3. Defina staleTime, revalidação e invalidação após mutações
4. Aplique atualização otimista só com rollback em erro
5. Evite duplicar estado de servidor e faça prefetch de telas prováveis

## Checklist
- [ ] Mutações invalidam exatamente as chaves afetadas
- [ ] Erros de update otimista revertem a UI
- [ ] Dados não ficam obsoletos ao voltar para a tela

## Cuidados
- Invalidar tudo após cada mutação joga o cache fora e gera cascata de requisições.
