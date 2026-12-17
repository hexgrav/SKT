---
name: "Fuzzing Básico"
description: "Use ao aplicar fuzzing em parsers e entradas: corpus, oráculos, ferramentas e triagem."
---

# Fuzzing Básico

## Fluxo
1. Identifique entradas não confiáveis: parsers, uploads, APIs, deserializadores
2. Escolha alvo e ferramenta de fuzzing (libFuzzer, Atheris, api-fuzz)
3. Defina oráculos: crash, exceção não tratada, timeout, asserção
4. Monte corpus inicial com entradas válidas e rode com limite de tempo
5. Faça triagem dos achados e transforme em teste de regressão

## Checklist
- [ ] Achados reproduzíveis com entrada mínima
- [ ] Corpus e alvo versionados
- [ ] Nenhum crash inexplicado solto

## Cuidados
- Fuzzing sem oráculo claro só faz barulho; defina o que conta como falha.
