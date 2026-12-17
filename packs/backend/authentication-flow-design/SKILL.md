---
name: "Fluxo de Autenticação"
description: "Use ao implementar autenticação: senha, sessão, tokens, MFA, recuperação e renovação."
---

# Fluxo de Autenticação

## Fluxo
1. Escolha método: sessão em cookie ou token e justifique ameaças
2. Implemente cadastro, login, recuperação e verificação de e-mail
3. Adicione MFA opcional ou obrigatório onde faz sentido
4. Defina expiração curta e rotação de refresh tokens
5. Proteja contra enumeração, credential stuffing e força bruta com rate limit

## Checklist
- [ ] Senhas nunca logadas ou transmitidas fora de TLS
- [ ] Recuperação com token de uso único e expiração
- [ ] Revogação de sessão funciona

## Cuidados
- Tokens em localStorage sofrem XSS; prefira cookie httpOnly Secure SameSite.
