"use client";
import Link from "next/link";
import { useEffect, useState, ViewTransition } from "react";
import { TOPE, useCarrito, volar } from "@/lib/carrito";
import { esmaltes, pesos, type Esmalte, type Producto } from "@/lib/productos";
import { Cantidad } from "./Cantidad";
import { Esmaltes } from "./Esmaltes";
import { Visor } from "./Visor";

export function Compra({ p }: { p: Producto }) {
  const [esmalte, setEsmalte] = useState<Esmalte>(p.esmalte);
  const [cantidad, setCantidad] = useState(1);
  const [puesta, setPuesta] = useState(false);
  const agregar = useCarrito((s) => s.agregar);
  // El esmalte escogido en el catálogo viaja en la dirección; la página sigue siendo estática.
  useEffect(() => {
    const e = new URLSearchParams(location.search).get("esmalte");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (e && e in esmaltes) setEsmalte(e as Esmalte);
  }, []);
  useEffect(() => { if (!puesta) return; const t = setTimeout(() => setPuesta(false), 2200); return () => clearTimeout(t); }, [puesta]);
  const elegir = (e: Esmalte) => { setEsmalte(e); history.replaceState(history.state, "", `?esmalte=${e}`); };
  return (
    <div className="grid min-[900px]:grid-cols-[1.25fr_1fr]">
      <div className="relative h-[58svh] min-h-88 overflow-hidden min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-svh" style={{ background: p.pared }}>
        <ViewTransition name={`pieza-${p.slug}`} share="morph" default="none"><div className="absolute inset-0"><Visor slug={p.slug} nombre={p.nombre} esmalte={esmalte} /></div></ViewTransition>
      </div>
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10 min-[900px]:py-28 xl:px-16">
        <Link href="/#tienda" className="w-fit font-semibold text-cobalto underline-offset-4 hover:underline">Todas las piezas</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">{p.nombre}</h1>
        <p className="mt-3 text-xl text-suave">{p.resumen}</p>
        <p className="mt-5 text-3xl font-bold">{pesos(p.precio)}</p>
        <p className="mt-7 font-semibold">Esmalte: <span className="font-normal">{esmaltes[esmalte].nombre}</span></p>
        <div className="-ml-1.5 mt-1"><Esmaltes grande valor={esmalte} alCambiar={elegir} nombre={p.nombre} /></div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Cantidad valor={cantidad} alCambiar={(n) => setCantidad(Math.min(TOPE, Math.max(1, n)))} minimo={1} nombre={p.nombre} />
          <button type="button" className="boton min-w-52 flex-1" onClick={() => { agregar(p.slug, esmalte, cantidad); volar(document.querySelector("#foto-pieza")); setPuesta(true); }}>
            <span key={String(puesta)} className="late">{puesta ? "Ya está en tu carrito" : `Agregar · ${pesos(p.precio * cantidad)}`}</span>
          </button>
          <span className="sr-only" role="status">{puesta ? `${p.nombre} está en tu carrito` : ""}</span>
        </div>
        <p className="mt-9 max-w-prose text-lg">{p.detalle}</p>
        <dl className="mt-7 grid gap-3 border-t border-linea pt-6">
          <div className="flex justify-between gap-4"><dt className="text-suave">Medidas</dt><dd className="text-right font-medium">{p.medidas}</dd></div>
          {p.cabe && <div className="flex justify-between gap-4"><dt className="text-suave">Le caben</dt><dd className="font-medium">{p.cabe}</dd></div>}
          <div className="flex justify-between gap-4"><dt className="text-suave">Cuidado</dt><dd className="text-right font-medium">Lavaplatos y microondas</dd></div>
        </dl>
      </div>
    </div>
  );
}
