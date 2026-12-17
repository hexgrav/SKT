---
name: "Testes de Contrato"
description: "Use ao validar contratos entre consumidor e provedor: pactos, esquemas e CI."
---

# Testes de Contrato

## Fluxo
1. Identifique pares consumidor/provedor e o contrato em uso (OpenAPI, Pact, esquema)
2. Defina as expectativas do consumidor como contrato versionado
3. Rode os termos no provedor e publique o resultado
4. Integre verificação no CI e bloqueie quebra de contrato
5. Versione o contrato junto aos clientes

## Checklist
- [ ] Contrato versionado e verificado na CI
- [ ] Quebra detectada antes do deploy
- [ ] Consumidores reais representados

## Cuidados
- Contrato que o provedor escreve sozinho não protege o consumidor; parta do uso real.
