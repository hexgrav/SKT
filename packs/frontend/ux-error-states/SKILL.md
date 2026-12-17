---
name: "Estados de Erro e Vazio"
description: "Use ao definir estados de erro, vazio e recuperação para que a interface seja clara e acionável."
---

# Estados de Erro e Vazio

## Fluxo
1. Liste para cada tela os estados: vazio, carregando, erro parcial, erro total, sem permissão
2. Escreva mensagens com causa e ação de saída (tentar de novo, voltar, contato)
3. Diferencie erro recuperável de irrecuperável
4. Ofereça ação primária clara e preserve dados do usuário
5. Cubra também offline e timeout

## Checklist
- [ ] Todo estado vazio tem proposta de próximo passo
- [ ] Erro tem mensagem sem jargão técnico e ação
- [ ] Nunca fica tela em branco

## Cuidados
- Tela vazia sem explicação é lida como bug; trate o vazio como oportunidade de orientar.
