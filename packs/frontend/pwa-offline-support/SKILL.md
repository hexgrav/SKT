---
name: "PWA e Modo Offline"
description: "Use ao transformar app web em PWA: manifest, service worker, cache offline e instalação."
---

# PWA e Modo Offline

## Fluxo
1. Crie manifest com nome, ícones, start_url e display corretos
2. Defina estratégia de cache do service worker (pré-cache do shell, runtime para API)
3. Implemente página offline útil e fila de ações pendentes
4. Trate atualização de SW sem travar sessão ativa
5. Teste instalação, offline e retorno à rede em vários navegadores

## Checklist
- [ ] App abre offline com shell e página de aviso
- [ ] Atualização de versão não perde dados
- [ ] Manifest e ícones validados

## Cuidados
- Cache agressivo do service worker prende usuários em versões antigas; planeje versionamento e skipWaiting com cuidado.
