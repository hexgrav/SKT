---
name: "Otimização de Imagens para Web"
description: "Use ao otimizar imagens para web: formatos, tamanhos, compressão, CDN e lazy loading."
---

# Otimização de Imagens para Web

## Fluxo
1. Escolha formato adequado: AVIF/WebP com fallback quando necessário
2. Redimensione para os tamanhos de exibição reais e sirva srcset
3. Comprima com qualidade ajustada e remova metadados
4. Use lazy loading fora da dobra e dimensões explícitas
5. Sirva via CDN com cache e transforme sob demanda

## Checklist
- [ ] Imagens servidas no tamanho e formato adequados
- [ ] Dimensões definidas evitam layout shift
- [ ] Peso total medido antes e depois

## Cuidados
- Enviar imagem de 4000px para um card de 300px é a causa mais comum de site lento; redimensione.
