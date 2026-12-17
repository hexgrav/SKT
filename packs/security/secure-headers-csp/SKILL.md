---
name: "Cabeçalhos de Segurança e CSP"
description: "Use ao configurar cabeçalhos de segurança e CSP: HSTS, X-Frame-Options, nonces e relatórios."
---

# Cabeçalhos de Segurança e CSP

## Fluxo
1. Defina CSP restritiva sem unsafe-inline, usando nonce ou hash para scripts
2. Configure HSTS, X-Content-Type-Options, Referrer-Policy e frame-ancestors
3. Ative CSP em modo relatório antes de bloquear e analise violações
4. Revise cookies, CORS e permissões de origem
5. Teste aplicação em browsers e ferramenta de headers

## Checklist
- [ ] CSP sem unsafe-inline em produção
- [ ] Cabeçalhos presentes em todas as respostas
- [ ] Violações monitoradas antes de enforcement

## Cuidados
- CSP restritiva demais quebra tanto quanto falta; faça rollout com report-only.
