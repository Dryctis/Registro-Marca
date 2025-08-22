export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function listBrands({ limit = 20, offset = 0, search = "" } = {}) {
  const q = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
    ...(search ? { search } : {}),
  });
  const r = await fetch(`${API}/api/brands?${q.toString()}`, { cache: "no-store" });
  if (!r.ok) throw new Error(await r.text());
  return r.json() as Promise<{ total: number; items: any[]; limit: number; offset: number; search?: string }>;
}

export async function createBrand(b: { brand_name: string; owner_name: string; status?: string }) {
  const r = await fetch(`${API}/api/brands`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(b),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function getBrand(id: number) {
  const r = await fetch(`${API}/api/brands/${id}`, { cache: "no-store" });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function updateBrand(id: number, patch: Partial<{ brand_name: string; owner_name: string; status: string }>) {
  const r = await fetch(`${API}/api/brands/${id}`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function deleteBrand(id: number) {
  const r = await fetch(`${API}/api/brands/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error(await r.text());
  return true;
}
