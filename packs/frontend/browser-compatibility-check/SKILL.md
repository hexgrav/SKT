---
name: "Compatibilidade entre Navegadores"
description: "Use ao avaliar suporte de recursos web e compatibilidade entre navegadores e dispositivos."
---

# Compatibilidade entre Navegadores

## Fluxo
1. Liste navegadores e versões alvo conforme público e analytics
2. Verifique suporte das APIs e CSS usados em tabelas de compatibilidade
3. Defina baseline de features e polyfills ou fallback para o que faltar
4. Teste fluxos críticos nos navegadores alvo
5. Registre limitações conhecidas no README

## Checklist
- [ ] Matriz de suporte documentada
- [ ] Nenhuma feature sem fallback onde há público
- [ ] Testes reais ou em dispositivos na nuvem para casos críticos

## Cuidados
- Confiar só em emulador esconde bugs de Safari/iOS; teste em aparelho real quando houver tráfego.
