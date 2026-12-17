---
name: "Internacionalização i18n"
description: "Use ao internacionalizar produto: chaves, pluralização, datas, moedas, RTL e fluxo de tradução."
---

# Internacionalização i18n

## Fluxo
1. Adote chaves semânticas e um catálogo por idioma com fallback
2. Externalize todos os textos, inclusive erros, aria-labels e metadados
3. Trate pluralização, gênero, número e formato por locale com Intl
4. Teste datas, moedas, unidades e layout com texto 30% maior
5. Defina fluxo de tradução e revisão e suporte a RTL se necessário

## Checklist
- [ ] Nenhum texto hardcoded em componentes
- [ ] Pluralização e datas via Intl por locale
- [ ] Layout não quebra com texto longo

## Cuidados
- Concatenar frases traduzidas quebra a gramática; use frases completas com variáveis.
