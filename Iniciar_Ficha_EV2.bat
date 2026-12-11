@echo off
title JMEV EV2 - Ficha Tecnica Interactiva 3D
cd /d "%~dp0"
echo Iniciando servidor local de la Ficha Tecnica JMEV EV2...
start "" http://localhost:4173
npm run preview -- --port 4173
pause
