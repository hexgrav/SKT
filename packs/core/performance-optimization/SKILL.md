---
name: performance-optimization
description: Otimiza performance com medição antes e depois. Use para lentidão, alto custo, N+1, renderização lenta, bundle grande ou uso excessivo de recursos.
---

# Performance Optimization

## Regra de ouro
Meça antes de otimizar. Otimize o gargalo, não o palpite.

## Fluxo
1. **Definir métrica**: latência p50/p95, tempo de resposta, CPU, memória, queries, FPS, LCP/INP/CLS, tamanho de bundle.
2. **Medir baseline**: reproduza cenário realista e registre números.
3. **Localizar gargalo**: profiler, traces, query plan, logs, network waterfall, flamegraph.
4. **Aplicar correção mínima**: uma hipótese por vez.
5. **Medir novamente**: compare com baseline; verifique regressões funcionais.

## Padrões comuns
- **Backend**: eliminar N+1, índices adequados, paginação, cache com invalidação clara, evitar trabalho síncrono desnecessário.
- **Frontend**: reduzir re-render, virtualizar listas grandes, code splitting, otimizar imagens/fonts, memoização só com evidência.
- **Geral**: evitar I/O redundante, batching, paralelismo seguro, algoritmos/estruturas adequadas.

## Checklist
- [ ] Baseline registrado.
- [ ] Gargalo identificado com evidência.
- [ ] Otimização focada no gargalo.
- [ ] Resultado pós-mudança medido.
- [ ] Sem regressão funcional/correção coberta por teste quando aplicável.
