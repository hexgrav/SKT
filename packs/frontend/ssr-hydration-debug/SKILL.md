---
name: "Debug de SSR e Hidratação"
description: "Use ao depurar SSR/hidratação: mismatch, dados iniciais, cookies e diferenças servidor/cliente."
---

# Debug de SSR e Hidratação

## Fluxo
1. Leia o erro de mismatch e compare o HTML do servidor com o DOM do cliente
2. Procure fontes de não determinismo: datas, random, locale, viewport
3. Garanta que dados iniciais hidratem iguais (estado serializado, cookies)
4. Verifique HTML inválido (tags aninhadas, conteúdo de hydration)
5. Rode em modo dev e reproduza com JS desligado quando possível

## Checklist
- [ ] Zero warnings de hydration em produção
- [ ] Dados iniciais idênticos em servidor e cliente
- [ ] HTML válido segundo o validador

## Cuidados
- Usar window ou Date no render quebra SSR; mova para efeitos ou passe do servidor.
