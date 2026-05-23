# Create GitHub repo and push (run after github-login.ps1)
$env:PATH = "C:\Program Files\nodejs;C:\Program Files\Git\bin;C:\Program Files\GitHub CLI;" + $env:PATH
$gh = "C:\Program Files\GitHub CLI\gh.exe"
$git = "C:\Program Files\Git\bin\git.exe"

Set-Location $PSScriptRoot

& $gh auth status
if ($LASTEXITCODE -ne 0) {
  Write-Host "Not logged in. Run: .\github-login.ps1" -ForegroundColor Red
  exit 1
}

$remote = & $git remote get-url origin 2>$null
if (-not $remote) {
  & $gh repo create night-pharmacy --public --source=. --remote=origin --push --description "전국 심야약국 검색 - Toss style Next.js app"
} else {
  & $git push -u origin main
}

if ($LASTEXITCODE -eq 0) {
  Write-Host ""
  Write-Host "Push complete!" -ForegroundColor Green
  & $gh repo view --web 2>$null
}
