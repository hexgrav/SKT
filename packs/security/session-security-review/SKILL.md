---
name: "Segurança de Sessões e Cookies"
description: "Use ao revisar sessões e cookies: flags, expiração, revogação, fixação e CSRF."
---

# Segurança de Sessões e Cookies

## Fluxo
1. Revise flags dos cookies: Secure, HttpOnly, SameSite e Path
2. Defina expiração curta e rotação de ID de sessão no login
3. Implemente revogação real: logout, troca de senha, dispositivo extraviado
4. Proteja estados de login contra fixação e CSRF
5. Invalide sessões após alteração de privilégio

## Checklist
- [ ] Cookies com flags corretas
- [ ] Sessão rotacionada no login e revogável
- [ ] Proteção CSRF nas mutações

## Cuidados
- Guardar token em localStorage expõe a XSS; prefira cookie HttpOnly.
