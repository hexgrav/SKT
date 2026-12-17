---
name: "Anonimização de Dados"
description: "Use ao anonimizar e mascarar dados: técnicas, reidentificação, utilidade e testes."
---

# Anonimização de Dados

## Fluxo
1. Classifique os dados identificáveis diretos, indiretos e sensíveis
2. Escolha técnica: remoção, pseudonimização com sal, generalização, agregação
3. Avalie risco de reidentificação por combinação de campos
4. Preserve utilidade analítica necessária e documente
5. Teste com tentativas de reidentificação e revisão de terceiros

## Checklist
- [ ] Identificadores diretos removidos
- [ ] Combinações raras tratadas
- [ ] Risco de reidentificação avaliado

## Cuidados
- Remover só o nome não anonimiza: CEP, data de nascimento e gênero podem reidentificar.
