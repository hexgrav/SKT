---
name: "Análise de Logs e Forense"
description: "Use ao investigar logs: correlação, linha do tempo, filtros e hipóteses."
---

# Análise de Logs e Forense

## Fluxo
1. Defina o incidente ou pergunta e o período a investigar
2. Localize logs relevantes: app, acesso, auth, proxy e sistema
3. Monte linha do tempo com carimbos e correlacione ids de request
4. Filtre ruído e busque padrões: pico de erro, IP, usuário, rota
5. Registre hipóteses, evidências e conclusões, sem PII desnecessária

## Checklist
- [ ] Linha do tempo com fontes e horários
- [ ] Hipóteses testadas com evidência
- [ ] Conclusões reproduzíveis

## Cuidados
- Fuso horário diferente entre logs parece uma janela inexistente; normalize tudo para UTC.
