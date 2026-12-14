@echo off
cd /d E:\Carlos
git add -A
git commit -m "fix(vulns): actualizar dependencias con CVEs criticos y altos" -m "cross-spawn 7.1.1, js-yaml 4.3.3, flatted 3.5.0, sharp 0.35.5, brace-expansion 1.1.20"
git push origin main
npm run zip
