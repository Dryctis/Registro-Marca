"use client";

import Modal from "@/components/modal/Modal";

type Props = {
  open: boolean;
  brandName?: string;

  onAccept: () => void;
};

export default function BrandCreatedModal({ open, brandName, onAccept }: Props) {
  return (
    <Modal
      open={open}
      onClose={onAccept}
      title="¡Marca creada!"
      widthClassName="max-w-md"
      footer={
        <div className="mt-2 flex justify-end">
          <button
            onClick={onAccept}
            className="rounded-md px-4 py-2 text-white
                       bg-[var(--color-success-600)] hover:opacity-90
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
          >
            Aceptar
          </button>
        </div>
      }
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-success-50)]">
        
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-[var(--color-success-600)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="flex-1">
          <p className="mb-1">
            La marca <b>{brandName ?? "—"}</b> se creó correctamente.
          </p>
          <p className="text-sm text-[var(--muted-text)]">Puedes continuar.</p>
        </div>
      </div>
    </Modal>
  );
}
