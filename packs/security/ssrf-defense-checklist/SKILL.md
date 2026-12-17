---
name: "Defesa contra SSRF"
description: "Use ao revisar requisições a URLs fornecidas pelo usuário: allowlist, metadata e redes internas."
---

# Defesa contra SSRF

## Fluxo
1. Liste todos os pontos onde o usuário fornece uma URL ou host
2. Aplique allowlist de destinos e esquemas necessários
3. Bloqueie IPs privados, loopback, link-local e metadata da nuvem após resolução
4. Não siga redirecionamentos ou valide cada salto
5. Isole a requisição em rede separada quando possível

## Checklist
- [ ] Allowlist em todos os pontos de URL
- [ ] Metadata e IPs internos bloqueados
- [ ] Redirecionamentos não são seguidos cegamente

## Cuidados
- Cadastrar URL e validar só uma vez é furado; resolva o DNS e verifique o IP real.
