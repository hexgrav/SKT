---
name: mcp-security-auth
description: Endurece segurança e autenticação de integrações MCP. Use ao configurar OAuth, tokens, permissões, segredos, allowlists e revisão de risco em servidores MCP.
---

# MCP Security / Auth

## Objetivo
Integrar MCP com mínimo risco e mínimo privilégio.

## Autenticação
- Prefira OAuth quando suportado; evite tokens estáticos long-lived.
- Se usar token/header: armazene via env/secret manager, referencie por `{env:VAR}`; nunca hardcode.
- Verifique escopos/permissões concedidas; conceda só o necessário.

## Controles de segurança
- **Confiança do servidor**: use servidores conhecidos; revise origem, manutenção e permissões pedidas.
- **Tool risk**: identifique tools com efeitos reais (escrita, envio, delete, deploy); exija confirmação humana quando apropriado.
- **Dados sensíveis**: redija PII/segredos em logs, prompts e relatórios.
- **Rede**: HTTPS, validação de certificados, allowlists de destino para SSRF.
- **Isolamento**: separe credenciais por ambiente; rotacione segredos comprometidos.

## Checklist de revisão
- [ ] Auth configurada de forma segura.
- [ ] Segredos fora do repo/config em texto puro.
- [ ] Escopos mínimos.
- [ ] Tools destrutivas identificadas.
- [ ] Logging com redaction.
- [ ] Plano de revogação/rotação.
