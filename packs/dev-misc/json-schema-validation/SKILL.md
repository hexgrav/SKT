---
name: "Validação com JSON Schema"
description: "Use ao validar e documentar JSON com schema: tipos, obrigatoriedade, formatos e versionamento."
---

# Validação com JSON Schema

## Fluxo
1. Defina a estrutura e os tipos dos campos e o que é obrigatório
2. Use enums, padrões, formatos e limites de tamanho e quantidade
3. Referencie subesquemas em vez de duplicar
4. Versione o schema e valide exemplos reais
5. Integre a validação na borda e nos testes

## Checklist
- [ ] Todo payload real valida contra o schema
- [ ] Mensagens de erro apontam o caminho do campo
- [ ] Schema versionado e publicado

## Cuidados
- Schema permissivo demais não protege; feche additionalProperties quando o contrato for rígido.
