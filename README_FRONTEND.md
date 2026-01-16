# Gestión de Pedidos - Frontend (Next.js)

Aplicación frontend profesional con Next.js, TypeScript, Tailwind CSS y autenticación JWT para la gestión de pedidos.

## 🚀 Características

- ✅ Autenticación con JWT Bearer Token
- ✅ CRUD completo de Pedidos
- ✅ Estado de persistencia con Zustand
- ✅ Llamadas API con Axios e interceptores
- ✅ Validación de datos en formularios
- ✅ Interfaz responsive con Tailwind CSS
- ✅ Manejo robusto de errores
- ✅ Estructura modular y escalable

## 📋 Requisitos

- Node.js 20.9.0+
- npm 8.0.0+
- Backend API corriendo en `http://localhost:5000`

## 📦 Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local

# 3. Ejecutar en desarrollo
npm run dev
```

## 🏃 Ejecutar la Aplicación

```bash
# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar build
npm start

# Linting
npm run lint
```

La aplicación estará disponible en: `http://localhost:3000`

## 🔐 Credenciales de Prueba

```
Email: admin@example.com
Password: password123
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Rutas y páginas
│   ├── login/             # Página de login
│   ├── dashboard/         # Dashboard principal
│   ├── orders/            # Gestión de pedidos
│   ├── layout.tsx         # Layout raíz
│   └── page.tsx          # Página de inicio
├── components/            # Componentes reutilizables
│   ├── auth/             # Componentes de autenticación
│   ├── orders/           # Componentes de pedidos
│   └── layout/           # Componentes de layout
├── lib/                   # Utilidades y configuración
│   ├── api-client.ts     # Cliente Axios con interceptores
│   └── constants.ts      # Constantes y endpoints
├── services/             # Servicios de API
│   ├── auth.service.ts   # Servicio de autenticación
│   └── orders.service.ts # Servicio de pedidos
├── store/                # Estado global (Zustand)
│   ├── auth.store.ts     # Store de autenticación
│   └── orders.store.ts   # Store de pedidos
└── types/                # Tipos TypeScript
    └── index.ts          # Tipos de la aplicación
```

## 🔄 Flujo de Autenticación

1. Usuario ingresa credenciales en `/login`
2. API retorna JWT token
3. Token se guarda en cookies y Zustand store
4. Axios interceptor agrega token a todas las requests
5. Respuesta 401 redirige a login automáticamente

## 📡 Endpoints de API

### Autenticación
```
POST /auth/login
Body: { email, password }
Response: { token, expiresIn }
```

### Pedidos
```
GET /api/pedidos                 # Listar todos
GET /api/pedidos/{id}           # Obtener uno
POST /api/pedidos               # Crear
PUT /api/pedidos/{id}           # Actualizar
DELETE /api/pedidos/{id}        # Eliminar
```

## 🔧 Configuración

Editar `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_NAME=Gestión de Pedidos
```

## 🛠️ Dependencias Principales

- **next** - Framework React
- **axios** - Cliente HTTP
- **zustand** - State management
- **js-cookie** - Manejo de cookies
- **tailwindcss** - Estilos CSS
- **typescript** - Type safety

## 🚨 Validaciones

### Pedidos
- Número de pedido: Requerido, único
- Cliente: Requerido, mínimo 3 caracteres
- Fecha: Requerida, formato YYYY-MM-DD
- Total: Requerido, debe ser > 0
- Estado: Registrado, Procesando, Completado, Cancelado

## 📝 Notas de Desarrollo

- Usar componentes funcionales con hooks
- Mantener lógica de estado en stores de Zustand
- Centralizar llamadas API en services
- Componentes con 'use client' para interactividad
- Mantener types seguros con TypeScript

## 🤝 Contribuciones

Estructura clara para mantener el código limpio y escalable.

## 📄 Licencia

MIT
