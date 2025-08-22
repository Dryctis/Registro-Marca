"use client";

import { useRef } from "react";
import Modal from "@/components/modal/Modal";

type Props = {
  open: boolean;
  brandName?: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function BrandDeleteModal({
  open,
  brandName,
  loading = false,
  onCancel,
  onConfirm,
}: Props) {
 
  const cancelRef = useRef<HTMLElement>(null);

  return (
    <Modal open={open} onClose={onCancel} initialFocusRef={cancelRef}>
      <div className="p-5 text-[var(--foreground)]">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-danger-50)]">
            
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.72-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold">¿Eliminar marca?</h3>
        </div>

        <p className="text-sm text-[var(--muted-text)]">
          Esta acción no se puede deshacer. {brandName ? <>Se eliminará <b className="text-[var(--foreground)]">{brandName}</b>.</> : <>Se eliminará el registro.</>}
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            ref={(el) => { if (el) cancelRef.current = el as unknown as HTMLElement; }}
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-md px-3 py-2 transition
                       bg-[var(--color-warning-50)] text-[var(--color-warning-600)]
                       hover:opacity-90 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="rounded-md px-3 py-2 transition
                       bg-[var(--color-danger-600)] text-white hover:opacity-90
                       disabled:opacity-50"
          >
            {loading ? "Eliminando…" : "Eliminar"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
