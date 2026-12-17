---
name: "Documentação no Código"
description: "Use ao documentar código: docstrings, comentários de porquê, ADRs leves e links."
---

# Documentação no Código

## Fluxo
1. Documente a interface pública com assinatura, efeitos e exceções
2. Comente o porquê e as decisões não óbvias, não o óbvio
3. Mantenha comentários junto ao código que mudam juntos
4. Registre decisões duradouras em ADR leve e link
5. Evite comentário desatualizado: remova o que o código já diz

## Checklist
- [ ] Comments explicam porquê e não 'o que'
- [ ] Docstrings atualizadas na mudança
- [ ] Nenhum código comentado esquecido

## Cuidados
- Comentário que repete o código desatualiza; se não explica por quê, não escreva.
