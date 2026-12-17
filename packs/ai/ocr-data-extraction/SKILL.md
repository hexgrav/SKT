---
name: "Extração de Dados com OCR"
description: "Use ao extrair texto e dados de imagens e scans: pré-processamento, OCR, validação e revisão."
---

# Extração de Dados com OCR

## Fluxo
1. Classifique os documentos por tipo e qualidade da imagem
2. Pré-processe: orientação, contraste, binarização e resolução
3. Aplique OCR com idioma correto e extração de campos estruturados
4. Valide com regras e pontuação de confiança por campo
5. Encaminhe baixa confiança para revisão humana

## Checklist
- [ ] Confiança por campo e marcação para revisão
- [ ] Acurácia medida em amostra real
- [ ] Nenhum dado sensível em logs do pipeline

## Cuidados
- OCR de baixa qualidade inventa números; nunca aceite campo de alta confiança sem validação de formato.
