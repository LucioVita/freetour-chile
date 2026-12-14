@echo off
cd /d E:\Carlos
git add -A
git commit -m "fix: strip BOM from package.json and rebuild ZIP for Hostinger deployment"
git push origin main