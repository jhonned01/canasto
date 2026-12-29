"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { buscar, departamentos, nombreDepto } from "@/lib/productos";
import { Ficha, rejilla } from "./Ficha";

export function Resultados() {
  const sp = useSearchParams();
  const router = useRouter();
  const q = sp.get("q")?.trim() ?? "", orden = sp.get("orden") ?? "";
  const depto = nombreDepto(sp.get("depto") ?? "") ? sp.get("depto")! : "";
  const enlace = (cambio: Record<string, string>) => {
    const n = new URLSearchParams(Object.entries({ q, depto, orden, ...cambio }).filter(([, v]) => v));
    return `/buscar${n.size ? `?${n}` : ""}`;
  };
  const halla = buscar(q);
  const lista = halla.filter((p) => !depto || p.depto === depto);
  if (orden === "menor") lista.sort((a, b) => a.precio - b.precio);
  if (orden === "mayor") lista.sort((a, b) => b.precio - a.precio);
  if (orden === "estrellas") lista.sort((a, b) => b.estrellas - a.estrellas || b.opiniones - a.opiniones);
  const hay = departamentos.filter((d) => halla.some((p) => p.depto === d.id));
  // El elegido va de primero para que en celular no quede escondido.
  hay.sort((a, b) => Number(b.id === depto) - Number(a.id === depto));
  const chip = "block min-h-11 whitespace-nowrap rounded-full px-4 py-2.5 font-semibold transition-colors";
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{q ? `Resultados para “${q}”` : depto ? nombreDepto(depto) : "Todos los productos"}</h1>
          <p className="mt-1.5 text-suave" role="status">{lista.length} {lista.length === 1 ? "producto" : "productos"}</p>
        </div>
        <label className="flex items-center gap-3 font-semibold">Ordenar
          <select value={orden} onChange={(e) => router.replace(enlace({ orden: e.target.value }), { scroll: false })} className="campo w-auto font-medium"><option value="">Sugeridos</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option><option value="estrellas">Mejor calificados</option></select>
        </label>
      </div>
      {hay.length > 1 && (
        <nav aria-label="Filtrar por departamento" className="sin-barra -mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <ul className="flex gap-2 py-1 sm:flex-wrap">
            {[{ id: "", nombre: "Todo" }, ...hay].map((d) => <li key={d.id}><Link scroll={false} replace href={enlace({ depto: d.id })} aria-current={depto === d.id ? "true" : undefined} className={`${chip} ${depto === d.id ? "bg-marino text-white" : "bg-hielo hover:bg-[#dcebfb]"}`}>{d.nombre}</Link></li>)}
          </ul>
        </nav>
      )}
      {lista.length ? (
        <div className={`${rejilla} mt-8`}>{lista.map((p) => <Ficha key={p.slug} p={p} nivel="h2" />)}</div>
      ) : (
        <div className="mt-8 rounded-3xl bg-hielo px-6 py-16 text-center">
          <p className="text-2xl font-extrabold">No encontramos nada con esa búsqueda</p>
          <p className="mt-2 text-suave">Prueba con otra palabra: balón, sofá, chocolate.</p>
          <Link href="/buscar" className="boton mt-6">Ver todos los productos</Link>
        </div>
      )}
    </>
  );
}
