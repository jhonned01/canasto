"use client";
import Link from "next/link";
import { porSlug } from "@/lib/productos";
import { useTienda } from "@/lib/tienda";
import { Ficha, rejilla } from "./Ficha";

export function Favoritos() {
  const { favoritos, listo } = useTienda();
  if (!listo) return null;
  if (!favoritos.length) return <div className="mt-8 rounded-3xl bg-hielo px-6 py-16 text-center"><p className="text-2xl font-extrabold">Todavía no guardas nada</p><p className="mt-2 text-suave">Toca el corazón de un producto y lo encuentras aquí.</p><Link href="/buscar" className="boton mt-6">Ver productos</Link></div>;
  return <div className={`${rejilla} mt-8`}>{favoritos.map((f) => <Ficha key={f} p={porSlug(f)!} nivel="h2" />)}</div>;
}
