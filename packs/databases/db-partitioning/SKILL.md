---
name: Particionamento de Tabelas
description: Use ao particionar tabelas grandes por tempo/chave para escala e retenção.
---

# Particionamento de Tabelas

## Quando usar
Use quando a tarefa envolver particionamento de tabelas no contexto de databases.

## Passos
1. Identifique tabela grande e padrão de acesso.
2. Escolha chave (range/hash/list).
3. Crie partições e migre dados.
4. Ajuste índices e queries (pruning).
5. Automatize criação/remoção de partições.

## Entregável
Estratégia de particionamento com migração e manutenção.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
