---
name: "Ambiente com Dev Container"
description: "Use ao criar ambiente de desenvolvimento reproduzível com devcontainer: imagem, extensões e portas."
---

# Ambiente com Dev Container

## Fluxo
1. Escolha imagem base alinhada à versão de produção
2. Instale ferramentas e ferramentas de CLI no setup reproduzível
3. Liste extensões e configurações do editor no devcontainer.json
4. Configure portas encaminhadas, variáveis e volumes
5. Teste o ambiente em máquina limpa e no Codespaces/Cursor quando couber

## Checklist
- [ ] Ambiente sobe em máquina limpa sem passos manuais
- [ ] Versões de ferramentas pinadas
- [ ] Portas e extensões corretas

## Cuidados
- Scripts de setup não idempotentes quebram rebuilds; escreva para rodar de novo.
