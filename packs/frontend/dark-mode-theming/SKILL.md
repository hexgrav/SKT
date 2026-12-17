---
name: "Tema Claro e Escuro"
description: "Use ao implementar tema claro/escuro: tokens, persistência, contraste e imagens."
---

# Tema Claro e Escuro

## Fluxo
1. Troque apenas tokens semânticos entre temas, não cores em componentes
2. Defina estratégia (classe, media query, preferência salva) e previna flash
3. Revise contraste de texto, bordas, sombras e imagens/logos
4. Adapte gráficos, mapas, iframes e imagens
5. Permita alternância manual e respeite prefers-color-scheme

## Checklist
- [ ] Contraste AA/AAA em ambos os temas
- [ ] Nenhum flash branco ao carregar a página
- [ ] Imagens e gráficos legíveis no escuro

## Cuidados
- Escuro não é inverter cores: superfícies usam cinzas com hierarquia e cor de destaque menos saturada.
