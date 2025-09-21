# ==============================
# Git Setup & Push Script
# ==============================

# 1. Set your Git identity (run once per PC)
git config --global user.name "Yash Kumar Tripathi"
git config --global user.email "yashkr.tripathi@gmail.com"

# 2. Navigate to your project folder
$projectPath = "D:\PROTOO\monastik-sikkim"
if (-Not (Test-Path $projectPath)) {
    Write-Host "Project path does not exist: $projectPath" -ForegroundColor Red
    exit
}
Set-Location $projectPath

# 3. Initialize Git repository safely
if (-Not (Test-Path ".git")) {
    git init
    Write-Host "Git repository initialized."
} else {
    Write-Host "Git repository already exists."
}

# 4. Remove old remote if it exists
$existingRemote = git remote | Select-String "origin"
if ($existingRemote) {
    git remote remove origin
    Write-Host "Old origin removed."
}

# 5. Add new remote
git remote add origin https://github.com/YashKrTripathi/monastik-sikkim.git
Write-Host "New origin added."

# 6. Stage all files
git add .

# 7. Commit changes (skip if no changes)
$changes = git status --porcelain
if ($changes) {
    git commit -m "Initial commit"
    Write-Host "Files committed."
} else {
    Write-Host "No changes to commit."
}

# 8. Set main branch
git branch -M main

# 9. Push to GitHub
git push -u origin main
Write-Host "Pushed to GitHub successfully!"
