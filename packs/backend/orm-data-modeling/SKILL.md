---
name: "Modelagem com ORM"
description: "Use ao modelar dados com ORM: relacionamentos, migrações, carregamento antecipado e consultas."
---

# Modelagem com ORM

## Fluxo
1. Modele entidades e relações mapeando tabelas e chaves corretamente
2. Controle carregamento antecipado e evite N+1
3. Trate migrações como código, versionadas e revisadas
4. Evite lógica de negócio pesada em hooks do ORM
5. Para queries críticas use query builder ou SQL direto

## Checklist
- [ ] Nenhuma consulta em loop
- [ ] Migrações reproduzíveis do zero
- [ ] Queries críticas com plano revisado

## Cuidados
- Lazy loading implícito é a origem mais comum de N+1 em produção.
