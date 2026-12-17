---
name: debug-sistematico
description: Debug sistemático baseado em evidência. Use para erros, falhas intermitentes, regressões, comportamento inesperado ou problemas de performance.
---

# Debug Sistemático

## Princípio
Nunca corrija por palpite. Cada ação deve reduzir incerteza.

## Fluxo
1. **Reproduzir**: capture sintoma, entrada, ambiente, logs e passo a passo. Se intermitente, aumente observabilidade.
2. **Isolar**: reduza ao menor caso que reproduz. Separe camadas (input, lógica, dependência, IO, estado).
3. **Hipótese**: formule uma causa testável. Defina o que confirmaria ou refutaria.
4. **Experimento**: faça a menor mudança/instrumentação para testar a hipótese.
5. **Corrigir**: aplique correção na causa raiz, não só no sintoma.
6. **Verificar**: adicione teste/regressão, rode testes relevantes e confirme ausência do sintoma.

## Técnicas úteis
- Bissecção (git bisect, desativar componentes, reduzir input).
- Comparar caminho bom vs ruim.
- Verificar suposições: versão, config, ambiente, dados, timezone, encoding, permissões.
- Para performance: medir antes; identificar gargalo; otimizar depois.

## Entrega
- Causa raiz.
- Evidência.
- Correção.
- Teste/regressão.
- Riscos remanescentes.
