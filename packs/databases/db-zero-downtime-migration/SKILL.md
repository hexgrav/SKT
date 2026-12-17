---
name: Migração Zero-Downtime
description: Use para migrar banco/versão sem indisponibilidade perceptível.
---

# Migração Zero-Downtime

## Quando usar
Use quando a tarefa envolver migração zero-downtime no contexto de databases.

## Passos
1. Avalie compatibilidade e riscos.
2. Configure réplica/dual-write conforme caso.
3. Sincronize e valide consistência.
4. Faça cutover com janela curta e rollback.
5. Monitore pós-cutover.

## Entregável
Runbook de migração com validação e rollback.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
