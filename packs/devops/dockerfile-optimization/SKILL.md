---
name: "Otimização de Dockerfile"
description: "Use ao escrever ou revisar Dockerfiles: cache de camadas, imagem enxuta, usuário não-root e segurança."
---

# Otimização de Dockerfile

## Fluxo
1. Use imagem base mínima e fixe versão (tag ou digest)
2. Copie manifestos de dependências antes do código para aproveitar cache
3. Separe build multi-stage para não levar ferramentas ao runtime
4. Crie usuário não-root e remova pacotes desnecessários
5. Adicione .dockerignore e healthcheck e verifique tamanho final

## Checklist
- [ ] Imagem final enxuta e sem ferramentas de build
- [ ] Camadas de dependência reaproveitadas no cache
- [ ] Container roda sem root

## Cuidados
- Não use :latest em produção; versão imprevisível quebra builds e dificulta auditoria.
