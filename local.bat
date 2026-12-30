@echo off
setlocal

cd /d "%~dp0frontend"
if errorlevel 1 goto invalid_directory

if not exist "package.json" goto missing_project

where node >nul 2>nul
if errorlevel 1 goto missing_node

where npm >nul 2>nul
if errorlevel 1 goto missing_npm

if not exist "node_modules\.bin\vite.cmd" (
    echo Dependencias nao encontradas. Instalando...
    call npm install
    if errorlevel 1 goto install_failed
)

echo Iniciando o Feed Preview...
call npm run dev -- --host 127.0.0.1 --open
set "APP_EXIT_CODE=%ERRORLEVEL%"
if not "%APP_EXIT_CODE%"=="0" (
    echo.
    echo O servidor foi encerrado com erro %APP_EXIT_CODE%.
    pause
)
exit /b %APP_EXIT_CODE%

:invalid_directory
echo Nao foi possivel acessar a pasta frontend.
pause
exit /b 1

:missing_project
echo Nao encontrei frontend\package.json.
pause
exit /b 1

:missing_node
echo Node.js nao foi encontrado. Instale uma versao LTS e tente novamente.
pause
exit /b 1

:missing_npm
echo npm nao foi encontrado. Verifique a instalacao do Node.js.
pause
exit /b 1

:install_failed
echo A instalacao das dependencias falhou.
pause
exit /b 1
