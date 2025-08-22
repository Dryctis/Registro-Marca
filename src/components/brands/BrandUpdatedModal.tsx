"use client";

import { useRef } from "react";
import Modal from "@/components/modal/Modal";

type Props = {
  open: boolean;
  brandName?: string;
  
  onAccept: () => void;
};

export default function BrandUpdatedModal({ open, brandName, onAccept }: Props) {
  
  const okRef = useRef<HTMLElement>(null);

  return (
    <Modal
      open={open}
      onClose={onAccept}
      title="¡Cambios guardados!"
      initialFocusRef={okRef}
      widthClassName="max-w-md"
    >
      <div className="p-1 text-[var(--foreground)]">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-success-50)]">
            
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-[var(--color-success-600)]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold">Actualización exitosa</h3>
        </div>

        <p className="text-sm text-[var(--muted-text)]">
          {brandName ? (
            <>La marca <b className="text-[var(--foreground)]">{brandName}</b> se actualizó correctamente.</>
          ) : (
            <>La marca se actualizó correctamente.</>
          )}
        </p>

        <div className="mt-5 flex items-center justify-end">
          <button
            ref={(el) => {
              if (el) okRef.current = el as unknown as HTMLElement;
            }}
            type="button"
            onClick={onAccept}
            className="rounded-md px-4 py-2 text-white
                       bg-[var(--color-success-600)] hover:opacity-90
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
          >
            Aceptar
          </button>
        </div>
      </div>
    </Modal>
  );
}
