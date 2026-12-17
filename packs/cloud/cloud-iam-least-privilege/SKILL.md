---
name: IAM Menor Privilégio
description: Use ao desenhar políticas IAM com menor privilégio e separação de funções.
---

# IAM Menor Privilégio

## Quando usar
Use quando a tarefa envolver iam menor privilégio no contexto de cloud.

## Passos
1. Mapeie identidades, papéis e recursos.
2. Escreva políticas mínimas por tarefa (actions/resources/conditions).
3. Remova curingas e permissões não usadas.
4. Configure MFA e roles assumíveis para acesso humano.
5. Revise com access analyzer/policy simulator.

## Entregável
Políticas/roles revisadas com justificativa e teste.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
