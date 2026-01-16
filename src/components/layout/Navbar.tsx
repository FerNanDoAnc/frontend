'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';

export default function Navbar() {
  const router = useRouter();
  const { isAuthenticated, clearAuth, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  const handleLogout = () => {
    clearAuth();
    router.push('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold">
          Gestión de Pedidos
        </Link>

        {isAuthenticated && (
          <div className="flex items-center space-x-6">
            <Link
              href="/dashboard"
              className="hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              Dashboard
            </Link>
            <Link
              href="/orders"
              className="hover:bg-blue-700 px-3 py-2 rounded transition"
            >
              Pedidos
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
            >
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
