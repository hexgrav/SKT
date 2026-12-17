---
name: "Guardrails de Saída de LLM"
description: "Use ao validar saídas de LLM: schema, moderação, fallback e limites de ação."
---

# Guardrails de Saída de LLM

## Fluxo
1. Declare schema rígido de saída e valide no código, não só no prompt
2. Limite o que o modelo pode fazer: ferramentas permitidas, listas, orçamento de tokens
3. Filtre conteúdo inseguro e aplique política de PII antes de persistir
4. Tenha fallback para saída inválida: retry com correção e resposta segura
5. Logue rejeições para análise

## Checklist
- [ ] Saída sempre validada por schema no código
- [ ] Modelo sem permissões além do necessário
- [ ] Falha sempre cai em fallback seguro

## Cuidados
- Não confie em instrução do prompt para segurança; a garantia precisa estar no código.
