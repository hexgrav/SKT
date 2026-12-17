---
name: "Sincronização Offline Mobile"
description: "Use ao implementar sincronização offline: fila local, conflitos, resolução e indicadores."
---

# Sincronização Offline Mobile

## Fluxo
1. Defina o que precisa funcionar offline e o que pode esperar conexão
2. Armazene dados em banco local com IDs locais e metadados de sync
3. Enfileire mutações offline e envie quando a rede voltar
4. Escolha estratégia de conflito: último a escrever, versão ou mesclagem por campo
5. Mostre estado de sincronização e resolução ao usuário

## Checklist
- [ ] Operações offline reenviam sem duplicar
- [ ] Conflitos tratados com regra explícita
- [ ] Usuário vê o estado de sincronização

## Cuidados
- Sem idempotência no envio, retorno de rede duplica registros; use IDs gerados no cliente.
