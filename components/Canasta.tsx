"use client";
import Image from "next/image";
import Link from "next/link";
import { foto, porSlug, precio } from "@/lib/productos";
import { sumar, useTienda } from "@/lib/tienda";
import { Agregar } from "./Agregar";
import { Icono } from "./Iconos";

/** La misma canasta en la ventana y en la página completa. En ventana, salir reemplaza la entrada del historial. */
export function Canasta({ enVentana }: { enVentana?: boolean }) {
  const { lineas, listo } = useTienda();
  const { total } = sumar(lineas);
  if (!listo) return <div className="flex-1" />;
  if (!lineas.length)
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <span className="grid size-28 place-items-center rounded-full bg-hielo text-azul"><Icono n="canasta" className="size-14" /></span>
        <p className="mt-5 text-2xl font-extrabold">Tu canasta está vacía</p>
        <Link href="/buscar" replace={enVentana} className="boton mt-5">Ver productos</Link>
      </div>
    );
  return (
    <>
      <ul className="min-h-0 flex-1 divide-y divide-linea overflow-y-auto px-5 sm:px-7">
        {lineas.map((l) => {
          const p = porSlug(l.slug)!;
          return (
            <li key={l.slug} className="flex gap-4 py-5">
              <div className="relative size-24 shrink-0 rounded-2xl bg-hielo sm:size-28"><Image src={foto(p.slug)} alt="" fill sizes="112px" className="recorte object-contain p-2" /></div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div><Link href={`/producto/${p.slug}`} replace={enVentana} className="font-bold leading-tight hover:underline">{p.nombre}</Link><p className="mt-0.5 text-sm text-suave">{precio(p.precio)} cada uno</p></div>
                <div className="flex items-center justify-between gap-4 sm:justify-end"><div className="w-32"><Agregar slug={p.slug} nombre={p.nombre} /></div><b className="min-w-24 text-right tabular-nums">{precio(p.precio * l.cantidad)}</b></div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-linea p-5 sm:px-7">
        <p className="flex items-baseline justify-between text-2xl font-extrabold"><span>Total</span><span className="tabular-nums">{precio(total)}</span></p>
        <p className="text-right font-semibold text-[#0b7a3b]">Envío gratis</p>
        <Link href="/pedido" replace={enVentana} className="boton mt-3 min-h-14 w-full text-lg">Hacer el pedido</Link>
      </div>
    </>
  );
}
