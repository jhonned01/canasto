"use client";
import Image from "next/image";
import Link from "next/link";
import { cuentas, useCarrito } from "@/lib/carrito";
import { ENVIO_GRATIS, esmaltes, foto, pesos, porSlug } from "@/lib/productos";
import { Cantidad } from "./Cantidad";

export function Totales() {
  const { subtotal, envio, total } = cuentas(useCarrito((s) => s.lineas));
  return (
    <dl className="grid gap-1.5">
      <div className="flex justify-between"><dt className="text-suave">Piezas</dt><dd>{pesos(subtotal)}</dd></div>
      <div className="flex justify-between"><dt className="text-suave">Envío</dt><dd>{envio ? pesos(envio) : "Gratis"}</dd></div>
      <div className="flex justify-between text-2xl font-bold"><dt>Total</dt><dd>{pesos(total)}</dd></div>
    </dl>
  );
}

/** Lo mismo en la ventana lateral y en la página completa. `enVentana` reemplaza la entrada del historial al salir. */
export function Carrito({ enVentana }: { enVentana?: boolean }) {
  const { lineas, cambiar, listo } = useCarrito();
  const { falta, subtotal } = cuentas(lineas);
  if (!listo) return <div className="flex-1" />;
  if (!lineas.length)
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <Image src={foto("cuenco-caldo", "hueso")} alt="" width={220} height={220} />
        <p className="text-2xl font-bold">Tu carrito está vacío</p>
        <p className="mt-1 text-suave">Empieza por una taza.</p>
        <Link href="/#tienda" replace={enVentana} className="boton mt-6">Ver las piezas</Link>
      </div>
    );
  return (
    <>
      <div className="px-5 sm:px-6">
        <p className="font-medium">{falta ? <>Te faltan <b>{pesos(falta)}</b> para el envío gratis</> : "Tu envío es gratis"}</p>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-nube"><div className="h-full origin-left rounded-full bg-[#1fa855] transition-transform duration-500" style={{ transform: `scaleX(${Math.min(1, subtotal / ENVIO_GRATIS)})` }} /></div>
      </div>
      <ul className="flex-1 divide-y divide-linea overflow-y-auto px-5 sm:px-6">
        {lineas.map((l) => {
          const p = porSlug(l.slug)!;
          return (
            <li key={l.slug + l.esmalte} className="flex gap-4 py-5">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl" style={{ background: p.pared }}><Image src={foto(p.slug, l.esmalte)} alt="" fill sizes="96px" className="object-contain" /></div>
              <div className="flex-1">
                <div className="flex justify-between gap-3"><Link href={`/producto/${p.slug}?esmalte=${l.esmalte}`} replace={enVentana} className="font-bold leading-tight hover:underline">{p.nombre}</Link><b>{pesos(p.precio * l.cantidad)}</b></div>
                <p className="text-suave">{esmaltes[l.esmalte].nombre}</p>
                <div className="mt-2"><Cantidad valor={l.cantidad} alCambiar={(n) => cambiar(l.slug, l.esmalte, n)} nombre={p.nombre} /></div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-linea p-5 sm:p-6"><Totales /><Link href="/pedido" replace={enVentana} className="boton mt-5 w-full">Hacer el pedido</Link></div>
    </>
  );
}
