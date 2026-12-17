---
name: "Versionamento de API"
description: "Use ao versionar APIs: URL versus header, depreciação, compatibilidade e janela de migração."
---

# Versionamento de API

## Fluxo
1. Decida entre versão na URL, header ou media type conforme público
2. Aplique SemVer ao contrato público e não versione mudanças compatíveis
3. Marque depreciações com cabeçalhos Sunset e aviso
4. Mantenha janela de coexistência e comunicação aos clientes
5. Documente política de compatibilidade

## Checklist
- [ ] Política de mudança compatível e incompatível escrita
- [ ] Depreciação anunciada antes de remover
- [ ] Clientes antigos ainda testados

## Cuidados
- Versão fora de controle vira suporte eterno; remova com prazo e avisos.
