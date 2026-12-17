---
name: security-review
description: Revisa código e mudanças com foco em segurança. Use para PRs, APIs, auth, uploads, dados sensíveis, dependências ou antes de release.
---

# Security Review

## Escopo
Avalie o código como atacante e como defensor. Priorize impacto real.

## Checklist
- **Entrada/validação**: validação server-side, tamanho, tipo, normalização, encoding.
- **Injeção**: SQL/NoSQL/command/template/path traversal; use parametrização/escaping seguro.
- **AuthN/AuthZ**: autenticação correta, checagem de autorização em cada ação sensível, IDOR/BOLA.
- **Segredos**: não hardcode; não logar tokens/senhas/PII; rotação e escopo mínimo.
- **Sessão/tokens**: expiração, revogação, cookies seguros, CSRF quando aplicável.
- **XSS/SSRF/deserialização**: sanitize/output encoding, allowlists de destino, formatos seguros.
- **Dependências/config**: versões vulneráveis, defaults inseguros, headers, CORS, TLS.
- **Dados sensíveis**: criptografia em trânsito/repouso quando necessário, minimização, retenção.

## Método
1. Identifique superfícies de ataque e ativos.
2. Trace dados não confiáveis até sinks sensíveis.
3. Confirme controles existentes no código (não assuma).
4. Reporte achados por severidade com evidência e correção.

## Saída
- Achados: severidade, arquivo/linha, impacto, exploração plausível, mitigação.
- Assunções e itens não verificados.
