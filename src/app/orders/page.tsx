'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { useOrdersStore } from '@/store/orders.store';
import ordersService from '@/services/orders.service';
import OrdersTable from '@/components/orders/OrdersTable';
import OrderForm from '@/components/orders/OrderForm';
import { Order, CreateOrderRequest } from '@/types';

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated, initialize } = useAuthStore();
  const {
    orders,
    loading,
    setOrders,
    addOrder,
    updateOrder,
    removeOrder,
    setLoading,
    setError,
  } = useOrdersStore();

  const [showForm, setShowForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    initialize();
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, router, initialize]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await ordersService.getAll();
      setOrders(data);
    } catch (err) {
      setError('Error al cargar pedidos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (data: CreateOrderRequest) => {
    try {
      setFormLoading(true);

      if (selectedOrder) {
        // Update
        const updated = await ordersService.update(selectedOrder.id, data);
        updateOrder(selectedOrder.id, updated);
      } else {
        // Create
        const created = await ordersService.create(data);
        addOrder(created);
      }

      setShowForm(false);
      setSelectedOrder(null);
      setError(null);
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || 'Error al guardar pedido';
      setError(errorMsg);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Deseas eliminar este pedido?')) {
      try {
        await ordersService.delete(id);
        removeOrder(id);
      } catch (err) {
        setError('Error al eliminar pedido');
      }
    }
  };

  const handleEdit = (order: Order) => {
    setSelectedOrder(order);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedOrder(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Pedidos</h1>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition"
          >
            Crear Nuevo Pedido
          </button>
        )}
      </div>

      {showForm && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {selectedOrder ? 'Editar Pedido' : 'Crear Nuevo Pedido'}
          </h2>
          <OrderForm
            order={selectedOrder}
            onSubmit={handleCreateOrUpdate}
            loading={formLoading}
            onCancel={handleCancel}
          />
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <OrdersTable
          orders={orders}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  );
}
