---
name: "DNS de E-mail (SPF/DKIM/DMARC)"
description: "Use ao configurar SPF, DKIM e DMARC: registros, alinhamento, monitoramento e transição."
---

# DNS de E-mail (SPF/DKIM/DMARC)

## Fluxo
1. Liste todos os remetentes de e-mail e monte o SPF com lookups abaixo de 10
2. Configure DKIM com chave e assinatura no provedor
3. Publique DMARC inicial em p=none com relatórios para um e-mail válido
4. Analise relatórios e migre para quarantine e depois reject
5. Verifique alinhamento de From e subdomínios

## Checklist
- [ ] SPF com um único registro e sem excesso de lookups
- [ ] DKIM validado com assinatura
- [ ] DMARC monitorado e progressivo

## Cuidados
- Não pule direto para p=reject sem monitorar; você derruba e-mails legítimos.
