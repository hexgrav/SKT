---
name: "Hardening de Servidor Linux"
description: "Use ao endurecer servidor Linux: usuários, SSH, firewall, atualizações, serviços e permissões."
---

# Hardening de Servidor Linux

## Fluxo
1. Atualize o sistema e ative correções de segurança automáticas
2. Desative login direto de root e autenticação por senha no SSH
3. Configure firewall permitindo só portas necessárias
4. Remova serviços e pacotes sem uso e feche portas abertas
5. Revise usuários, sudo, permissões e auditoria de logins

## Checklist
- [ ] SSH só por chave com usuário privilegiado
- [ ] Firewall negando por padrão
- [ ] Nenhum serviço desnecessário escutando

## Cuidados
- Alterar SSH sem testar em outra sessão deixa você trancado fora do servidor.
