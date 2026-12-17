---
name: "Arquitetura de App Mobile"
description: "Use ao estruturar app mobile: navegação, módulos, estado, dados e camada nativa."
---

# Arquitetura de App Mobile

## Fluxo
1. Defina a navegação principal e hierarquia de telas
2. Escolha arquitetura e camadas (UI, estado, dados, serviços)
3. Separe dados remotos, cache local e sincronização
4. Defina integração com recursos nativos e permissões
5. Considere offline, performance e tamanho do app desde o início

## Checklist
- [ ] Camadas com dependências claras
- [ ] Estratégia offline definida
- [ ] Permissões justificadas

## Cuidados
- Regra de negócio na tela acopla tudo; extraia para estado ou serviços.
