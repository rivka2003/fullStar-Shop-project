const API_BASE = import.meta.env.VITE_API_BASE || "/api";

export async function handleProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  const data = await res.json();
  return data;
}

export async function fetchSingleProduct(productId) {
  if (!productId) return null;
  const res = await fetch(`${API_BASE}/products/${productId}`);
  if (!res.ok) throw new Error(`Failed to fetch product ${productId}: ${res.status}`);
  return res.json();
}
