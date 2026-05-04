// Using relative path so it works regardless of which port Vite chooses (8080, 8081, etc.)
// Vite will proxy these requests to the backend server on port 3002
const API_URL = '/api/db';

export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    try {
      const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
      const response = await fetch(`${API_URL}${cleanEndpoint}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API GET failed: ${response.statusText}`);
      }
      return response.json();
    } catch (err) {
      console.warn('API GET failed:', err);
      throw err;
    }
  },

  post: async <T>(endpoint: string, data: any): Promise<T> => {
    try {
      const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
      const response = await fetch(`${API_URL}${cleanEndpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API POST failed: ${response.statusText}`);
      }
      return response.json();
    } catch (err) {
      console.error('API POST failed:', err);
      throw err;
    }
  },

  put: async <T>(endpoint: string, data: any): Promise<T> => {
    try {
      const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
      const response = await fetch(`${API_URL}${cleanEndpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API PUT failed: ${response.statusText}`);
      }
      return response.json();
    } catch (err) {
      console.error('API PUT failed:', err);
      throw err;
    }
  },

  patch: async <T>(endpoint: string, data: any): Promise<T> => {
    try {
      const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
      const response = await fetch(`${API_URL}${cleanEndpoint}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API PATCH failed: ${response.statusText}`);
      }
      return response.json();
    } catch (err) {
      console.error('API PATCH failed:', err);
      throw err;
    }
  },

  delete: async <T>(endpoint: string): Promise<T> => {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error(`API DELETE failed: ${response.statusText}`);
      return (response.status === 204 ? {} : await response.json()) as T;
    } catch (err) {
      console.error('API DELETE failed:', err);
      throw err;
    }
  }
};
