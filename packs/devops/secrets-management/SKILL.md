---
name: "Gestão de Segredos"
description: "Use ao gerir segredos em dev/prod: cofre, rotação, menor privilégio e proibição no repositório."
---

# Gestão de Segredos

## Fluxo
1. Inventarie segredos existentes e onde estão expostos
2. Migre para cofre ou serviço de segredos do provedor
3. Remova segredos do repositório e do histórico e faça rotação
4. Defina permissões de menor privilégio por ambiente
5. Crie rotina de rotação e alerta para segredos vazados

## Checklist
- [ ] Nenhum segredo em código, log ou .env versionado
- [ ] Acesso por menor privilégio
- [ ] Rotação documentada e testada

## Cuidados
- Depois de vazar no Git, o segredo está comprometido mesmo depois de removido; rotacione.
