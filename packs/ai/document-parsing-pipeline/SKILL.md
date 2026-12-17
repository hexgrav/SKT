---
name: "Parsing de Documentos"
description: "Use ao processar documentos (PDF, DOCX, HTML) em texto estruturado: extração, limpeza e metadados."
---

# Parsing de Documentos

## Fluxo
1. Identifique formatos e tipos de documento esperados
2. Escolha bibliotecas por formato, preservando título, seção e tabela
3. Extraia por página ou seção com metadados de origem
4. Limpe ruído: cabeçalhos repetidos, hifenização, quebras
5. Valide total de páginas, amostras e falhas por arquivo

## Checklist
- [ ] Extratores preservam estrutura útil ao caso
- [ ] Falhas por arquivo registradas
- [ ] Amostra de qualidade revisada

## Cuidados
- PDF é imagem de texto disfarçado de texto; verifique se há camada de texto antes de confiar.
