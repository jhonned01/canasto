"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, ViewTransition } from "react";
import { foto, precio, type Producto } from "@/lib/productos";
import { Agregar, Corazon } from "./Agregar";
import { Estrellas } from "./Iconos";

export function Ficha({ p, nivel: H = "h3" }: { p: Producto; nivel?: "h2" | "h3" }) {
  const img = useRef<HTMLImageElement>(null);
  return (
    <article className="ficha relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-hielo">
        <ViewTransition name={`p-${p.slug}`} share="morph" default="none">
          <Image ref={img} src={foto(p.slug)} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 22vw" className="foto recorte object-contain p-4 sm:p-6" />
        </ViewTransition>
      </div>
      <Corazon slug={p.slug} nombre={p.nombre} className="absolute right-2.5 top-2.5 z-10" />
      <p className="mt-3 text-xl font-extrabold tabular-nums">{precio(p.precio)}</p>
      <H className="mt-0.5 leading-snug"><Link href={`/producto/${p.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{p.nombre}</Link></H>
      <p className="text-sm text-suave">{p.marca}</p>
      <div className="mb-3 mt-1"><Estrellas valor={p.estrellas} opiniones={p.opiniones} /></div>
      <div className="relative z-10 mt-auto"><Agregar slug={p.slug} nombre={p.nombre} desde={() => img.current} /></div>
    </article>
  );
}
export const rejilla = "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4";
