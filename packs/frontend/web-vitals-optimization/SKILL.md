---
name: "Otimização de Web Vitals"
description: "Use para diagnosticar e melhorar Core Web Vitals (LCP, INP, CLS) com medição antes e depois."
---

# Otimização de Web Vitals

## Fluxo
1. Meça LCP, INP e CLS em campo antes de mexer
2. Para LCP: priorize imagem/hero, preload, CDN e cache
3. Para INP: divida tarefas longas e reduza JS de terceiros
4. Para CLS: defina dimensões de mídia e evite inserções no topo
5. Compare antes e depois com dados reais de campo

## Checklist
- [ ] Métricas base medidas e registradas
- [ ] Nenhum recurso de terceiro bloqueando renderização
- [ ] Melhoria comprovada em campo, não só no Lab

## Cuidados
- Otimizar só no Lighthouse esconde problemas reais de campo; use CrUX ou RUM.
