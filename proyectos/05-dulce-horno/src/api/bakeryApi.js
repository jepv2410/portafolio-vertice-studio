const RAW_API_URL = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
const API_BASE = RAW_API_URL ? `${RAW_API_URL}/api` : '/api';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const err = new Error(data?.error || `HTTP ${response.status}`);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

export async function fetchInitialBakeryData() {
  const [health, readyRes, ordersRes] = await Promise.all([
    requestJson('/health'),
    requestJson('/ready-cakes'),
    requestJson('/orders'),
  ]);
  return {
    health,
    readyCakes: readyRes.readyCakes || [],
    orders: ordersRes.orders || [],
  };
}

export async function apiCreateOrder(payload) {
  return requestJson('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiUpdateOrderStatus(code, status) {
  return requestJson(`/orders/${encodeURIComponent(code)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function apiResetDemo() {
  return requestJson('/reset', {
    method: 'POST',
  });
}
