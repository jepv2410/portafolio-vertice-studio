const RAW_API_URL = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
const API_BASE = RAW_API_URL ? `${RAW_API_URL}/api` : '/api';

class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function requestJson(path, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });
    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await res.json()
      : null;

    if (!res.ok) {
      throw new ApiError(
        data?.error || `Error HTTP ${res.status}`,
        res.status,
        data
      );
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchInitialData() {
  const [productsRes, ordersRes] = await Promise.all([
    requestJson('/products', { method: 'GET' }),
    requestJson('/orders', { method: 'GET' }),
  ]);
  return {
    products: productsRes.products,
    orders: ordersRes.orders,
  };
}

export async function createOrderApi(payload) {
  return requestJson(
    '/orders',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
    8000
  );
}

export async function resetDemoApi() {
  return requestJson('/reset', { method: 'POST' }, 6000);
}

export { API_BASE, ApiError };
