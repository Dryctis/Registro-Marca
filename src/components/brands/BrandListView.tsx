"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import ClickSpark from "@/components/click-spark";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import BrandDeleteModal from "@/components/brands/BrandDeleteModal";

type Brand = {
  id: number | string;
  brand_name: string;
  owner_name: string;
  status: string;
};

type Props = {
  items: Brand[];
  total: number;
  limit: number;
  offset: number;
  loading: boolean;
  search: string;
  onSearch: (v: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onDelete: (id: number | string) => Promise<void> | void;
  onChangePageSize: (n: number) => void;
};

const STATUS_COLOR: Record<string, string> = {
  Aprobado: "bg-[var(--color-success-50)] text-[var(--color-success-600)]",
  Rechazado: "bg-[var(--color-danger-50)] text-[var(--color-danger-600)]",
  default: "bg-[var(--color-accent-50)] text-[var(--color-warning-600)]",
};

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLOR[status] ?? STATUS_COLOR.default;
  return <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded-full ${color}`}>{status}</span>;
}

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconEdit(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M12 20h9" strokeLinecap="round" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5z" strokeLinejoin="round" />
    </svg>
  );
}

function IconTrash(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M3 6h18" strokeLinecap="round" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
    </svg>
  );
}

export default function BrandListView({
  items,
  total,
  limit,
  offset,
  loading,
  search,
  onSearch,
  onPrev,
  onNext,
  onDelete,
  onChangePageSize,
}: Props) {
  const [openDelete, setOpenDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [targetId, setTargetId] = useState<number | string | null>(null);
  const [targetName, setTargetName] = useState<string>("");

  const theadRef = useRef<HTMLTableSectionElement>(null);
  const tbodyRef = useRef<HTMLTableSectionElement>(null);
  const [rowH, setRowH] = useState(44);
  const [headH, setHeadH] = useState(44);

  useEffect(() => {
    const th = theadRef.current as HTMLElement | null;
    const tb = tbodyRef.current as HTMLElement | null;
    if (th) setHeadH(th.offsetHeight || 44);
    if (tb) {
      const firstRow = tb.querySelector("tr") as HTMLElement | null;
      if (firstRow) setRowH(firstRow.offsetHeight || 44);
    }
  }, [items, limit, loading]);

  function askDelete(id: number | string, name: string) {
    setTargetId(id);
    setTargetName(name);
    setOpenDelete(true);
  }

  async function confirmDelete() {
    if (targetId == null) return;
    try {
      setDeleting(true);
      await onDelete(targetId);
      setOpenDelete(false);
    } finally {
      setDeleting(false);
      setTargetId(null);
      setTargetName("");
    }
  }

  const PAGE_SIZES = [5, 10, 15];
  const visibleRows = Math.min(limit, items.length || limit);
  const containerMaxH = headH + rowH * visibleRows + 40; 

  return (
    <main className="font-display p-6 min-h-screen bg-[var(--muted-surface)] text-[var(--foreground)]">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-xl p-5 mb-5 text-white bg-[var(--cta-bg)] shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl">Registro de Marca</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle variant="hero" />
              <ClickSpark className="h-10" sparkColor="var(--color-success-500)" sparkRadius={26} sparkCount={12}>
                <Link
                  href="/brands/new"
                  className="inline-flex items-center bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded-lg shadow transition"
                >
                  Nuevo
                </Link>
              </ClickSpark>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center">
              <IconSearch />
            </span>
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Buscar por marca o titular…"
              className="pl-9 pr-3 py-2 w-full rounded-lg border bg-[var(--surface)] border-[var(--border-color)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
          </div>
          <p className="text-xs mt-1 text-[var(--muted-text)]">
            Mostrando {Math.min(limit, Math.max(0, total - offset))} de {total}
          </p>
        </div>

        <div className="relative rounded-xl overflow-hidden shadow-[var(--shadow-card)] bg-[var(--surface)] border border-[var(--border-color)]">
          <div className="overflow-auto pb-10" style={{ maxHeight: containerMaxH }}>
            <table className="w-full text-sm">
              <thead ref={theadRef} className="bg-[var(--muted-surface)] sticky top-0 z-10">
                <tr>
                  <th className="text-left p-3">#</th>
                  <th className="text-left p-3">Marca</th>
                  <th className="text-left p-3">Titular</th>
                  <th className="text-left p-3">Estado</th>
                  <th className="text-left p-3 w-56">Acciones</th>
                </tr>
              </thead>

              <tbody ref={tbodyRef}>
                {loading ? (
                  <tr>
                    <td className="p-4" colSpan={5}>Cargando…</td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td className="p-4" colSpan={5}>Sin resultados</td>
                  </tr>
                ) : (
                  items.map((it, idx) => (
                    <motion.tr
                      key={it.id}
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ amount: 0.25, once: false }}
                      transition={{ duration: 0.18, delay: Math.min(idx * 0.02, 0.25) }}
                      className="border-t border-[var(--border-color)] odd:bg-[var(--surface)] even:bg-[var(--muted-surface)]
                                 hover:[background:color(display-p3_0.15_0.15_0.2_/_0.05)] transition"
                    >
                      <td className="p-3 leading-6">{offset + idx + 1}</td>
                      <td className="p-3 leading-6 font-medium">{it.brand_name}</td>
                      <td className="p-3 leading-6">{it.owner_name}</td>
                      <td className="p-3 leading-6"><StatusBadge status={it.status} /></td>
                      <td className="p-3 leading-6">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/brands/${it.id}/edit`}
                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[var(--border-color)]
                                       bg-[var(--surface)] text-[var(--color-success-600)]
                                       hover:bg-[var(--color-success-50)] transition
                                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                            aria-label={`Editar ${it.brand_name}`}
                          >
                            <IconEdit className="w-4 h-4" />
                            <span>Editar</span>
                          </Link>
                          <button
                            onClick={() => askDelete(it.id, it.brand_name)}
                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[var(--border-color)]
                                       bg-[var(--surface)] text-[var(--color-danger-600)]
                                       hover:bg-[var(--color-danger-50)] transition
                                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                            aria-label={`Eliminar ${it.brand_name}`}
                          >
                            <IconTrash className="w-4 h-4" />
                            <span>Eliminar</span>
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[var(--muted-surface)] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--muted-surface)] to-transparent" />
        </div>

        <div className="p-3 flex flex-wrap items-center gap-3 border-t border-[var(--border-color)] bg-[var(--muted-surface)] mt-2 rounded-b-xl">
          <div className="flex items-center gap-2">
            <button
              disabled={offset === 0}
              onClick={onPrev}
              className="px-3 py-2 border border-[var(--border-color)] rounded disabled:opacity-50
                         hover:bg-[var(--muted-surface)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            >
              Atrás
            </button>
            <button
              disabled={offset + limit >= total}
              onClick={onNext}
              className="px-3 py-2 border border-[var(--border-color)] rounded disabled:opacity-50
                         hover:bg-[var(--muted-surface)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            >
              Siguiente
            </button>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-[var(--muted-text)]">Mostrar</span>
            <select
              value={limit}
              onChange={(e) => onChangePageSize(Number(e.target.value))}
              className="h-8 rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
              aria-label="Elegir cantidad por página"
            >
              {PAGE_SIZES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <span className="text-xs text-[var(--muted-text)]">por página</span>
          </div>

          <span className="text-xs text-[var(--muted-text)]">Total: {total}</span>
        </div>
      </div>

      <BrandDeleteModal
        open={openDelete}
        brandName={targetName}
        loading={deleting}
        onCancel={() => setOpenDelete(false)}
        onConfirm={confirmDelete}
      />
    </main>
  );
}
