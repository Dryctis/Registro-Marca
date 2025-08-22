"use client";

import { useEffect, useMemo, useState } from "react";
import { getBrand, updateBrand, deleteBrand } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import BrandUpdatedModal from "@/components/brands/BrandUpdatedModal";
import BrandDeleteModal from "@/components/brands/BrandDeleteModal";

type Brand = {
  id: number;
  brand_name: string;
  owner_name: string;
  status: "Pendiente" | "Aprobado" | "Rechazado" | string;
};

const STATUS: Brand["status"][] = ["Pendiente", "Aprobado", "Rechazado"];

export default function EditBrand() {
  const params = useParams<{ id: string | string[] }>();
  const router = useRouter();

  const id = useMemo(() => {
    const raw = Array.isArray(params?.id) ? params.id[0] : params?.id ?? "";
    const n = Number(raw);
    return Number.isFinite(n) ? n : NaN;
  }, [params]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [status, setStatus] = useState<Brand["status"]>("Pendiente");

  const [initial, setInitial] = useState<Pick<
    Brand,
    "brand_name" | "owner_name" | "status"
  > | null>(null);

  
  const [openSaved, setOpenSaved] = useState(false);

  
  const [openDelete, setOpenDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (!Number.isFinite(id)) {
          alert("ID inválido");
          router.push("/");
          return;
        }
        setLoading(true);
        const data = (await getBrand(id)) as Brand;
        if (!mounted) return;
        setBrandName(data.brand_name);
        setOwnerName(data.owner_name);
        setStatus((data.status as Brand["status"]) || "Pendiente");
        setInitial({
          brand_name: data.brand_name,
          owner_name: data.owner_name,
          status: (data.status as Brand["status"]) || "Pendiente",
        });
      } catch {
        alert("No se pudo cargar el registro.");
        router.push("/");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id, router]);

  const invalid = brandName.trim().length < 2 || ownerName.trim().length < 2;
  const changed =
    !!initial &&
    (initial.brand_name !== brandName.trim() ||
      initial.owner_name !== ownerName.trim() ||
      initial.status !== status);

  const canSave = !loading && !saving && !invalid && changed;

  async function onSave(e?: React.FormEvent) {
    e?.preventDefault();
    if (!Number.isFinite(id) || !canSave) return;
    try {
      setSaving(true);
      await updateBrand(id, {
        brand_name: brandName.trim(),
        owner_name: ownerName.trim(),
        status,
      });
      setOpenSaved(true);
      setInitial({
        brand_name: brandName.trim(),
        owner_name: ownerName.trim(),
        status,
      });
    } catch {
      alert("No se pudo guardar. Intenta nuevamente.");
    } finally {
      setSaving(false);
    }
  }

  
  function askDelete() {
    setOpenDelete(true);
  }

  
  async function confirmDelete() {
    if (!Number.isFinite(id)) return;
    try {
      setDeleting(true);
      await deleteBrand(id);
      setOpenDelete(false);
      router.push("/");
    } catch {
      alert("No se pudo eliminar. Intenta nuevamente.");
    } finally {
      setDeleting(false);
    }
  }

  
  useEffect(() => {
    function handler(ev: KeyboardEvent) {
      const isSave = (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s";
      if (isSave) {
        ev.preventDefault();
        if (canSave) onSave();
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [canSave]); 

  if (loading) {
    return (
      <main className="min-h-screen p-6 bg-[var(--muted-surface)] text-[var(--foreground)] font-display">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 h-7 w-64 animate-pulse rounded bg-[var(--border-color)]" />
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]">
            <div className="mb-3 h-10 w-full animate-pulse rounded bg-[var(--muted-surface)]" />
            <div className="mb-3 h-10 w-full animate-pulse rounded bg-[var(--muted-surface)]" />
            <div className="mb-6 h-10 w-full animate-pulse rounded bg-[var(--muted-surface)]" />
            <div className="flex items-center justify-between">
              <div className="h-9 w-24 animate-pulse rounded bg-[var(--muted-surface)]" />
              <div className="h-9 w-28 animate-pulse rounded bg-[var(--muted-surface)]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 bg-[var(--muted-surface)] text-[var(--foreground)] font-display">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-start justify-between">
          <h1 className="text-2xl font-semibold">Editar Registro #{id}</h1>
          <Link
            href="/"
            className="rounded-md px-3 py-2 transition
                       bg-[var(--color-warning-50)] text-[var(--color-warning-600)]
                       hover:opacity-90"
          >
            Volver
          </Link>
        </div>

        <form
          onSubmit={onSave}
          className="space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
        >
          <div>
            <label className="mb-1 block text-sm text-[var(--muted-text)]">Marca</label>
            <input
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Ej. VoltX"
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)]
                         px-3 py-2 text-[var(--foreground)]
                         placeholder-[var(--muted-text)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
            {brandName.trim().length < 2 && (
              <p className="mt-1 text-xs text-[var(--muted-text)]">Mínimo 2 caracteres.</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--muted-text)]">Titular</label>
            <input
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Ej. VoltX Energy Co."
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)]
                         px-3 py-2 text-[var(--foreground)]
                         placeholder-[var(--muted-text)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
            {ownerName.trim().length < 2 && (
              <p className="mt-1 text-xs text-[var(--muted-text)]">Mínimo 2 caracteres.</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--muted-text)]">Estado</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Brand["status"])}
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)]
                         px-3 py-2 text-[var(--foreground)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            >
              {STATUS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={askDelete}
              disabled={saving || deleting}
              className="rounded-md px-3 py-2 transition
                         bg-[var(--color-danger-50)] text-[var(--color-danger-600)]
                         hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Eliminar
            </button>

            <button
              type="submit"
              disabled={!canSave || deleting}
              className="rounded-md px-4 py-2 text-white transition
                         bg-[var(--cta-bg)] hover:bg-[var(--cta-bg-hover)]
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </form>
      </div>

      
      <BrandUpdatedModal
        open={openSaved}
        brandName={brandName}
        onAccept={() => {
          setOpenSaved(false);
          router.replace("/"); 
        }}
      />

      
      <BrandDeleteModal
        open={openDelete}
        brandName={brandName}
        loading={deleting}
        onCancel={() => setOpenDelete(false)}
        onConfirm={confirmDelete}
      />
    </main>
  );
}
