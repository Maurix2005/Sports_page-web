import { ENV } from '../config/ENV';

export async function apiFetch(endpoint, options = {}) {
  const userToken = localStorage.getItem('userToken');

  const headers = {
    'Content-Type': 'application/json',
    'x-api-token': ENV.APP_TOKEN, // Primer JWT (Aplicación Cliente)
    ...(userToken && { Authorization: `Bearer ${userToken}` }), // Segundo JWT (Usuario)
    ...options.headers,
  };

  // Evitar dobles diagonales // en la URL
  const baseUrl = ENV.API_URL?.replace(/\/$/, '') || '';
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  let response;
  try {
    response = await fetch(`${baseUrl}${cleanEndpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. Revisa tu conexión.');
  }

  // 401 Unauthorized: limpia sesión y manda al login (excepto en el propio login)
  if (response.status === 401 && !cleanEndpoint.includes('/auth/login')) {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userSession');
    window.location.href = '/login';
    throw new Error('Sesión expirada. Redirigiendo al login...');
  }

  // 403 Forbidden
  if (response.status === 403) {
    alert('Acceso restringido (403): No tienes permisos para realizar esta acción.');
    throw new Error('Acceso prohibido');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const defaultMessages = {
      404: 'Recurso no encontrado (404).',
      500: 'Error interno del servidor (500). Intenta más tarde.',
    };
    throw new Error(
      data?.message ||
        defaultMessages[response.status] ||
        `Error HTTP: ${response.status}`
    );
  }

  return data;
}