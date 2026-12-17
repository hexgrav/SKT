---
name: "Dados de Teste com Builders"
description: "Use ao construir dados de teste: factories, builders, fixtures e isolamento entre testes."
---

# Dados de Teste com Builders

## Fluxo
1. Modele um builder com defaults válidos e sobrescritas pontuais
2. Use dados determinísticos (seed fixa) e nunca dados reais
3. Crie fixtures por cenário e limpe o estado entre testes
4. Deixe cada teste livre de dependência da ordem
5. Extraia factories compartilhadas fora do corpo do teste

## Checklist
- [ ] Teste não depende de estado deixado por outro
- [ ] Dados válidos por padrão e legíveis
- [ ] Sem dados pessoais reais

## Cuidados
- Fixtures globais mutáveis criam testes que passam sozinhos e falham juntos.
