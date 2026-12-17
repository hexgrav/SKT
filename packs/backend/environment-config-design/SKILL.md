---
name: "Configuração por Ambiente"
description: "Use ao organizar configuração por ambiente: variáveis, defaults, validação no boot e segredos."
---

# Configuração por Ambiente

## Fluxo
1. Liste todas as variáveis necessárias por ambiente e seus defaults seguros
2. Valide a configuração no boot e falhe rápido com mensagem clara
3. Nunca comite segredos
4. use cofre ou env do provedor
5. Separe configuração de comportamento de segredo sensível
6. Documente em .env.example com descrição de cada variável

## Checklist
- [ ] App recusa subir com config inválida
- [ ] .env.example completo e comentado
- [ ] Nenhum segredo no repositório

## Cuidados
- Default inseguro em produção (debug ligado, senha fraca) vira incidente; defaults devem ser seguros.
