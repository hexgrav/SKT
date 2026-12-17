---
name: "Revisão de Configuração Nginx"
description: "Use ao revisar configuração Nginx: proxy reverso, headers, compressão, TLS, timeouts e logs."
---

# Revisão de Configuração Nginx

## Fluxo
1. Valide sintaxe e teste a config antes de recarregar
2. Revise proxy_pass, headers repassados e timeouts adequados
3. Ative compressão, HTTP/2 ou 3 e cache estático com expiração
4. Confira TLS forte (protocolos, ciphers, HSTS, redirect HTTP para HTTPS)
5. Aponte logs de acesso e erro e limites de corpo

## Checklist
- [ ] nginx -t passa e reload é suave
- [ ] Headers de proxy e TLS corretos
- [ ] Logs acessíveis e com rotação

## Cuidados
- Falta de timeout adequado no proxy gera 504 em rotas lentas; ajuste por location.
