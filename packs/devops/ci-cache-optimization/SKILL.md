---
name: "Otimização de Cache em CI"
description: "Use ao acelerar pipelines com cache e paralelismo: chaves, invalidação e tempos."
---

# Otimização de Cache em CI

## Fluxo
1. Meça onde o tempo é gasto no pipeline por etapa
2. Configure cache de dependências com chave baseada em lockfile
3. Compartilhe cache entre jobs e ramificações com invalidação correta
4. Paralelize jobs independentes e matriz só onde cumpre
5. Meça antes e depois e documente o ganho

## Checklist
- [ ] Cache restaurando com hit alto e sem corrupção
- [ ] Pipeline acelerou com prova numérica
- [ ] Nenhum passo lento escondido em um único job

## Cuidados
- Cachear cedo demais esconde erros de lock; invalide sempre que o manifest mudar.
