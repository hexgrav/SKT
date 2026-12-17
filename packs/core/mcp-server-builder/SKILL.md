---
name: mcp-server-builder
description: Projeta e implementa servidores MCP. Use ao criar tools, resources, prompts, eventos ou servidores MCP locais/remotos para integrar sistemas externos a agentes.
---

# MCP Server Builder

## Quando usar
- Criar um servidor MCP novo ou estender um existente.
- Expor tools, resources, prompts ou eventos para agentes.

## Princípios de design
- **Contrato claro**: nomes estáveis, descrições precisas, schemas de input/output bem definidos.
- **Menor privilégio**: tools fazem só o necessário; separe leitura de ações com efeito.
- **Erros acionáveis**: mensagens úteis, códigos/estruturas consistentes, sem vazar segredos.
- **Idempotência/segurança**: documente efeitos colaterais; suporte confirmação quando apropriado.

## Checklist de implementação
- Defina transporte (local stdio, remoto HTTP/SSE conforme stack) e autenticação.
- Valide inputs no servidor; nunca confie no cliente/agente.
- Resources: URIs estáveis, MIME/type, paginação quando grande.
- Tools: descrição diz quando usar; schema rígido; timeout e limites.
- Eventos: payload documentado, versão/compatibilidade considerada.
- Observabilidade: logs estruturados com redaction, health checks.

## Qualidade
- Testes com cliente MCP real/mock.
- Casos de erro, permissão negada, timeout, payload inválido.
- Documente setup, env vars, scopes e exemplos.
