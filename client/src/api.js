const BASE_URL = 'http://localhost:3000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || `Terjadi kesalahan (${res.status})`);
  }
  return data;
}

export const getProducts = () => request('/products');

export const getProduct = (id) => request(`/products/${id}`);

export const createProduct = (body) =>
  request('/products', { method: 'POST', body: JSON.stringify(body) });

export const updateProduct = (id, body) =>
  request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) });

export const deleteProduct = (id) =>
  request(`/products/${id}`, { method: 'DELETE' });
