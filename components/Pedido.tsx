"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { foto, porSlug, precio } from "@/lib/productos";
import { sumar, useTienda } from "@/lib/tienda";

export function Pedido() {
  const { lineas, listo, vaciar } = useTienda();
  const { total } = sumar(lineas);
  const [mensaje, setMensaje] = useState("");
  const [copiado, setCopiado] = useState(false);

  const armar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setMensaje([
      `Hola, soy ${d.nombre.trim()} y quiero hacer este pedido:`, "",
      ...lineas.map((l) => { const p = porSlug(l.slug)!; return `• ${l.cantidad} × ${p.nombre}: ${precio(p.precio * l.cantidad)}`; }), "",
      "Envío: gratis", `*Total: ${precio(total)}*`, "",
      `Entrega: ${d.direccion.trim()}, ${d.ciudad.trim()}`, ...(d.nota.trim() ? [`Nota: ${d.nota.trim()}`] : []),
    ].join("\n"));
    scrollTo({ top: 0 });
  };

  if (!listo) return null;
  if (!lineas.length)
    return <div className="py-20 text-center"><h1 className="text-4xl font-extrabold">Todavía no hay pedido</h1><p className="mt-2 text-lg text-suave">Agrega algo a tu canasta y vuelve por aquí.</p><Link href="/buscar" className="boton mt-6">Ver productos</Link></div>;

  if (mensaje)
    return (
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Tu pedido está listo</h1>
          <p className="mt-4 text-lg text-suave">Así le llegaría a la tienda. Como esta es una muestra, no hay nadie al otro lado: si abres WhatsApp, tú decides a quién mandárselo.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="boton" href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener">Abrir en WhatsApp</a>
            <button type="button" className="boton bg-hielo text-tinta hover:bg-linea" onClick={() => navigator.clipboard.writeText(mensaje).then(() => setCopiado(true)).catch(() => {})}>{copiado ? "Copiado" : "Copiar mensaje"}</button>
          </div>
          <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-azul">
            <button type="button" className="hover:underline" onClick={() => setMensaje("")}>Corregir datos</button>
            <Link href="/" className="hover:underline" onClick={vaciar}>Vaciar y volver a la tienda</Link>
          </p>
        </div>
        <div className="rounded-3xl bg-[#e3efe2] p-5 sm:p-8"><p className="sube ml-auto w-fit max-w-full whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-[#d3f8c8] p-5 shadow-sm">{mensaje.replaceAll("*", "")}</p></div>
      </div>
    );

  const campo = (nombre: string, etiqueta: string, auto: string, max: number) => (
    <label className="block"><span className="mb-1.5 block font-semibold">{etiqueta}</span><input name={nombre} required maxLength={max} pattern=".*\S.*" autoComplete={auto} className="campo" /></label>
  );
  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">¿A dónde va tu pedido?</h1>
      <div className="mt-9 grid items-start gap-10 md:grid-cols-[1.2fr_1fr]">
        <form onSubmit={armar} className="grid gap-5">
          {campo("nombre", "Tu nombre", "name", 60)}
          {campo("ciudad", "Ciudad", "address-level2", 60)}
          {campo("direccion", "Dirección", "street-address", 120)}
          <label className="block"><span className="mb-1.5 block font-semibold">Nota <span className="font-normal text-suave">(opcional)</span></span><textarea name="nota" rows={3} maxLength={300} placeholder="Es para regalo…" className="campo" /></label>
          <button className="boton">Ver mi pedido</button>
          <p className="text-suave">Tienda de muestra: lo que escribas se queda en tu navegador.</p>
        </form>
        <aside className="rounded-3xl bg-hielo p-6">
          <h2 className="text-xl font-bold">Resumen</h2>
          <ul className="my-4 grid gap-3">
            {lineas.map((l) => { const p = porSlug(l.slug)!; return (
              <li key={l.slug} className="flex items-center gap-3">
                <span className="relative size-14 shrink-0 rounded-xl bg-white"><Image src={foto(p.slug)} alt="" fill sizes="56px" className="object-contain p-1" /></span>
                <span className="flex-1 leading-tight"><b>{p.nombre}</b><br /><span className="text-suave">{l.cantidad} × {precio(p.precio)}</span></span>
                <span className="whitespace-nowrap">{precio(p.precio * l.cantidad)}</span>
              </li>); })}
          </ul>
          <div className="border-t border-linea pt-4"><p className="flex justify-between text-2xl font-extrabold"><span>Total</span><span>{precio(total)}</span></p><p className="text-right font-semibold text-[#0b7a3b]">Envío gratis</p></div>
        </aside>
      </div>
    </>
  );
}
