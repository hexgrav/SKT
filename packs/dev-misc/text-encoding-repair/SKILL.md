---
name: "Correção de Encoding de Texto"
description: "Use ao corrigir problemas de caracteres: UTF-8, ANSI, BOM, mojibake e normalização Unicode."
---

# Correção de Encoding de Texto

## Fluxo
1. Detecte o encoding suspeito pelo contexto do arquivo ou da origem
2. Reproduza o mojibake e teste recodificações (latin1 para UTF-8, UTF-8 lido como latin1)
3. Remova BOM quando atrapalha e padronize UTF-8 sem BOM quando possível
4. Aplique normalização Unicode (NFC) antes de comparar
5. Verifique acentos, emoji e caracteres invisíveis no resultado

## Checklist
- [ ] Texto de saída correto em UTF-8
- [ ] Nenhum caractere de substituição sobrando
- [ ] Comparações usam normalização

## Cuidados
- Nem todo texto torto é mojibake; verifique o encoding de origem antes de recodificar.
