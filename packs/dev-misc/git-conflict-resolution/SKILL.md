---
name: "Resolução de Conflitos Git"
description: "Use ao resolver conflitos de merge ou rebase: estratégia, validação e comunicação."
---

# Resolução de Conflitos Git

## Fluxo
1. Entenda o contexto dos dois lados antes de editar
2. Escolha a estratégia: aceitar um lado, mesclar manualmente ou reimplementar
3. Resolva por partes pequenas, rodando testes e lint a cada bloco
4. Verifique se não sobrou marcador de conflito e se imports e tipos compilam
5. Avise o time quando o conflito tiver decisão de negócio

## Checklist
- [ ] Build e testes passam após resolver
- [ ] Nenhum marcador ou código morto sobrando
- [ ] Decisão de negócio comunicada

## Cuidados
- Não use 'ours' ou 'theirs' em bloco em conflito de arquivo grande; você apaga mudança legítima.
