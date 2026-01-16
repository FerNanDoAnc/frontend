'use client';

import React, { useEffect, useState } from 'react';
import { Order, CreateOrderRequest } from '@/types';
import { ORDER_STATES } from '@/lib/constants';

interface OrderFormProps {
  order?: Order | null;
  onSubmit: (data: CreateOrderRequest) => void;
  loading?: boolean;
  onCancel: () => void;
}

export default function OrderForm({
  order,
  onSubmit,
  loading = false,
  onCancel,
}: OrderFormProps) {
  const [formData, setFormData] = useState<CreateOrderRequest>({
    numeroPedido: '',
    cliente: '',
    fecha: new Date().toISOString().split('T')[0],
    total: 0,
    estado: 'Registrado',
  });

  useEffect(() => {
    if (order) {
      setFormData({
        numeroPedido: order.numeroPedido,
        cliente: order.cliente,
        fecha: order.fecha,
        total: order.total,
        estado: order.estado,
      });
    }
  }, [order]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'total'
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (formData.total <= 0) {
      alert('El total debe ser mayor a 0');
      return;
    }

    if (!formData.numeroPedido.trim()) {
      alert('El número de pedido es requerido');
      return;
    }

    if (!formData.cliente.trim()) {
      alert('El cliente es requerido');
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Número de Pedido *
          </label>
          <input
            type="text"
            name="numeroPedido"
            value={formData.numeroPedido}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="PED-001"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cliente *
          </label>
          <input
            type="text"
            name="cliente"
            value={formData.cliente}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Juan Pérez"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha *
          </label>
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Total *
          </label>
          <input
            type="number"
            name="total"
            value={formData.total}
            onChange={handleChange}
            required
            step="0.01"
            min="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="250.75"
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Estado
          </label>
          <select
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            {ORDER_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition disabled:bg-gray-100"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? 'Guardando...' : order ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
}
