---
name: "Hooks de Git"
description: "Use ao configurar hooks de Git: lint, testes, mensagens e bloqueio de segredos."
---

# Hooks de Git

## Fluxo
1. Escolha ferramenta de hooks (lefthook, husky, pre-commit) e versione a config
2. No pre-commit rode lint, formatter e detector de segredos nos arquivos alterados
3. No pre-push rode testes de unidade se forem rápidos
4. Valide mensagem de commit e bloqueie push direto para protegidas
5. Permita pular hook de emergência e registre quando foi usado

## Checklist
- [ ] Hooks rodam em segundos e são instalados via script
- [ ] Segredos e lint barram commit
- [ ] Configuração versionada junto ao projeto

## Cuidados
- Hook lento faz o time desligar; deixe o pre-commit rápido e empurre o pesado para CI.
