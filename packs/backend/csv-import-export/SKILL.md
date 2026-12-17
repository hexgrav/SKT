---
name: "Importação e Exportação CSV"
description: "Use ao implementar importação e exportação CSV: encoding, separador, validação, erros por linha e streaming."
---

# Importação e Exportação CSV

## Fluxo
1. Defina encoding (UTF-8 com BOM para Excel), separador e datas
2. Valide cabeçalhos, tipos e obrigatoriedades por linha
3. Importe com relatório de erros por linha sem abortar tudo sem motivo
4. Use streaming para arquivos grandes
5. Proteja contra formula injection no Excel (=, +, -)

## Checklist
- [ ] Erros por linha reportados com número e motivo
- [ ] Streaming em arquivos grandes
- [ ] Campos protegidos contra formula injection

## Cuidados
- Abrir CSV no Excel e salvar de novo quebra acentos e zeros à esquerda.
