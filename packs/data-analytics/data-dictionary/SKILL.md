---
name: "Dicionário de Dados"
description: "Use ao documentar dicionário de dados: campos, tipos, origem, regras e donos."
---

# Dicionário de Dados

## Fluxo
1. Liste tabelas e campos com descrição em linguagem de negócio
2. Informe tipo, obrigatoriedade, domínio e exemplo válido
3. Registre origem, transformação e regra de negócio de cada campo
4. Atribua dono e frequência de atualização
5. Vincule ao modelo e mantenha junto às mudanças de schema

## Checklist
- [ ] Campo de uso real tem descrição e dono
- [ ] Exemplos batem com os dados
- [ ] Atualizado na mesma PR do schema

## Cuidados
- Dicionário só com nomes técnicos não explica negócio; descreva o significado e a regra.
