@echo off
cd /d E:\Carlos
git add -A
git commit -m "fix: strip BOM from package.json for Hostinger deployment"
git push origin main