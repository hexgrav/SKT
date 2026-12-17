---
name: "Rotas no Frontend"
description: "Use ao projetar rotas e navegação de SPA/MPA: layouts, guards, deep links e página 404."
---

# Rotas no Frontend

## Fluxo
1. Mapeie telas e hierarquia de layouts aninhados
2. Defina URLs legíveis e compartilháveis para filtros e abas
3. Decida guards de autenticação e permissão por rota
4. Trate rotas inexistentes, sem permissão e estado de loading
5. Verifique deep link, voltar e restauração de scroll

## Checklist
- [ ] URL de qualquer tela relevante é compartilhável
- [ ] Rotas protegidas redirecionam com retorno
- [ ] 404 e erro de carregamento amigáveis

## Cuidados
- Guards assíncronos sem estado de loading piscam a tela protegida antes do redirecionamento.
