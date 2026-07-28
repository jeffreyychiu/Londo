#!/bin/bash
cd /Users/mirliaqathalishah/Downloads/react

# Abort any pending merge
git merge --abort 2>/dev/null || true
git reset --hard HEAD 2>/dev/null || true

# Check status
echo "=== GIT STATUS ==="
git status

# Ensure we're on ImportUI branch
git checkout ImportUI 2>/dev/null || git checkout -b ImportUI

# Add files
git add .

# Commit if there are changes
git commit -m "Add React frontend - Londo mobility platform UI" 2>/dev/null || echo "Nothing to commit"

# Configure remote
git remote remove londo 2>/dev/null || true
git remote add londo https://github.com/mohammedAli056/Londo.git

# Push to GitHub
echo "=== PUSHING TO GITHUB ==="
git push -u londo ImportUI

echo "=== DONE ==="
