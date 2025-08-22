"use client";

import { useState } from "react";
import Link from "next/link";
import { createBrand } from "@/lib/api";
import { useRouter } from "next/navigation";
import Stepper, { Step } from "@/components/stepper/Stepper";
import BrandCreatedModal from "@/components/brands/BrandCreatedModal";

export default function NewBrand() {
  const [currentStep, setCurrentStep] = useState(1);
  const [brand_name, setBrand] = useState("");
  const [owner_name, setOwner] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  const canNext1 = brand_name.trim().length >= 2;
  const canNext2 = owner_name.trim().length >= 2;
  const nextDisabled =
    (currentStep === 1 && !canNext1) || (currentStep === 2 && !canNext2);

  async function onCreate() {
    try {
      await createBrand({ brand_name, owner_name, status: "Pendiente" });
      setModalOpen(true); 
    } catch {
      alert("No se pudo crear la marca. Intenta nuevamente.");
    }
  }

  
  function handleAccept() {
    setModalOpen(false);
    router.replace("/"); 
  }

  return (
    <main className="min-h-screen p-6 bg-[var(--muted-surface)] text-[var(--foreground)] font-display">
      
      <div className="mx-auto mb-4 flex w-full max-w-2xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2
                     bg-[var(--color-warning-50)] text-[var(--color-warning-600)]
                     hover:opacity-90 transition"
        >
          ← Volver
        </Link>
        <span />
      </div>

      <Stepper
        initialStep={1}
        onStepChange={setCurrentStep}
        onFinalStepCompleted={onCreate}
        backButtonText="Atrás"
        nextButtonText="Siguiente"
        finalButtonText="Crear"
        nextButtonProps={{ disabled: nextDisabled }}
        className="mx-auto"
        
        contentClassName="min-h-[6rem] sm:min-h-[7rem]"
      >
        <Step>
          <h2 className="text-xl font-semibold mb-2">Marca a registrar</h2>
          <p className="text-sm text-[var(--muted-text)] mb-3">
            Ingresa el nombre de la marca.
          </p>
          <input
            value={brand_name}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Ej. VoltX"
            className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-3 py-2
                       text-[var(--foreground)] placeholder-[var(--muted-text)]
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
          />
          {!canNext1 && (
            <p className="mt-2 text-xs text-[var(--muted-text)]">
              Mínimo 2 caracteres.
            </p>
          )}
        </Step>

        <Step>
          <h2 className="text-xl font-semibold mb-2">Titular de la marca</h2>
          <p className="text-sm text-[var(--muted-text)] mb-3">
            Persona o empresa propietaria.
          </p>
          <input
            value={owner_name}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Ej. VoltX Energy Co."
            className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-3 py-2
                       text-[var(--foreground)] placeholder-[var(--muted-text)]
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
          />
          {!canNext2 && (
            <p className="mt-2 text-xs text-[var(--muted-text)]">
              Mínimo 2 caracteres.
            </p>
          )}
        </Step>

        <Step>
          <h2 className="text-xl font-semibold mb-2">Resumen</h2>
          <div className="rounded-md border border-[var(--border-color)] bg-[var(--muted-surface)] p-4">
            <p className="mb-1">
              <b className="text-[var(--muted-text)]">Marca:</b>{" "}
              {brand_name || <span className="opacity-60">—</span>}
            </p>
            <p className="mb-1">
              <b className="text-[var(--muted-text)]">Titular:</b>{" "}
              {owner_name || <span className="opacity-60">—</span>}
            </p>
            <p className="mb-0">
              <b className="text-[var(--muted-text)]">Estado inicial:</b> Pendiente
            </p>
          </div>
          <p className="text-xs text-[var(--muted-text)] mt-2">
            Revisa los datos y presiona <b>Crear</b>.
          </p>
        </Step>
      </Stepper>

      
      <BrandCreatedModal
        open={modalOpen}
        brandName={brand_name}
        onAccept={handleAccept}
      />
    </main>
  );
}
