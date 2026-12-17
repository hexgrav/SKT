---
name: "Extração Estruturada com LLM"
description: "Use ao extrair dados estruturados de texto com LLM: schema, validação, exemplos e fallback."
---

# Extração Estruturada com LLM

## Fluxo
1. Defina o schema de saída com campos, tipos e obrigatoriedade
2. Dê exemplos reais no prompt e regras para campos ausentes
3. Use modo de saída estruturada e valide com schema no código
4. Peça citação de trecho para campos incertos e sinalize baixa confiança
5. Trate falha de validação com retry e fallback manual

## Checklist
- [ ] Saída sempre validada por schema
- [ ] Campos ausentes tratados como nulos explícitos
- [ ] Casos duvidosos sinalizados para revisão

## Cuidados
- Não peça para o modelo inventar campo que não existe no texto; permita nulo.
