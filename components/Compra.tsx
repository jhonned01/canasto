"use client";
import Link from "next/link";
import { useCantidad } from "@/lib/tienda";
import { Agregar, Corazon } from "./Agregar";

export function Compra({ slug, nombre }: { slug: string; nombre: string }) {
  const n = useCantidad(slug);
  return (
    <>
      <div className="flex items-center gap-3"><div className="max-w-sm flex-1"><Agregar grande slug={slug} nombre={nombre} desde={() => document.querySelector("#foto-producto")} /></div><Corazon slug={slug} nombre={nombre} className="size-14!" /></div>
      <p className="mt-3 min-h-6 font-semibold" role="status">{n > 0 && <>Ya está en tu canasta. <Link href="/canasta" scroll={false} className="text-azul underline underline-offset-4">Ver canasta</Link></>}</p>
    </>
  );
}
