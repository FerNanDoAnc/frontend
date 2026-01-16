export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
  },
  ORDERS: {
    GET_ALL: '/api/pedidos',
    GET_ONE: (id: number) => `/api/pedidos/${id}`,
    CREATE: '/api/pedidos',
    UPDATE: (id: number) => `/api/pedidos/${id}`,
    DELETE: (id: number) => `/api/pedidos/${id}`,
  },
};

export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Inicio de sesión exitoso',
  LOGIN_ERROR: 'Error al iniciar sesión',
  ORDER_CREATED: 'Pedido creado exitosamente',
  ORDER_UPDATED: 'Pedido actualizado exitosamente',
  ORDER_DELETED: 'Pedido eliminado exitosamente',
  ERROR_GENERIC: 'Ocurrió un error, intenta de nuevo',
};

export const ORDER_STATES = ['Registrado', 'Procesando', 'Completado', 'Cancelado'];
