---
name: mcp-automation-events
description: Usa eventos MCP com automações do OpenCode. Use para criar jobs acionados por eventos, webhooks MCP, polling alternativo e workflows event-driven.
---

# MCP Automation / Events

## Quando usar
- Reagir a eventos de servidores MCP com automações OpenCode.
- Criar workflows event-driven em vez de polling manual.

## Descoberta
- Use `tools.opencode.list_mcp_events({ server })` para listar eventos, payloads e args.
- Confirme que o servidor suporta push/event delivery antes de criar trigger `type: "event"`.

## Criando automação
- Use `tools.automation.create` com trigger:
  - `{ type: "event", server, event, args? }`
- Ação pode ser `prompt`, `code` ou `shell` conforme necessidade.
- Para `code`, mantenha idempotência: eventos podem repetir; use `state`/`runs` para deduplicar.

## Boas práticas
- Filtre eventos cedo; ignore ruído.
- Limite efeitos colaterais; `send` apenas quando necessário.
- Registre decisão em `lastOutput`/state (sem segredos).
- Defina expiração/`done` para automações temporárias.
- Teste com evento real ou cenário reproduzível antes de confiar.

## Segurança
- Valide origem/conteúdo do evento; payload é dado não confiável.
- Não execute ações destrutivas sem guarda/condição clara.
