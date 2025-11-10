@echo off
title Luxor Web - Inicio
color 2f
echo =====================================================
echo           INICIANDO LUXOR WEB (CATALOGO)
echo =====================================================
echo.

REM Abre la carpeta del proyecto
cd /d "%~dp0"

REM Inicia servidor local si existe "index.html"
if exist index.html (
    echo Abriendo sitio web en el navegador...
    start "" "http://localhost:5500"
    echo.
    echo Si no se abre automáticamente, ingresá manualmente en:
    echo    http://localhost:5500
) else (
    echo No se encontró index.html en la carpeta actual.
    echo Asegurate de ejecutar este BAT dentro de la carpeta LuxorWeb.
    pause
    exit /b
)

REM Si tenés instalado live-server (Node.js)
echo Verificando si existe live-server...
where live-server >nul 2>nul
if %errorlevel%==0 (
    echo Iniciando servidor local con live-server...
    start cmd /k "live-server --port=5500"
) else (
    echo No se encontró live-server instalado.
    echo Si querés usarlo, ejecutá este comando una vez:
    echo    npm install -g live-server
    echo Luego podrás abrir el sitio con doble clic al BAT.
)

echo.
echo =====================================================
echo Luxor Web iniciado correctamente
echo =====================================================
pause
