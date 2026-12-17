---
name: "Versionamento SemVer"
description: "Use ao definir versão de pacote ou serviço: SemVer, pré-releases, tags e política de compatibilidade."
---

# Versionamento SemVer

## Fluxo
1. Declare a política: MAJOR para quebrar, MINOR para adicionar, PATCH para corrigir
2. Use pré-releases (alpha, beta, rc) para versões instáveis
3. Marque tags assinadas e sincronizadas com o changelog
4. Defina quando o 0.x congela a API e como tratar breaking change
5. Automatize bump e publicação a partir do histórico

## Checklist
- [ ] Política de compatibilidade documentada
- [ ] Tags e changelog consistentes
- [ ] Bump automatizado sem erros

## Cuidados
- É fácil quebrar compatibilidade e chamar de patch; revise exemplos de uso reais antes.
