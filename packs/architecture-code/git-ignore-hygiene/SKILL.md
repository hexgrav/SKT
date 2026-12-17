---
name: "Higiene de .gitignore e .gitattributes"
description: "Use ao configurar .gitignore e .gitattributes: artefatos, LF/CRLF, LFS e segredos."
---

# Higiene de .gitignore e .gitattributes

## Fluxo
1. Liste artefatos: builds, dependências, logs, segredos e config locais
2. Prefira ignorar no arquivo específico da ferramenta (ex.: pasta de build) em vez de '.*'
3. Defina .gitattributes para line endings e arquivos binários e LFS
4. Verifique se nada rastreado precisa ser ignorado agora e remova do índice
5. Revise segredos e arquivos grandes

## Checklist
- [ ] Artefatos e segredos fora do índice
- [ ] LF/CRLF definido no .gitattributes
- [ ] Arquivos grandes em LFS ou fora

## Cuidados
- Já rastreado não é ignorado por adicionar ao .gitignore; use git rm --cached.
