---
name: Backup e Restore de Banco
description: Use ao definir backup de banco: política, PITR, criptografia e teste.
---

# Backup e Restore de Banco

## Quando usar
Use quando a tarefa envolver backup e restore de banco no contexto de databases.

## Passos
1. Defina RPO/RTO por base.
2. Configure backup full/incremental e retenção.
3. Habilite PITR/WAL/binlog.
4. Criptografe e restrinja acesso.
5. Teste restore regularmente.

## Entregável
Política de backup com evidência de restore.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
