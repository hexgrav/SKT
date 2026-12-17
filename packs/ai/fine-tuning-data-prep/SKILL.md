---
name: "Dados para Fine-tuning"
description: "Use ao preparar dados para fine-tuning: formato, limpeza, deduplicação, split e avaliação."
---

# Dados para Fine-tuning

## Fluxo
1. Defina a tarefa e por que fine-tuning vence prompt ou RAG
2. Colete exemplos reais e rotule com rubrica clara
3. Limpe PII, ruído e duplicatas e equilibre classes
4. Forme pares entrada/saída no formato do provedor e separe treino, validação e teste
5. Compare com baseline e avalie no conjunto de teste antes de publicar

## Checklist
- [ ] Baseline registrado antes do treino
- [ ] Dados sem PII e sem vazamento entre splits
- [ ] Avaliação mostra ganho real

## Cuidados
- Fine-tunar para conhecimento que muda rápido envelhece; prefira RAG para fatos.
