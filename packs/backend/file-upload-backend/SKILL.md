---
name: "Upload de Arquivos no Backend"
description: "Use ao implementar upload e armazenamento de arquivos: validação, limites, nomes, storage e entrega."
---

# Upload de Arquivos no Backend

## Fluxo
1. Valide tipo real por magic bytes, extensão e tamanho
2. Gere nome aleatório e nunca use o nome original em disco
3. Armazene fora da raiz web (bucket ou pasta isolada)
4. Sirva via URL assinada ou proxy com autenticação
5. Escaneie malware e defina limites por plano

## Checklist
- [ ] Tipo validado por conteúdo, não só Content-Type
- [ ] Nome aleatório e path sem traversal
- [ ] Download exige autorização

## Cuidados
- Confiar no content-type enviado pelo cliente permite upload de executável disfarçado.
