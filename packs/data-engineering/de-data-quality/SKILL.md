---
name: Qualidade de Dados no Pipeline
description: Use ao definir testes de qualidade: frescor, volume, schema, regras.
---

# Qualidade de Dados no Pipeline

## Quando usar
Use quando a tarefa envolver qualidade de dados no pipeline.

## Passos
1. Defina checks (freshness, nulls, unique, ranges).
2. Implemente testes no pipeline (dbt/GE).
3. Bloqueie ou alerte conforme severidade.
4. Registre métricas e histórico.
5. Atribua dono por dataset.

## Entregável
Suite de checks com SLAs e alertas.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
