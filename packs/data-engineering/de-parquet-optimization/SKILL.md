---
name: Otimização de Arquivos Analíticos
description: Use ao otimizar Parquet/Delta/Iceberg: tamanho, compactação, partições.
---

# Otimização de Arquivos Analíticos

## Quando usar
Use quando a tarefa envolver otimização de arquivos analíticos.

## Passos
1. Meça tamanho de arquivos e small files.
2. Aplique compaction/optimize.
3. Ajuste particionamento e clustering.
4. Escolha compressão adequada.
5. Valide ganho de leitura/custo.

## Entregável
Plano de otimização com métricas antes/depois.

## Armadilhas
- Pular validação.
- Ignorar custo/risco operacional.
- Não documentar decisão.
