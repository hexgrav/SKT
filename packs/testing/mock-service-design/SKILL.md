---
name: "Mock de Serviços Externos"
description: "Use ao criar mocks e fakes de serviços externos para desenvolvimento e testes: contratos, latência e falhas."
---

# Mock de Serviços Externos

## Fluxo
1. Liste chamadas externas e seus contratos reais (formato, erros, latência)
2. Escolha entre stub simples, fake com estado ou servidor local (WireMock, MSW)
3. Simule falhas: timeout, 429, 500, resposta malformada
4. Mantenha os mocks sincronizados com o contrato real
5. Use em dev local e em testes determinísticos

## Checklist
- [ ] Contrato do mock fiel ao real
- [ ] Cenários de falha configuráveis
- [ ] Mesmo mock usável em dev e teste

## Cuidados
- Mock que imita só o caminho feliz dá falsa confiança; simule os erros reais.
