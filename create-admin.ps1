# PowerShell script to create admin user
# Make sure ALLOW_REGISTRATION=true in .env.local and server is running

$body = @{
    name = "Admin User"
    email = "admin@example.com"
    password = "admin123"
    role = "admin"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

Write-Host "Admin created successfully!" -ForegroundColor Green
Write-Host "Email: admin@example.com" -ForegroundColor Yellow
Write-Host "Password: admin123" -ForegroundColor Yellow
Write-Host "`n⚠️  IMPORTANT: Change these credentials after first login!" -ForegroundColor Red
Write-Host "Set ALLOW_REGISTRATION=false in .env.local and restart server" -ForegroundColor Red

