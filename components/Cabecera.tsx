"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { buscar, departamentos, foto, precio } from "@/lib/productos";
import { sumar, useTienda } from "@/lib/tienda";
import { Icono } from "./Iconos";

function Buscador() {
  const router = useRouter();
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const halla = texto.trim().length > 1 ? buscar(texto) : [];
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setAbierto(false);
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(`/buscar?q=${encodeURIComponent(texto.trim())}`);
  };
  return (
    <form
      role="search" onSubmit={enviar}
      onFocus={() => setAbierto(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setAbierto(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") setAbierto(false); }}
      className="relative order-last w-full md:order-none md:w-auto md:flex-1"
    >
      <div className="flex h-12 items-center rounded-full bg-white pr-1 focus-within:ring-3 focus-within:ring-sol">
        <input type="search" name="q" value={texto} onChange={(e) => { setTexto(e.target.value); setAbierto(true); }} autoComplete="off" aria-label="Buscar productos" placeholder="Busca lo que quieras" className="h-full min-w-0 flex-1 rounded-full bg-transparent px-5 text-tinta outline-none! [box-shadow:none]! placeholder:text-suave" />
        <button aria-label="Buscar" className="grid size-10 place-items-center rounded-full bg-sol text-marino transition-colors hover:bg-[#ffd35c]"><Icono n="buscar" /></button>
      </div>
      {abierto && halla.length > 0 && (
        <ul className="absolute inset-x-0 top-14 z-50 overflow-hidden rounded-3xl bg-white p-2 text-tinta shadow-[0_24px_60px_-16px_rgb(4_40_90/0.5)]">
          {halla.slice(0, 5).map((p) => (
            <li key={p.slug}><Link href={`/producto/${p.slug}`} onClick={() => setAbierto(false)} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-hielo">
              <Image src={foto(p.slug)} alt="" width={48} height={48} className="size-12 object-contain" /><span className="flex-1 leading-tight">{p.nombre}</span><b className="whitespace-nowrap">{precio(p.precio)}</b>
            </Link></li>
          ))}
          <li><button className="w-full rounded-2xl p-3 text-left font-semibold text-azul hover:bg-hielo">{halla.length === 1 ? "Ver el resultado" : `Ver los ${halla.length} resultados`}</button></li>
        </ul>
      )}
    </form>
  );
}

export function Cabecera() {
  const { lineas, favoritos } = useTienda();
  const { total, unidades } = sumar(lineas);
  useEffect(() => { void useTienda.persist.rehydrate(); }, []);
  return (
    <header className="sticky top-0 z-40 bg-azul text-white">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 md:py-4">
        <Link href="/" className="mr-auto flex items-center gap-2 text-[1.7rem] font-extrabold tracking-tight md:mr-0"><span className="text-sol"><Icono n="canasta" className="size-8" /></span>Canasto</Link>
        <Buscador />
        <Link href="/favoritos" className="flex items-center gap-2 rounded-full p-2 font-semibold hover:bg-white/15" aria-label={`Favoritos, ${favoritos.length}`}><Icono n="corazon" lleno={favoritos.length > 0} className="size-6" /><span className="hidden lg:inline">Favoritos</span></Link>
        <Link id="icono-canasta" href="/canasta" scroll={false} aria-label={`Canasta, ${unidades} productos, ${precio(total)}`} className="flex items-center gap-3 rounded-full p-2 hover:bg-white/15">
          <span className="relative"><Icono n="canasta" className="size-7" /><span key={unidades} className="late absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-sol px-1 text-xs font-extrabold text-marino">{unidades}</span></span>
          <span className="hidden font-bold tabular-nums sm:inline">{precio(total)}</span>
        </Link>
      </div>
      <nav aria-label="Departamentos" className="bg-marino">
        <ul className="sin-barra mx-auto flex max-w-[90rem] gap-1 overflow-x-auto px-2 sm:px-4">
          {departamentos.map((d) => <li key={d.id} className="shrink-0"><Link href={`/buscar?depto=${d.id}`} className="block px-3 py-2.5 text-[0.95rem] font-medium hover:text-sol focus-visible:-outline-offset-3">{d.nombre}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
