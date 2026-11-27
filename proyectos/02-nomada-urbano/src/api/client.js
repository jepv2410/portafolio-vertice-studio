const API_BASE = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');

export class ApiOfflineError extends Error {
  constructor(message = 'Backend SQLite no disponible') {
    super(message);
    this.name = 'ApiOfflineError';
  }
}

export class ApiHttpError extends Error {
  constructor(status, message, details = null) {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
    this.details = details;
  }
}

async function requestJson(path, options = {}) {
  const url = `${API_BASE}${path}`;
  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });
  } catch {
    throw new ApiOfflineError();
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  // Treat 502/503/504 proxy errors when backend isn't running as offline fallback
  if (response.status === 502 || response.status === 503 || response.status === 504) {
    throw new ApiOfflineError();
  }

  if (!response.ok) {
    throw new ApiHttpError(
      response.status,
      data?.error || `Error HTTP ${response.status}`,
      data?.details || null
    );
  }

  return data;
}

export function fetchHealth() {
  return requestJson('/api/health');
}

export function fetchProducts() {
  return requestJson('/api/products');
}

export function fetchOrders() {
  return requestJson('/api/orders');
}

export function submitOrder(orderPayload) {
  return requestJson('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderPayload)
  });
}

export function patchVariantStock(variantId, stock) {
  return requestJson(`/api/owner/variants/${encodeURIComponent(variantId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ stock })
  });
}

export function patchProductPaused(productId, paused) {
  return requestJson(`/api/owner/products/${encodeURIComponent(productId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ paused })
  });
}

export function postOwnerReset() {
  return requestJson('/api/owner/reset', {
    method: 'POST'
  });
}
