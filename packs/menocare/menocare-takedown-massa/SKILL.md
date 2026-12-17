---
name: "Menocare Takedown em Massa"
description: "Use para denúncias em massa da marca Menocare: lotes de URLs, Safe Browsing sem login, RDAP/abuso host+registrador, dedupe, retomada, alerta de CAPTCHA e painel."
---

# Menocare Takedown em Massa

## Quando usar
- Muitos links/domínios para denunciar.
- Envio em massa Safe Browsing, geração de dossiês de abuso, captura em lote.
- Priorizar P1 (golpe ativo) > P2 (anúncio/loja) > P3 (perfil sem venda ativa).

## Estratégia (o que derruba em massa)
1. **Safe Browsing** (sem login, público): lote automático para sites/phishing.
2. **Abuso host + registrador** (RDAP): dossiê + e-mail PT/EN para abuse do registrador/host (paralelo ao formulário).
3. **Google Ads / formulários de plataforma**: quando houver anúncio/conta, com perfil de suporte logado.
4. **Evidência padrão** sempre: print datado BRT, URL final, título, registro JSON/CSV.

## Comandos
```powershell
cd C:\Users\Lucas Martins\OpenBot\Shared\menocare-takedown
.\.venv\Scripts\Activate.ps1

# Safe Browsing em massa (sem login; alerta sonoro em CAPTCHA)
python .\report_safebrowsing.py --urls-file .\links.txt --auto-submit --delay-seconds 4 --retries 2 --out ".\evidencias_auto"
python .\report_safebrowsing.py --input-csv .\planilha.csv --url-column link --auto-submit --out ".\evidencias_auto"

# Captura/evidência em lote (print+canal+registro)
python .\teste_real_denuncia.py --urls-file .\links.txt --out ".\evidencias_auto" --delay-seconds 2 --retries 2

# RDAP/abuso host+registrador (dossiê + emails + painel)
python .\abuse_report.py --urls-file .\links.txt --priority P2 --out ".\evidencias_auto"
python .\abuse_report.py --input-csv .\planilha.csv --url-column link --priority-column prioridade --out ".\evidencias_auto"
```

## Entradas
- `--url "https://..."`
- `--urls-file links.txt` (1 URL por linha)
- `--input-csv planilha.csv --url-column link` (planilha pode ainda não estar anexada; usar txt/urls enquanto isso)

## Saídas / retomada
- `denuncias_log.csv` / `safebrowsing_log.csv` / `abuse_log.csv` (retomada automática)
- `resumo_execucao.json` / `resumo_safebrowsing.json` / `resumo_abuse.json`
- `painel-abusos.html`
- por caso: prints, registro JSON/CSV; por domínio: `abuse/<dominio>/dossie.md`, e-mails PT/EN, `rdap.json`

## CAPTCHA / bloqueios
- Safe Browsing: ao detectar CAPTCHA, emite beep, salva print, pausa e aguarda resolução; depois continua.
- Google Ads/plataformas: usar perfil de navegador já logado (`--profile`); se 2FA/CAPTCHA, pausar e aguardar humano.
- Nunca burlar CAPTCHA/2FA.

## Regras
- Dedupe antes de enviar.
- Rate limit entre itens (`--delay-seconds`).
- Salvar após cada item.
- Não inventar status/protocolo.
