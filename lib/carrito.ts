"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ENVIO, ENVIO_GRATIS, esmaltes, porSlug, type Esmalte } from "./productos";

export interface Linea { slug: string; esmalte: Esmalte; cantidad: number }
interface Estado {
  lineas: Linea[];
  listo: boolean;
  agregar: (slug: string, esmalte: Esmalte, cantidad?: number) => void;
  cambiar: (slug: string, esmalte: Esmalte, cantidad: number) => void;
  vaciar: () => void;
}
export const TOPE = 20;
const misma = (l: Linea, slug: string, e: Esmalte) => l.slug === slug && l.esmalte === e;

export const useCarrito = create<Estado>()(
  persist(
    (set) => ({
      lineas: [],
      listo: false,
      agregar: (slug, esmalte, cantidad = 1) =>
        set((s) => ({
          lineas: s.lineas.some((l) => misma(l, slug, esmalte))
            ? s.lineas.map((l) => (misma(l, slug, esmalte) ? { ...l, cantidad: Math.min(TOPE, l.cantidad + cantidad) } : l))
            : [...s.lineas, { slug, esmalte, cantidad }],
        })),
      cambiar: (slug, esmalte, cantidad) =>
        set((s) => ({ lineas: cantidad < 1 ? s.lineas.filter((l) => !misma(l, slug, esmalte)) : s.lineas.map((l) => (misma(l, slug, esmalte) ? { ...l, cantidad: Math.min(TOPE, cantidad) } : l)) })),
      vaciar: () => set({ lineas: [] }),
    }),
    {
      name: "loza-carrito",
      skipHydration: true, // el servidor no conoce el carrito: se lee al montar la cabecera
      partialize: (s) => ({ lineas: s.lineas }),
      merge: (guardado, actual) => {
        const l = (guardado as Partial<Estado> | undefined)?.lineas;
        return { ...actual, listo: true, lineas: Array.isArray(l) ? l.filter((x) => porSlug(x.slug) && x.esmalte in esmaltes && Number.isInteger(x.cantidad) && x.cantidad > 0) : [] };
      },
    },
  ),
);

export function cuentas(lineas: Linea[]) {
  const subtotal = lineas.reduce((t, l) => t + (porSlug(l.slug)?.precio ?? 0) * l.cantidad, 0);
  const envio = !subtotal || subtotal >= ENVIO_GRATIS ? 0 : ENVIO;
  return { subtotal, envio, total: subtotal + envio, piezas: lineas.reduce((t, l) => t + l.cantidad, 0), falta: Math.max(0, ENVIO_GRATIS - subtotal) };
}

/** La foto vuela hasta el carrito. */
export function volar(desde: Element | null) {
  const hasta = document.querySelector("#icono-carrito");
  if (!desde || !hasta || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = desde.getBoundingClientRect(), b = hasta.getBoundingClientRect();
  const copia = desde.cloneNode() as HTMLElement;
  copia.removeAttribute("id");
  copia.setAttribute("style", `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;z-index:99;pointer-events:none;object-fit:contain;margin:0;opacity:1`);
  document.body.append(copia);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  copia.animate(
    [{ transform: "none" }, { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 70}px) scale(0.45)`, offset: 0.55 }, { transform: `translate(${dx}px, ${dy}px) scale(0.06)`, opacity: 0.4 }],
    { duration: 650, easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
  ).finished.finally(() => copia.remove());
}
