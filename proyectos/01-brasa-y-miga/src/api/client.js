const DEFAULT_TIMEOUT_MS = 3500;
const API_BASE = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');

function buildUrl(path) {
  return `${API_BASE}${path}`;
}

async function requestJson(path, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(buildUrl(path), {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const data = isJson ? await response.json() : null;

    if (!response.ok) {
      const error = new Error(data?.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.isValidation = response.status >= 400 && response.status < 500;
      throw error;
    }

    if (!isJson) {
      throw new Error('La API no devolvió JSON.');
    }

    return data;
  } finally {
    window.clearTimeout(timer);
  }
}

export function fetchHealth() {
  return requestJson('/api/health');
}

export function fetchMenu() {
  return requestJson('/api/menu');
}

export function fetchOrders(limit = 10) {
  return requestJson(`/api/orders?limit=${limit}`);
}

export function createOrder(payload) {
  return requestJson(
    '/api/orders',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
    6000
  );
}
