---
name: "Armazenamento de Senhas"
description: "Use ao armazenar e verificar senhas com segurança: hashing lento, sal, pepper e migração."
---

# Armazenamento de Senhas

## Fluxo
1. Escolha hash lento e atualizado (argon2id, scrypt ou bcrypt com custo adequado)
2. Gere sal único por senha e compare em tempo constante
3. Considere pepper guardado fora do banco
4. Defina política de senha e verificação contra listas vazadas
5. Planeje rehash transparente no login quando os parâmetros mudarem

## Checklist
- [ ] Hash lento com parâmetros atuais
- [ ] Nenhuma senha em texto claro ou log
- [ ] Rehash e migração possíveis

## Cuidados
- Nunca use MD5/SHA simples; aprenda com os vazamentos que mostram senha hash quebrada em massa.
