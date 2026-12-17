---
name: "Geração de SBOM"
description: "Use ao gerar e usar SBOM: inventário de dependências, formatos, assinatura e monitoramento."
---

# Geração de SBOM

## Fluxo
1. Escolha formato (CycloneDX ou SPDX) e ferramenta compatível com sua stack
2. Gere SBOM em cada build e guarde junto ao artefato
3. Assine e valide o SBOM e a proveniência do build
4. Monitore vulnerabilidades a partir das dependências listadas
5. Revise periodicamente dependências transitivas e diretas

## Checklist
- [ ] SBOM gerado e arquivado por release
- [ ] Formato válido e assinado
- [ ] Vulnerabilidades monitoradas com base nele

## Cuidados
- SBOM desacompanhado de monitoramento é papel guardado; conecte alerta e triagem.
