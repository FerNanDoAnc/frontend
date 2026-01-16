'use client';

import React, { useEffect, useState } from 'react';
import { Order } from '@/types';
import { useOrdersStore } from '@/store/orders.store';

interface OrdersTableProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (id: number) => void;
  loading?: boolean;
}

export default function OrdersTable({
  orders,
  onEdit,
  onDelete,
  loading = false,
}: OrdersTableProps) {
  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Cargando pedidos...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No hay pedidos registrados</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2 text-left">ID</th>
            <th className="border px-4 py-2 text-left">Número</th>
            <th className="border px-4 py-2 text-left">Cliente</th>
            <th className="border px-4 py-2 text-left">Fecha</th>
            <th className="border px-4 py-2 text-right">Total</th>
            <th className="border px-4 py-2 text-left">Estado</th>
            <th className="border px-4 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{order.id}</td>
              <td className="border px-4 py-2 font-semibold">
                {order.numeroPedido}
              </td>
              <td className="border px-4 py-2">{order.cliente}</td>
              <td className="border px-4 py-2">
                {new Date(order.fecha).toLocaleDateString('es-ES')}
              </td>
              <td className="border px-4 py-2 text-right">
                ${order.total.toFixed(2)}
              </td>
              <td className="border px-4 py-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.estado === 'Completado'
                      ? 'bg-green-100 text-green-800'
                      : order.estado === 'Cancelado'
                      ? 'bg-red-100 text-red-800'
                      : order.estado === 'Procesando'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {order.estado}
                </span>
              </td>
              <td className="border px-4 py-2 text-center space-x-2">
                <button
                  onClick={() => onEdit(order)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(order.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
