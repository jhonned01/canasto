"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, ViewTransition } from "react";
import { useCarrito, volar } from "@/lib/carrito";
import { foto, pesos, type Producto } from "@/lib/productos";
import { Esmaltes } from "./Esmaltes";

export function Ficha({ p }: { p: Producto }) {
  const [esmalte, setEsmalte] = useState(p.esmalte);
  const [puesta, setPuesta] = useState(0);
  const agregar = useCarrito((s) => s.agregar);
  const img = useRef<HTMLImageElement>(null);
  return (
    <article className="ficha relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl" style={{ background: p.pared }}>
        <ViewTransition name={`pieza-${p.slug}`} share="morph" default="none">
          <Image ref={img} src={foto(p.slug, esmalte)} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 24vw" className="pieza object-contain" />
        </ViewTransition>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold leading-tight"><Link href={`/producto/${p.slug}?esmalte=${esmalte}`} className="after:absolute after:inset-0 after:rounded-3xl">{p.nombre}</Link></h3>
          <p className="mt-0.5 text-suave">{pesos(p.precio)}</p>
        </div>
        <button
          type="button" aria-label={`Agregar ${p.nombre} al carrito`}
          onClick={() => { agregar(p.slug, esmalte); volar(img.current); setPuesta((n) => n + 1); }}
          className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-tinta text-white transition-colors hover:bg-cobalto"
        >
          <svg key={puesta} className="late size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={puesta ? "M5 12.5l4.5 4.5L19 7.5" : "M12 5v14M5 12h14"} /></svg>
        </button>
      </div>
      <div className="relative z-10 -ml-1.5 mt-1.5 w-fit"><Esmaltes valor={esmalte} alCambiar={setEsmalte} nombre={p.nombre} /></div>
    </article>
  );
}
