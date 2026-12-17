---
name: "Estado no Frontend"
description: "Use ao escolher e estruturar estado em apps frontend: local, global, servidor, cache e URL."
---

# Estado no Frontend

## Fluxo
1. Classifique cada estado: local, compartilhado, servidor, URL ou formulário
2. Mantenha estado de servidor em cache dedicado (query client), não em store global
3. Use a URL para filtros, abas e paginação compartilhável
4. Derive o máximo possível e evite estado duplicado
5. Defina onde cada estado morre (ao sair da tela, reload etc.)

## Checklist
- [ ] Nenhum dado de servidor copiado em store global
- [ ] Filtros e abas sobrevivem a reload pela URL
- [ ] Lista clara do que é fonte de verdade

## Cuidados
- Store global para tudo acopla telas e causa bugs de sincronização; comece local e promova só quando necessário.
