---
name: "Regressão Visual"
description: "Use ao configurar ou revisar testes de regressão visual: baseline, screenshots, ambientes e revisão."
---

# Regressão Visual

## Fluxo
1. Defina páginas e estados críticos para captura (inclua dark mode se houver)
2. Fixe viewport, fontes, dados e relógio para reduzir ruído
3. Gere baseline e revise o diff manualmente antes de aprovar
4. Ignore regiões dinâmicas (anúncios, datas) via máscaras
5. Rode no CI com ambiente consistente e processo de atualização de baseline

## Checklist
- [ ] Baseline versionado e revisado
- [ ] Ruído de ambiente controlado
- [ ] Diff legível e revisado por humano

## Cuidados
- Aprovar diffs sem olhar transforma o teste em carimbo; revise ou não rode.
