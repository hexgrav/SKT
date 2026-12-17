---
name: "Padrões de Código do Time"
description: "Use ao definir padrões de código do time: linters, formatter, regras e revisão."
---

# Padrões de Código do Time

## Fluxo
1. Escolha formatter e linter da linguagem e versione as configurações
2. Defina regras de estilo e nome e leve as importantes para erro
3. Configure pre-commit e CI para aplicar automaticamente
4. Documente convenções que a máquina não verifica (estrutura e revisão)
5. Revise as regras periodicamente com o time

## Checklist
- [ ] CI falha em violação de lint
- [ ] Regras em arquivo versionado, sem debate manual
- [ ] Guia curto de convenções humanas

## Cuidados
- Não discuta estilo que o formatter resolve; automatize e foque revisões em desenho.
