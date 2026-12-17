import { getSession } from './session.js';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// One helper for every request made with the Fetch API
export async function api(path, { method = 'GET', body } = {}) {
  const token = getSession()?.token;
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Please check that it is running.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // A 401 while holding a token means the login has expired
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event('session-expired'));
    }
    throw new Error(data.message || 'Request failed');
  }

  return data;
}
