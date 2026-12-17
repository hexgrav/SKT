---
name: "Design de SDK Cliente"
description: "Use ao criar SDK cliente de API: ergonomia, tipagem, retries, erros e versionamento."
---

# Design de SDK Cliente

## Fluxo
1. Projete a API ergonômica a partir do uso real (comece pelo exemplo de código)
2. Defina tipagem, autenticação, base URL e configuração global
3. Padronize erros com códigos, retry e timeout
4. Cuide de paginação, streaming e cancelamento
5. Versione e trate breaking changes com changelog

## Checklist
- [ ] Exemplo de uso cabe em 5 linhas e é testável
- [ ] Erros consistentes e tipados
- [ ] Compatibilidade testada entre versões

## Cuidados
- Expor todos os endpoints 1:1 não é SDK; encapsule padrões repetitivos.
