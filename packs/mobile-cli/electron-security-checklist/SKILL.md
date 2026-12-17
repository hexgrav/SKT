---
name: "Segurança em Electron"
description: "Use ao revisar segurança de apps Electron: contextIsolation, CSP, IPC, updates e permissões."
---

# Segurança em Electron

## Fluxo
1. Ative contextIsolation e sandbox e desative nodeIntegration no renderer
2. Exponha APIs mínimas via preload e valide entrada no main
3. Aplique CSP restritiva e bloqueie navegação para origens não confiáveis
4. Valide caminhos, protocolos e permissões de sistema no processo principal
5. Mantenha Electron atualizado e assine atualizações

## Checklist
- [ ] Nenhum nó exposto ao renderer
- [ ] IPC com validação de payload
- [ ] Auto-update assinado

## Cuidados
- Um renderer comprometido sem isolamento executa código no seu computador; trate conteúdo remoto como hostil.
