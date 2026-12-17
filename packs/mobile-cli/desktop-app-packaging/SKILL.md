---
name: "Empacotamento de App Desktop"
description: "Use ao empacotar app desktop: instaladores, assinatura de código, atualizações e versões."
---

# Empacotamento de App Desktop

## Fluxo
1. Escolha formato e instalador por sistema alvo (MSI, EXE, DMG, AppImage)
2. Configure assinatura de código e notarização para evitar alertas
3. Defina mecanismo de atualização com canais e rollback
4. Inclua atalhos, desinstalador e arquivos de exemplo
5. Teste instalação, atualização e desinstalação em máquina limpa

## Checklist
- [ ] Instalador assinado e testado em máquina limpa
- [ ] Atualização preserva dados
- [ ] Rollback possível

## Cuidados
- Não assinar o instalador gera alerta de segurança que derruba adoção; assine antes de distribuir.
