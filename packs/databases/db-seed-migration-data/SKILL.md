---
name: Dados de Migração/Seed
description: Use ao preparar dados de seed/migração com validação e reprodutibilidade.
---

# Dados de Migração/Seed

## Quando usar
Use quando a tarefa envolver dados de migração/seed no contexto de databases.

## Passos
1. Defina fonte, mapeamento e transformações.
2. Valide formato, unicidade e integridade.
3. Rode em staging com amostra realista.
4. Torne reexecutável (idempotente).
5. Registre contagens e checksum.

## Entregável
Pacote de migração/seed reexecutável e validado.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
