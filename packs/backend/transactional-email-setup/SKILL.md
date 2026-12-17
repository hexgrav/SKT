---
name: "E-mail Transacional"
description: "Use ao configurar e-mail transacional: domínio, autenticação, templates, entregabilidade e bounce."
---

# E-mail Transacional

## Fluxo
1. Autentique domínio com SPF, DKIM e DMARC em subdomínio próprio
2. Separe e-mail transacional do marketing (domínio ou subdomínio)
3. Use templates com texto alternativo e links rastreáveis que funcionem
4. Trate bounce, reclamação e unsubscribe
5. Monitore entregabilidade e reputação

## Checklist
- [ ] SPF, DKIM e DMARC validados
- [ ] Bounce e spam tratados
- [ ] Templates testados em clientes comuns

## Cuidados
- Enviar transacional do mesmo subdomínio de marketing mistura reputações e derruba entrega.
