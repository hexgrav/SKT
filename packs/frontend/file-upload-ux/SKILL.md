---
name: "UX de Upload de Arquivos"
description: "Use ao projetar upload de arquivos: arrastar e soltar, progresso, limites, cancelamento e erros."
---

# UX de Upload de Arquivos

## Fluxo
1. Defina limites: tipos aceitos, tamanho máximo e número de arquivos
2. Permita arrastar e soltar e seleção por clique e teclado
3. Mostre progresso por arquivo, cancelar e remover antes de enviar
4. Valide tipo e tamanho no cliente com mensagens claras
5. Exiba resultado e erros parciais sem sumir com os arquivos válidos

## Checklist
- [ ] Feedback de progresso e erro por arquivo
- [ ] Validação e dica de formato visíveis
- [ ] Acessível por teclado e leitor de tela

## Cuidados
- Aceitar e falhar silenciosamente arquivos grandes é pior que recusar com mensagem clara.
