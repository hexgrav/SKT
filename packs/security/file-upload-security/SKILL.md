---
name: "Segurança em Upload de Arquivos"
description: "Use ao revisar uploads: tipo real, tamanho, armazenamento isolado, scan e download seguro."
---

# Segurança em Upload de Arquivos

## Fluxo
1. Valide tipo por magic bytes e limite de tamanho e quantidade por requisição
2. Armazene fora da raiz web com nome aleatório e sem permissão de execução
3. Renomeie e sirva com Content-Type correto e Content-Disposition
4. Faça scan antivírus e quarentena antes de publicar
5. Defina retenção e acesso autorizado ao download

## Checklist
- [ ] Upload armazenado fora da web com nome aleatório
- [ ] Tipo validado pelo conteúdo
- [ ] Download só com autorização

## Cuidados
- Arquivo servido da mesma origem com tipo executável vira XSS ou código; isole em domínio separado.
