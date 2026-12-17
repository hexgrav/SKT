---
name: "Revisão de Config YAML"
description: "Use ao revisar configs YAML: indentação, anchors, permissões, defaults e segurança."
---

# Revisão de Config YAML

## Fluxo
1. Confira indentação, listas e strings especiais (sim, não, números com zero)
2. Evite anchors e merge keys que escondem comportamento
3. Verifique defaults e diferenças entre ambientes
4. Procure segredos e credenciais embutidos
5. Valide com parser e rode um teste real da configuração

## Checklist
- [ ] YAML valida no parser
- [ ] Sem segredos no arquivo
- [ ] Comportamento de defaults revisado

## Cuidados
- YAML é traiçoeiro: sim e 8.20 viram booleanos e números; cite strings ambíguas com aspas.
