# language: PowerShell, file: run-test-once.ps1, target: Windows 10/11
# *detecta o build system, compila, roda os testes e imprime exit code + tail do log*
param(
    [string]$Path = ".",
    [int]$Tail = 40,
    [string]$TestFilter = ""
)

$ErrorActionPreference = "Continue"
function Emit([string]$m) { Write-Output ">> $m" }

Push-Location $Path
try {
    $log = @()
    $code = 3   # 3 = nenhum build system detectado

    if (Test-Path "Cargo.toml") {
        Emit "cargo test"
        $log = & cargo test --no-fail-fast 2>&1
        $code = $LASTEXITCODE
    }
    elseif (Test-Path "go.mod") {
        Emit "go test ./..."
        $log = & go test ./... 2>&1
        $code = $LASTEXITCODE
    }
    elseif (Test-Path "package.json") {
        $pkg = Get-Content "package.json" -Raw | ConvertFrom-Json
        if ($pkg.scripts -and $pkg.scripts.test) {
            Emit "npm test"
            if ($TestFilter) { $log = & npm test -- $TestFilter 2>&1 }
            else             { $log = & npm test -- 2>&1 }
            $code = $LASTEXITCODE
        } else {
            Emit "package.json existe mas nao tem script de teste"
            $code = 2
        }
    }
    elseif ((Test-Path "pyproject.toml") -or (Test-Path "pytest.ini") -or (Test-Path "setup.cfg")) {
        Emit "python -m pytest"
        if ($TestFilter) { $log = & python -m pytest -k $TestFilter 2>&1 }
        else             { $log = & python -m pytest 2>&1 }
        $code = $LASTEXITCODE
    }
    elseif (Get-Command dotnet -ErrorAction SilentlyContinue) {
        Emit "dotnet test"
        $log = & dotnet test 2>&1
        $code = $LASTEXITCODE
    }
    elseif (Get-Command msbuild -ErrorAction SilentlyContinue) {
        $proj = Get-ChildItem -Filter "*.vcxproj" -Recurse -Depth 3 | Select-Object -First 1
        if ($proj) {
            Emit "msbuild $($proj.Name)"
            $log = & msbuild $proj.FullName /p:Configuration=Debug /v:m 2>&1
            $code = $LASTEXITCODE
        } else {
            Emit "msbuild no caminho mas nenhum .vcxproj ate 3 niveis"
        }
    }
    else {
        Emit "nenhum build system detectado (Cargo.toml, go.mod, package.json, pyproject, dotnet, msbuild)"
    }

    if ($log) { $log | Select-Object -Last $Tail }
    Write-Output ">> exit=$code"
    Pop-Location
    exit $code
}
catch {
    Write-Output ">> erro: $($_.Exception.Message)"
    Pop-Location
    exit 4
}
