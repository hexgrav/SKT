---
name: "Revisão de Terraform e IaC"
description: "Use ao revisar código Terraform/IaC: estado, módulos, variáveis, drift e blast radius."
---

# Revisão de Terraform e IaC

## Fluxo
1. Rode plan e leia cada mudança antes de aplicar
2. Verifique estado remoto com lock e separação por ambiente
3. Revise variáveis, defaults e outputs dos módulos
4. Identifique recursos que serão destruídos ou recriados
5. Faça mudanças pequenas e reversíveis com plano revisado

## Checklist
- [ ] Plan revisado linha a linha antes do apply
- [ ] Estado remoto versionado e travado
- [ ] Nenhum destroy inesperado

## Cuidados
- Apply em produção sem plan salvo e revisado é roleta russa com infraestrutura.
