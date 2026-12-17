---
name: Tuning de Índices
description: Use ao criar/remover índices com base em queries reais e plano de execução.
---

# Tuning de Índices

## Quando usar
Use quando a tarefa envolver tuning de índices no contexto de databases.

## Passos
1. Capture queries lentas e plano (EXPLAIN).
2. Identifique filtro/ordem/join e seletividade.
3. Proponha índice composto/cobertura.
4. Meça ganho e custo de escrita/espaço.
5. Remova índices redundantes.

## Entregável
Índices propostos com evidência antes/depois.

## Armadilhas
- Agir sem medir o estado atual ou sem dono definido.
- Não registrar premissas, riscos e decisão.
- Prometer resultado sem evidência ou verificação.
