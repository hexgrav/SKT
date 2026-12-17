---
name: Run Test Once
description: Compila e roda a suíte de testes do projeto atual num comando só — build system detectado automaticamente, sai com exit code + tail de 40 linhas. Use toda vez que precisar validar build/testes, em vez de descobrir o build system na mão.
---

# Run Test Once — o encarregado de validar

Script: `~/.config/opencode/skills/run-test-once/scripts/run-test-once.ps1`

## Uso

```powershell
powershell -ExecutionPolicy Bypass -File "$HOME\.config\opencode\skills\run-test-once\scripts\run-test-once.ps1" -Path <raiz do projeto>
```

Parâmetros: `-Path` (raiz, padrão `.`) · `-Tail` (linhas do log, padrão 40) · `-TestFilter` (filtro do runner, ex.: `-TestFilter "TestLogin"`).

## O que faz

Detecta o build system nesta ordem: `Cargo.toml` → `go.mod` → `package.json` (script `test`) → `pyproject.toml`/`pytest.ini` → `dotnet` → `msbuild` (*.vcxproj). Compila, roda os testes, imprime as últimas `Tail` linhas e o exit code.

## Exit codes

| Código | Significado | O que fazer |
|---|---|---|
| 0 | verde | siga em frente; marque `uses` no registry |
| 1 | teste falhou | leia o tail, corrija, rode de novo pelo MESMO comando |
| 2 | sem script de teste | rode pelo caminho do projeto (a tool `run-test-once` não é pra criar teste — é pra rodar) |
| 3 | build system não detectado | registre no friction-log como `repetitive` — essa dor vira candidato de ferramenta nova |
| 4 | erro do script | leia a linha `>> erro:` |

## Regras

- Nunca decore o build system na mão. Rode o script — é ele que economiza os turnos.
- Um comando por iteração de correção. Se você está digitando msbuild/npm/cargo diretamente, você está pagando a dura que a tool resolve.
- Tail insuficiente pro erro? Rode de novo com `-Tail 200`.
- Suíte grande: filtre com `-TestFilter` em vez de rodar tudo a cada rodada de correção.
