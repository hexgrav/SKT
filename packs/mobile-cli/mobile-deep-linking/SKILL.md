---
name: "Deep Linking Mobile"
description: "Use ao configurar deep links e universal links em apps mobile: esquemas, verificação e fallback."
---

# Deep Linking Mobile

## Fluxo
1. Decida os caminhos e parâmetros de deep link e o que abre para cada um
2. Configure App Links ou Universal Links com verificação de domínio
3. Trate links quando o app não está instalado e abertura externa
4. Proteja rotas de usuário: não aceite parâmetros que mudam ação sem validação
5. Teste em cold start, app aberto e sem app

## Checklist
- [ ] Links funcionam em app aberto, fechado e sem app
- [ ] Parâmetros validados
- [ ] Verificação de domínio ativa

## Cuidados
- Deep link malicioso pode abrir tela sensível; valide origem e autenticação.
