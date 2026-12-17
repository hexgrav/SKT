---
name: mcp-integration
description: Configura e depura integrações MCP no OpenCode. Use ao adicionar servidores MCP, autenticar OAuth, listar recursos/eventos ou integrar ferramentas externas via MCP.
---

# MCP Integration (OpenCode)

## Princípios
- Prefira CLI OpenCode para configurar MCP; preserva config existente.
- Use `--global` para disponibilidade em todos os projetos, exceto quando o usuário pedir escopo local.
- Nunca armazene segredos em texto puro; use `{env:VAR}` quando header/token for necessário.

## Fluxo recomendado
1. **Descobrir**: `opencode mcp list` e/ou `tools.opencode.list_mcp_resources` para entender o que existe.
2. **Adicionar**: `opencode mcp add <name> --global --url <remote-url>` (ou comando local conforme servidor).
3. **Autenticar**: se `mcp list` indicar auth pendente, instruir usuário a usar `/mcps` na UI para OAuth. Não executar fluxo OAuth interativo via shell.
4. **Verificar**: confirmar status conectado; listar resources/tools/events relevantes.
5. **Usar**: consumir recursos via `read_mcp_resource`/tools expostos; para automações orientadas a evento, verificar `list_mcp_events`.

## Debug
- Validar nome do servidor, URL/command, env vars e status de conexão.
- Distinguir "configurado mas aguardando login" de "conectado".
- Checar logs/erros do serviço OpenCode apenas com redaction de segredos.

## Segurança
- OAuth preferido sobre API key estática.
- Menor privilégio: escopos mínimos, servidores confiáveis, revisar tools expostas.
- Não exponha tokens, headers Authorization ou dados sensíveis em relatórios.
