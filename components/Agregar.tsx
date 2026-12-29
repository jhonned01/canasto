"use client";
import { TOPE, useCantidad, useTienda, volar } from "@/lib/tienda";
import { Icono } from "./Iconos";

/** Como en la versión original: el botón se convierte en − 1 + cuando el producto ya está en la canasta. */
export function Agregar({ slug, nombre, grande, desde }: { slug: string; nombre: string; grande?: boolean; desde?: () => Element | null | undefined }) {
  const n = useCantidad(slug);
  const poner = useTienda((s) => s.poner);
  const alto = grande ? "h-14 text-lg" : "h-11";
  if (!n)
    return <button type="button" aria-label={`Agregar ${nombre}`} onClick={() => { poner(slug, 1); volar(desde?.()); }} className={`boton min-h-0 w-full ${alto}`}>Agregar</button>;
  const b = "grid aspect-square h-full place-items-center rounded-full bg-azul text-xl font-bold text-white transition-colors hover:bg-marino disabled:opacity-35";
  return (
    <div role="group" aria-label={`Cantidad de ${nombre}`} className={`flex w-full items-center justify-between rounded-full bg-[#dcebfb] p-1 ${alto}`}>
      <button type="button" className={b} aria-label={n === 1 ? `Quitar ${nombre}` : "Uno menos"} onClick={() => poner(slug, n - 1)}>−</button>
      <output key={n} className="late font-extrabold tabular-nums">{n}</output>
      <button type="button" className={b} disabled={n >= TOPE} aria-label="Uno más" onClick={() => poner(slug, n + 1)}>+</button>
    </div>
  );
}
export function Corazon({ slug, nombre, className = "" }: { slug: string; nombre: string; className?: string }) {
  const si = useTienda((s) => s.favoritos.includes(slug));
  const favorito = useTienda((s) => s.favorito);
  return <button type="button" aria-pressed={si} aria-label={`Guardar ${nombre} en favoritos`} onClick={() => favorito(slug)} className={`grid size-11 place-items-center rounded-full bg-white shadow-[0_4px_14px_-4px_rgb(4_40_90/0.35)] transition-colors ${si ? "text-[#d92d3a]" : "text-suave hover:text-tinta"} ${className}`}><span key={String(si)} className="late"><Icono n="corazon" lleno={si} /></span></button>;
}
