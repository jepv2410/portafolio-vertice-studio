const RAW_API_ORIGIN = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
const API_BASE = `${RAW_API_ORIGIN}/api`;

async function requestJson(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3500);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      const error = new Error(data?.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.isConflict = response.status === 409;
      error.data = data;
      throw error;
    }

    return data;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function checkApiHealth() {
  return requestJson('/health', { method: 'GET' });
}

export async function fetchCatalog() {
  return requestJson('/catalog', { method: 'GET' });
}

export async function fetchAppointments() {
  const data = await requestJson('/appointments', { method: 'GET' });
  return data.appointments || [];
}

export async function createAppointmentApi(payload) {
  const data = await requestJson('/appointments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.appointment;
}

export async function updateAppointmentStatusApi(code, status) {
  const data = await requestJson(`/appointments/${encodeURIComponent(code)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  return data.appointment;
}

export async function resetAppointmentsApi() {
  const data = await requestJson('/appointments/reset', {
    method: 'POST',
  });
  return data.appointments || [];
}
