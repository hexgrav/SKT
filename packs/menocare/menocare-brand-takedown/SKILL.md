---
name: "Menocare Brand Takedown"
description: "Use para denunciar perfis/anúncios/sites falsos da marca Menocare: coletar evidência, preencher canais (Google Ads, Safe Browsing, plataformas), registrar status e gerar dossiê."
---

# Menocare Brand Takedown

## Quando usar
- Denunciar perfil/página/anúncio/site/número usando marca Menocare sem autorização.
- Gerar evidência (print + data/hora BRT) e registro do caso.
- Preencher formulário Google (Ads/Safe Browsing/legal) ou canal de plataforma.

## Base do projeto
- Projeto: `C:\Users\Lucas Martins\OpenBot\Shared\menocare-takedown` (cópia) / repo `https://github.com/Menocare-Saude/menocare-takedown`
- Scripts: `teste_real_denuncia.py`, `denuncia_bot.py`, `report_safebrowsing.py`, `abuse_report.py`
- Docs: `docs/prompt-openbot.md`, `docs/checklist-semanal.md`

## Fluxo por caso
1. Receber link/@/número. Normalizar URL. Detectar plataforma.
2. Abrir alvo no navegador (Playwright). Capturar print do alvo + data/hora BRT + URL real + título.
3. Salvar evidência antes de denunciar (regra obrigatória).
4. Abrir canal correto (Google Ads, Safe Browsing, Meta, ML/Shopee/Amazon/TikTok, etc.).
5. Preencher denúncia com texto padrão:
   "Denúncia de uso indevido da marca Menocare (falsificação de identidade/perfil, anúncio, página ou listagem não autorizada). O link {url} utiliza nome/logo/fotos/vídeos da Menocare sem autorização e pode induzir clientes a golpe/falso atendimento. Solicito análise e remoção por violação de marca/falsificação."
6. Se CAPTCHA/2FA/login: pausar, alertar, salvar print e aguardar humano.
7. Enviar (ou confirmar envio). Capturar print de confirmação/protocolo.
8. Registrar JSON/CSV: plataforma, link, tipo, prints, data/hora ocorrido/captura/denúncia, status, responsável, protocolo, observação.

## Comandos
```powershell
cd C:\Users\Lucas Martins\OpenBot\Shared\menocare-takedown
# captura + canal + registro (1 URL)
python .\teste_real_denuncia.py --url "{URL}" --responsavel "Lucas Martins" --out ".\evidencias_auto"
# Safe Browsing (sem login)
python .\report_safebrowsing.py --url "{URL}" --auto-submit --out ".\evidencias_auto"
# dossiê host/registrador (RDAP)
python .\abuse_report.py --url "{URL}" --priority P1 --out ".\evidencias_auto"
```

## Status
Encontrado | Denunciado | Removido | Ainda ativo | Falhou | Precisa manual | Removido/indisponível

## Regras
- Nunca denunciar sem print prévio.
- Não interagir com golpista.
- Não inventar status/protocolo; sem confirmação = Precisa manual/Falhou.
- Usar conta de suporte (perfil persistente).
- Caso grave (golpe ativo/cobrança/falso atendimento): escalar jurídico (Luiz). Afiliado indevido: alinhar Afiliados.
- Planilha pode não estar anexada; aceitar URLs/txt/csv.
