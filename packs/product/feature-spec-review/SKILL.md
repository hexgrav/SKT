---
name: "Revisão de Spec de Feature"
description: "Use ao revisar uma spec de feature antes do desenvolvimento: clareza, casos de borda, métricas e riscos."
---

# Revisão de Spec de Feature

## Fluxo
1. Verifique se problema e métrica de sucesso estão explícitos
2. Cheque regras de negócio, permissões e casos de borda
3. Procure ambiguidades de estados: loading, erro, vazio e permissão
4. Verifique dependências com outras áreas e planos de dados/migração
5. Aponte riscos e dúvidas antes de estimar

## Checklist
- [ ] Casos de borda e estados cobertos
- [ ] Permissões e impacto em dados revisados
- [ ] Dúvidas bloqueantes registradas

## Cuidados
- Spec repleta de solução e vazia de problema esconde decisões caras; devolva perguntas antes do código.
