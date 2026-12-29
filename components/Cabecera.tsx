"use client";
import Link from "next/link";
import { useEffect } from "react";
import { cuentas, useCarrito } from "@/lib/carrito";

export function Cabecera() {
  const lineas = useCarrito((s) => s.lineas);
  const { piezas } = cuentas(lineas);
  useEffect(() => { void useCarrito.persist.rehydrate(); }, []);
  return (
    <header className="sticky top-0 z-40 h-0">
      <div className="mx-auto flex max-w-[92rem] items-center justify-between gap-3 px-4 pt-4 sm:px-8">
        <Link href="/" className="rounded-full bg-white px-5 py-2 text-2xl font-extrabold tracking-tight shadow-[0_6px_24px_-8px_rgb(28_26_48/0.35)]">Loza</Link>
        <nav aria-label="Principal" className="flex items-center gap-1 rounded-full bg-white p-1 font-medium shadow-[0_6px_24px_-8px_rgb(28_26_48/0.35)]">
          <Link href="/#tienda" className="hidden rounded-full px-4 py-2 transition-colors hover:bg-nube sm:block">Piezas</Link>
          <Link href="/#pedir" className="hidden rounded-full px-4 py-2 transition-colors hover:bg-nube sm:block">Cómo pedir</Link>
          <Link id="icono-carrito" href="/carrito" scroll={false} aria-label={`Carrito, ${piezas} ${piezas === 1 ? "pieza" : "piezas"}`} className="flex items-center gap-2 rounded-full bg-tinta py-2 pl-4 pr-3 text-white transition-colors hover:bg-cobalto">
            Carrito
            <span key={piezas} className="late grid h-6 min-w-6 place-items-center rounded-full bg-mostaza px-1.5 text-sm font-bold text-tinta">{piezas}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
