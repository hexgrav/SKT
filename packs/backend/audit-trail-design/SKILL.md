---
name: "Trilha de Auditoria"
description: "Use ao projetar trilha de auditoria: eventos imutáveis, quem, o quê e quando, retenção e consulta."
---

# Trilha de Auditoria

## Fluxo
1. Liste ações sensíveis que precisam de trilha (quem, o quê, quando, de onde)
2. Grave em log append-only fora do alcance da aplicação
3. Inclua estado antes/depois ou diff resumido sem dados sensíveis
4. Defina retenção legal e consulta por ator ou recurso
5. Restrinja leitura e detecte adulteração

## Checklist
- [ ] Trilha imutável e com retenção definida
- [ ] Consulta por entidade e período funciona
- [ ] Nenhum dado sensível desnecessário gravado

## Cuidados
- Auditoria no banco da própria aplicação pode ser editada pelo próprio app; isole o destino.
