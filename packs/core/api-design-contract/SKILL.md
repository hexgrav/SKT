---
name: api-design-contract
description: Projeta ou revisa APIs e contratos. Use ao criar/alterar endpoints, schemas, eventos, SDKs ou integrações entre frontend e backend.
---

# API Design / Contract

## Objetivos
Contratos claros, compatíveis, observáveis e seguros.

## Princípios
- **Consistência**: nomes, formatos, paginação, erros e autenticação padronizados.
- **Compatibilidade**: evite breaking changes; versione ou evolua aditivamente.
- **Explícito**: campos obrigatórios/opcionais, defaults, enums, formatos de data/hora, timezone.
- **Falhas úteis**: erros estruturados, códigos estáveis, mensagens acionáveis, sem vazar internals.

## Checklist
- Método/rota semânticos; idempotência onde necessário.
- Validação de input e limites (tamanho, rate, paginação).
- AuthN/AuthZ por recurso/ação.
- Contrato documentado (OpenAPI/schema/examples).
- Casos de erro, vazios, timeout, retry e concorrência.
- Observabilidade: request id, logs estruturados, métricas.

## Ao alterar API existente
- Identifique consumidores.
- Classifique mudança: breaking ou não.
- Forneça migração/depreciação quando necessário.
- Adicione testes de contrato/regressão.
