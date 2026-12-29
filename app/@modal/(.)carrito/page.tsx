"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Carrito } from "@/components/Carrito";

/** Ruta interceptada: desde la tienda el carrito abre encima; con enlace directo es una página normal. */
export default function CarritoEnVentana() {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = antes; };
  }, []);
  return (
    <dialog ref={ref} className="cajon" aria-labelledby="titulo-carrito" onCancel={(e) => { e.preventDefault(); router.back(); }} onClick={(e) => { if (e.target === e.currentTarget) router.back(); }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-5 sm:p-6">
          <h2 id="titulo-carrito" className="text-3xl font-extrabold tracking-tight">Tu carrito</h2>
          <button type="button" onClick={() => router.back()} aria-label="Cerrar carrito" className="grid size-11 place-items-center rounded-full bg-nube transition-colors hover:bg-linea"><svg className="size-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        </div>
        <Carrito enVentana />
      </div>
    </dialog>
  );
}
