// src/lib/api.ts

// — Normalizador robusto del base URL —
// - Quita espacios
// - Remueve barras iniciales (evita "/dominio.com" → ruta relativa)
// - Agrega "https://" si falta esquema
// - Remueve barras finales
function normalizeApiBase(raw: string): string {
  const t = (raw ?? "").trim();
  if (!t) return "http://localhost:8000";
  const noLeadingSlash = t.replace(/^\/+/, "");         // <-- arregla tu caso
  const withScheme = /^https?:\/\//i.test(noLeadingSlash)
    ? noLeadingSlash
    : `https://${noLeadingSlash}`;
  return withScheme.replace(/\/+$/, "");
}

export const API = normalizeApiBase(process.env.NEXT_PUBLIC_API_URL || "");

// Tipos
export type BrandStatus = string;

export interface Brand {
  id: number;
  brand_name: string;
  owner_name: string;
  status: BrandStatus;
  created_at?: string;
  updated_at?: string;
}

export interface BrandListResponse {
  total: number;
  items: Brand[];
  limit: number;
  offset: number;
  search?: string;
}

export interface BrandCreate {
  brand_name: string;
  owner_name: string;
  status?: BrandStatus;
}

export interface BrandUpdate {
  brand_name?: string;
  owner_name?: string;
  status?: BrandStatus;
}

// Helper de respuesta
const handleResponse = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const text = await res.text();
    try {
      const j = text ? JSON.parse(text) : null;
      throw new Error(j?.detail || text || `HTTP ${res.status}`);
    } catch {
      throw new Error(text || `HTTP ${res.status}`);
    }
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
};

// API calls
export async function listBrands(
  { limit = 20, offset = 0, search = "" }: { limit?: number; offset?: number; search?: string } = {}
): Promise<BrandListResponse> {
  const qs = new URLSearchParams({
    limit: String(Math.max(1, Math.min(100, limit))),
    offset: String(Math.max(0, offset)),
    ...(search.trim() ? { search: search.trim() } : {}),
  });

  const res = await fetch(`${API}/api/brands?${qs.toString()}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  return handleResponse<BrandListResponse>(res);
}

export async function createBrand(b: BrandCreate): Promise<Brand> {
  const res = await fetch(`${API}/api/brands`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(b),
  });
  return handleResponse<Brand>(res);
}

export async function getBrand(id: number): Promise<Brand> {
  const res = await fetch(`${API}/api/brands/${id}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  return handleResponse<Brand>(res);
}

export async function updateBrand(id: number, patch: BrandUpdate): Promise<Brand> {
  const clean = Object.fromEntries(
    Object.entries(patch).filter(([, v]) => v !== undefined && v !== null)
  );
  const res = await fetch(`${API}/api/brands/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(clean),
  });
  return handleResponse<Brand>(res);
}

export async function deleteBrand(id: number): Promise<void> {
  const res = await fetch(`${API}/api/brands/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });
  await handleResponse<void>(res);
}
