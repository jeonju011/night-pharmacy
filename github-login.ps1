# GitHub CLI login helper (gh is not in default PATH on this PC)
$gh = "C:\Program Files\GitHub CLI\gh.exe"

if (-not (Test-Path $gh)) {
  Write-Host "GitHub CLI not found at: $gh" -ForegroundColor Red
  Write-Host "Install from: https://cli.github.com/"
  exit 1
}

Write-Host ""
Write-Host "GitHub login starting..." -ForegroundColor Cyan
Write-Host "A device code will appear below. Copy it and open the URL in your browser." -ForegroundColor Yellow
Write-Host ""

& $gh auth login -h github.com -p https -w

if ($LASTEXITCODE -eq 0) {
  Write-Host ""
  Write-Host "Login successful!" -ForegroundColor Green
  & $gh auth status
} else {
  Write-Host ""
  Write-Host "Login failed or was cancelled." -ForegroundColor Red
}
