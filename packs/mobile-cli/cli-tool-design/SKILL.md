---
name: "Design de Ferramenta CLI"
description: "Use ao projetar ferramenta CLI: comandos, flags, help, códigos de saída e ergonomia."
---

# Design de Ferramenta CLI

## Fluxo
1. Defina o comando principal e subcomandos com nomes previsíveis
2. Escolha flags e argumentos com padrões e validação de entrada
3. Escreva help claro com exemplos e versão
4. Defina códigos de saída consistentes e saída legível por máquina (--json)
5. Cuide de confirmação para ações destrutivas e modo silencioso

## Checklist
- [ ] help responde às 5 principais dúvidas
- [ ] Códigos de saída documentados
- [ ] Exemplo copiável no help

## Cuidados
- Ação destrutiva sem confirmação ou --force explícito destrói confiança; dificulte o acidente.
