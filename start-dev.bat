@echo off
REM Script para iniciar la aplicación frontend en Windows
REM Asegúrate de tener Node.js 20.9.0+ instalado

echo.
echo ════════════════════════════════════════
echo   Gestión de Pedidos - Frontend
echo ════════════════════════════════════════
echo.

REM Verificar Node.js
echo Verificando Node.js...
node -v > nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js no está instalado
    echo Descarga desde: https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js %NODE_VERSION% OK
echo.

REM Instalar dependencias si no existen
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install
    echo.
)

REM Verificar .env.local
if not exist ".env.local" (
    echo Creando .env.local...
    copy .env.example .env.local
    echo ✓ .env.local creado
    echo IMPORTANTE: Edita .env.local con la URL del backend
    echo.
)

REM Iniciar desarrollo
echo.
echo 🚀 Iniciando servidor de desarrollo...
echo    Frontend: http://localhost:3000
echo    Backend esperado: http://localhost:5000
echo.
echo Credenciales de prueba:
echo    Email: admin@example.com
echo    Password: password123
echo.
echo Presiona Ctrl+C para detener
echo ════════════════════════════════════════
echo.

call npm run dev
pause
