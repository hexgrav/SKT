---
name: "Design de Extensão de Navegador"
description: "Use ao criar extensão de navegador: manifest, permissões mínimas, content scripts e publicação."
---

# Design de Extensão de Navegador

## Fluxo
1. Defina a tarefa única da extensão e o contexto de uso
2. Escolha o manifest e as permissões mínimas necessárias
3. Estruture service worker, content scripts e popup com isolamento
4. Defina UX de ativação, erro e comunicação de permissões
5. Teste em navegadores alvo e prepare página da loja

## Checklist
- [ ] Permissões mínimas justificadas
- [ ] Funciona em restauração de sessão e atualização
- [ ] Política de privacidade escrita

## Cuidados
- Permissão ampla assusta usuários e atrasa revisão; peça o mínimo necessário.
