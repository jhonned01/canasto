"use client";
import { useMemo, useState } from "react";
import { categorias, plano, productos, type Categoria } from "@/lib/productos";
import { Ficha } from "./Ficha";

export function Catalogo() {
  const [texto, setTexto] = useState("");
  const [cat, setCat] = useState<Categoria | "Todo">("Todo");
  const [orden, setOrden] = useState("sugerido");
  const lista = useMemo(() => {
    const palabras = plano(texto).split(/\s+/).filter(Boolean);
    const l = productos.filter((p) => (cat === "Todo" || p.categoria === cat) && palabras.every((w) => plano(`${p.nombre} ${p.categoria} ${p.resumen} ${p.detalle}`).includes(w)));
    if (orden === "menor") l.sort((a, b) => a.precio - b.precio);
    if (orden === "mayor") l.sort((a, b) => b.precio - a.precio);
    return l;
  }, [texto, cat, orden]);
  return (
    <section id="tienda" className="mx-auto max-w-[92rem] px-4 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Doce piezas, cinco esmaltes</h2>
        <div className="flex w-full flex-wrap gap-3 md:w-auto">
          <label className="relative min-w-48 flex-1 md:w-64">
            <span className="sr-only">Buscar pieza</span>
            <svg className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-suave" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" /></svg>
            <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Busca: taza, flores…" className="campo pl-12" />
          </label>
          <label><span className="sr-only">Ordenar</span>
            <select value={orden} onChange={(e) => setOrden(e.target.value)} className="campo font-medium"><option value="sugerido">Sugeridas</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option></select>
          </label>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Categorías">
        {(["Todo", ...categorias] as const).map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="min-h-11 rounded-full bg-nube px-5 font-semibold transition-colors hover:bg-linea aria-pressed:bg-tinta aria-pressed:text-white">{c}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{lista.length} piezas</p>
      {lista.length ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">{lista.map((p) => <Ficha key={p.slug} p={p} />)}</div>
      ) : (
        <div className="mt-8 rounded-3xl bg-nube px-6 py-16 text-center">
          <p className="text-2xl font-bold">No hay piezas con “{texto}”{cat !== "Todo" && ` en ${cat}`}</p>
          <button type="button" className="boton mt-5" onClick={() => { setTexto(""); setCat("Todo"); }}>Ver todas</button>
        </div>
      )}
    </section>
  );
}
