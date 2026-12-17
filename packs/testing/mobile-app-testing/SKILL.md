---
name: "Testes de App Mobile"
description: "Use ao testar apps mobile: dispositivos, interrupções, rede, permissões e releases."
---

# Testes de App Mobile

## Fluxo
1. Monte matriz de dispositivos e versões de sistema com base nos dados de uso
2. Teste interrupções: chamada, notificação, rotação, segundo plano
3. Varie rede (lenta, offline, alternância) e permissões negadas
4. Verifique instalador, atualização e downgrade em builds assinados
5. Inclua acessibilidade e tamanhos de tela variados

## Checklist
- [ ] Interrupções e permissões negadas cobertas
- [ ] Comportamento offline testado
- [ ] Instalação e atualização validadas

## Cuidados
- Emulador não reproduz desempenho nem giroscópio; teste em aparelho real os fluxos críticos.
