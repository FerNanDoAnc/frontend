#!/bin/bash

# Script para iniciar la aplicación frontend
# Asegúrate de tener Node.js 20.9.0+ instalado

echo "════════════════════════════════════════"
echo "  Gestión de Pedidos - Frontend"
echo "════════════════════════════════════════"
echo ""

# Verificar Node.js
echo "✓ Verificando Node.js..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "✗ Error: Node.js 20.9.0+ es requerido"
    echo "  Descarga: https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js $(node -v) OK"
echo ""

# Instalar dependencias si no existen
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo ""
fi

# Verificar .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  Creando .env.local..."
    cp .env.example .env.local
    echo "✓ .env.local creado"
    echo "  IMPORTANTE: Edita .env.local con la URL del backend"
    echo ""
fi

# Iniciar desarrollo
echo "🚀 Iniciando servidor de desarrollo..."
echo "   Frontend: http://localhost:3000"
echo "   Backend esperado: http://localhost:5000"
echo ""
echo "Credenciales de prueba:"
echo "   Email: admin@example.com"
echo "   Password: password123"
echo ""
echo "Presiona Ctrl+C para detener"
echo "════════════════════════════════════════"
echo ""

npm run dev
