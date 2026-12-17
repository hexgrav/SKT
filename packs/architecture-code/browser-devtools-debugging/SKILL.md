---
name: "Debug com DevTools"
description: "Use ao depurar no navegador: console, network, sources, performance e storage."
---

# Debug com DevTools

## Fluxo
1. Reproduza o problema com DevTools aberto e limpe cache e logs
2. Inspecione console, network (payload, status, timing) e storage
3. Use breakpoints e watch no source e pause em exceções
4. Para lentidão, grave performance e veja long tasks e layout shifts
5. Anote achados: request, erro, arquivo e linha

## Checklist
- [ ] Causa localizada com evidência de rede ou código
- [ ] Correção validada após limpeza
- [ ] Cache e service worker considerados

## Cuidados
- O bug que 'sumiu' com DevTools aberto pode ser cache; teste em janela anônima.
