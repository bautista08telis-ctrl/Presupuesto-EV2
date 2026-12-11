@echo off
title Subir JMEV EV2 a GitHub (Presupuesto-EV2)
cd /d "%~dp0"
echo Subiendo proyecto a https://github.com/bautista08telis-ctrl/Presupuesto-EV2 ...
echo (Si se abre la ventana de GitHub, inicia sesion una sola vez.)
git push -u origin main
echo.
echo Listo! Luego en GitHub entra a Settings -> Pages -> Source: GitHub Actions.
pause
