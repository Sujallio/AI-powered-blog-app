# PowerShell Script to Start Blog Project with MongoDB, Backend, and Frontend
# Save as: start-project.ps1
# Run with: .\start-project.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Blog Application - Local Startup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")
if (-not $isAdmin) {
    Write-Host "Note: Running as regular user. Some operations may require admin privileges." -ForegroundColor Yellow
    Write-Host ""
}

# Set project paths
$projectPath = "C:\Users\sujal\Documents\Blog"
$serverPath = "$projectPath\Server"
$clientPath = "$projectPath\client"

Write-Host "Project Paths:" -ForegroundColor Green
Write-Host "  Server: $serverPath"
Write-Host "  Client: $clientPath"
Write-Host ""

# Step 1: Check MongoDB
Write-Host "Step 1: Checking MongoDB..." -ForegroundColor Cyan
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($null -eq $mongoService) {
    Write-Host "ERROR: MongoDB service not found!" -ForegroundColor Red
    Write-Host "Please install MongoDB Community Server from:" -ForegroundColor Yellow
    Write-Host "https://www.mongodb.com/try/download/community"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "  MongoDB service found: $($mongoService.Status)" -ForegroundColor Green

# Step 2: Start MongoDB
Write-Host ""
Write-Host "Step 2: Starting MongoDB..." -ForegroundColor Cyan
if ($mongoService.Status -ne "Running") {
    try {
        Start-Service -Name MongoDB -ErrorAction Stop
        Write-Host "  MongoDB starting..." -ForegroundColor Green
        Start-Sleep -Seconds 3
        $mongoService.Refresh()
        Write-Host "  MongoDB started successfully: $($mongoService.Status)" -ForegroundColor Green
    } catch {
        Write-Host "  ERROR: Could not start MongoDB: $_" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit
    }
} else {
    Write-Host "  MongoDB already running" -ForegroundColor Green
}

# Step 3: Start Backend
Write-Host ""
Write-Host "Step 3: Starting Backend Server..." -ForegroundColor Cyan
Write-Host "  Opening new PowerShell window..." -ForegroundColor Green

$backendCommand = "cd '$serverPath'; Write-Host 'Starting backend...'; npm run server; Read-Host 'Press Enter to close this window'"
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", $backendCommand -WindowStyle Normal
Write-Host "  Backend window opened" -ForegroundColor Green

# Wait for backend to start
Write-Host "  Waiting for backend to initialize (10 seconds)..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Step 4: Start Frontend
Write-Host ""
Write-Host "Step 4: Starting Frontend Server..." -ForegroundColor Cyan
Write-Host "  Opening new PowerShell window..." -ForegroundColor Green

$frontendCommand = "cd '$clientPath'; Write-Host 'Starting frontend...'; npm run dev; Read-Host 'Press Enter to close this window'"
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", $frontendCommand -WindowStyle Normal
Write-Host "  Frontend window opened" -ForegroundColor Green

# Display summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✓ Project Started Successfully!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your application is now running on:" -ForegroundColor White
Write-Host "  🌐 Frontend:    http://localhost:5173" -ForegroundColor Green
Write-Host "  🔌 Backend:     http://localhost:3000" -ForegroundColor Green
Write-Host "  🗄️  MongoDB:     mongodb://localhost:27017" -ForegroundColor Green
Write-Host ""
Write-Host "Admin Credentials:" -ForegroundColor White
Write-Host "  Email:    admin@example.com" -ForegroundColor Yellow
Write-Host "  Password: sujalproject" -ForegroundColor Yellow
Write-Host ""
Write-Host "Windows Opened:" -ForegroundColor White
Write-Host "  1. MongoDB Server (background)" -ForegroundColor Cyan
Write-Host "  2. Backend Server (new window)" -ForegroundColor Cyan
Write-Host "  3. Frontend Server (new window)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor White
Write-Host "  1. Open http://localhost:5173 in your browser" -ForegroundColor Cyan
Write-Host "  2. Go to Admin: http://localhost:5173/admin" -ForegroundColor Cyan
Write-Host "  3. Login with admin credentials above" -ForegroundColor Cyan
Write-Host "  4. Create a test blog" -ForegroundColor Cyan
Write-Host "  5. Open MongoDB Compass to view data" -ForegroundColor Cyan
Write-Host ""
Write-Host "To Stop Everything:" -ForegroundColor White
Write-Host "  1. Close the backend and frontend windows" -ForegroundColor Cyan
Write-Host "  2. Stop MongoDB with: Stop-Service MongoDB" -ForegroundColor Cyan
Write-Host ""
Write-Host "For help, see: RUN_PROJECT_LOCALLY.md" -ForegroundColor White
Write-Host ""

# Open frontend in browser after delay
Write-Host "Opening frontend in browser in 5 seconds..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

try {
    Start-Process "http://localhost:5173"
    Write-Host "Browser opened!" -ForegroundColor Green
} catch {
    Write-Host "Please open http://localhost:5173 in your browser" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Ready to develop! Happy coding! 🚀" -ForegroundColor Green
Write-Host ""
