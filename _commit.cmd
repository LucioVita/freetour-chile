@echo off
cd /d E:\Carlos
git add -A
git commit -m "fix(build): bajar a Next 15.5.29 por incompatibilidad de glibc en Hostinger" -m "Los binarios @next/swc-linux-x64-gnu de Next 16 exigen GLIBC 2.30; el contenedor de build de Hostinger tiene 2.28, el compilador cae al fallback WASM y el build aborta con 'Build error occurred'. Next 15.5.29 solo pide GLIBC 2.17 y compila nativo. Se ajusta el script build (next build), eslint-config-next y se ignora lint durante el build."
git push origin main
