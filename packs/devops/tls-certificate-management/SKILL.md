---
name: "Gestão de Certificados TLS"
description: "Use ao gerenciar certificados TLS: emissão, renovação automática, cadeia e monitoramento de expiração."
---

# Gestão de Certificados TLS

## Fluxo
1. Inventarie todos os domínios, certificados e datas de expiração
2. Prefira automação de emissão e renovação com desafio DNS ou HTTP
3. Verifique se a cadeia completa é servida e se a chave é de tamanho adequado
4. Configure alerta de expiração com 30 dias de antecedência
5. Teste a renovação em homologação antes de confiar

## Checklist
- [ ] Renovação automática funcionando com log
- [ ] Nenhum certificado expira em menos de 30 dias
- [ ] Cadeia completa servida

## Cuidados
- Renovação que falha silenciosamente só aparece no dia da expiração; monitore o resultado.
