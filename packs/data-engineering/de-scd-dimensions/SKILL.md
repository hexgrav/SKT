---
name: Dimensões SCD
description: Use ao modelar slowly changing dimensions (tipo 1/2).
---

# Dimensões SCD

## Quando usar
Use quando a tarefa envolver dimensões scd.

## Passos
1. Identifique atributos e tipo de mudança.
2. Escolha SCD 1/2/3 por atributo.
3. Implemente chaves surrogate e vigência.
4. Trate late arriving data.
5. Valide histórico.

## Entregável
Modelo dimensional SCD com queries de exemplo.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
