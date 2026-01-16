'use client';

import React from 'react';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-500">
      <div className="w-full max-w-md bg-white rounded-lg shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Gestión de Pedidos
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Ingresa tus credenciales para continuar
        </p>

        <LoginForm />

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Credenciales de prueba:</p>
          <p className="font-mono text-gray-800 mt-2">
            Email: <strong>admin@example.com</strong>
          </p>
          <p className="font-mono text-gray-800">
            Password: <strong>password123</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
