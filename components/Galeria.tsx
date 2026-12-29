"use client";
import Image from "next/image";
import { useRef, useState, ViewTransition } from "react";
import { foto } from "@/lib/productos";
import { Icono } from "./Iconos";

/** Carrusel sobre desplazamiento nativo: sirve con el dedo, el mouse, las miniaturas y el teclado. */
export function Galeria({ slug, nombre, fotos }: { slug: string; nombre: string; fotos: number }) {
  const [i, setI] = useState(0);
  const cinta = useRef<HTMLUListElement>(null);
  const ir = (n: number) => {
    const c = cinta.current!, k = (n + fotos) % fotos;
    c.scrollTo({ left: k * c.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const flecha = "absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_6px_20px_-6px_rgb(4_40_90/0.45)] transition-colors hover:bg-sol sm:grid";
  return (
    <div className="flex flex-col-reverse gap-3 lg:sticky lg:top-36 lg:flex-row">
      <ul className="flex gap-2.5 lg:flex-col">
        {Array.from({ length: fotos }, (_, n) => (
          <li key={n} className="flex-1 lg:flex-none"><button type="button" aria-label={`Ver foto ${n + 1} de ${fotos}`} aria-current={i === n ? "true" : undefined} onClick={() => ir(n)} className="relative block aspect-square w-full overflow-hidden rounded-2xl border-2 border-linea bg-white transition-colors aria-[current]:border-azul lg:w-20"><Image src={foto(slug, n + 1)} alt="" fill sizes="80px" className="object-contain p-1" /></button></li>
        ))}
      </ul>
      <div className="relative min-w-0 flex-1">
        <ul ref={cinta} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="sin-barra flex aspect-square snap-x snap-mandatory overflow-x-auto rounded-[2rem] bg-hielo lg:max-h-[calc(100svh-11rem)] lg:w-full">
          {Array.from({ length: fotos }, (_, n) => {
            const img = <Image id={n ? undefined : "foto-producto"} src={foto(slug, n + 1)} alt={`${nombre}, foto ${n + 1}`} fill preload={!n} sizes="(max-width: 1024px) 100vw, 50vw" className="recorte object-contain p-5 sm:p-10" />;
            return <li key={n} className="relative h-full w-full shrink-0 snap-center">{n ? img : <ViewTransition name={`p-${slug}`} share="morph" default="none">{img}</ViewTransition>}</li>;
          })}
        </ul>
        <button type="button" aria-label="Foto anterior" onClick={() => ir(i - 1)} className={`${flecha} left-4`}><Icono n="izquierda" /></button>
        <button type="button" aria-label="Foto siguiente" onClick={() => ir(i + 1)} className={`${flecha} right-4`}><Icono n="derecha" /></button>
      </div>
    </div>
  );
}
