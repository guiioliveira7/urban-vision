# Publica o projeto no GitHub e prepara para a Vercel
# Execute: .\publicar-github.ps1

$env:Path = "C:\Program Files\GitHub CLI;C:\Program Files\nodejs;C:\Program Files\Git\cmd;" + [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Set-Location $PSScriptRoot

Write-Host "`n=== Urban Vision - Publicar no GitHub ===`n" -ForegroundColor Cyan

# Verifica login no GitHub
$auth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Voce precisa fazer login no GitHub (so uma vez).`n" -ForegroundColor Yellow
    Write-Host "Siga os passos:" -ForegroundColor White
    Write-Host "  1. Escolha: GitHub.com"
    Write-Host "  2. Escolha: HTTPS"
    Write-Host "  3. Escolha: Login with a web browser"
    Write-Host "  4. Copie o codigo e autorize no navegador`n"
    gh auth login
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Login cancelado ou falhou. Tente novamente." -ForegroundColor Red
        exit 1
    }
}

$repoName = "urban-vision"
Write-Host "Criando repositorio: $repoName ...`n" -ForegroundColor Green

gh repo create $repoName --public --source=. --remote=origin --push --description "Urban Vision - E-commerce streetwear premium (Next.js)"

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nSucesso! Repositorio criado e codigo enviado.`n" -ForegroundColor Green
    gh repo view --web
    Write-Host "`nProximo passo: va em https://vercel.com e importe o repositorio '$repoName'.`n" -ForegroundColor Cyan
} else {
    Write-Host "`nErro ao criar. Se o repo ja existir, tente:" -ForegroundColor Yellow
    Write-Host "  git remote add origin https://github.com/SEU_USUARIO/urban-vision.git"
    Write-Host "  git push -u origin main`n"
}
