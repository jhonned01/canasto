"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { porSlug } from "./productos";

export interface Linea { slug: string; cantidad: number }
interface Estado {
  lineas: Linea[];
  favoritos: string[];
  listo: boolean;
  poner: (slug: string, cantidad: number) => void;
  favorito: (slug: string) => void;
  vaciar: () => void;
}
export const TOPE = 20;

export const useTienda = create<Estado>()(
  persist(
    (set) => ({
      lineas: [], favoritos: [], listo: false,
      poner: (slug, cantidad) =>
        set(({ lineas }) => {
          const n = Math.min(TOPE, cantidad);
          if (n < 1) return { lineas: lineas.filter((l) => l.slug !== slug) };
          return { lineas: lineas.some((l) => l.slug === slug) ? lineas.map((l) => (l.slug === slug ? { slug, cantidad: n } : l)) : [...lineas, { slug, cantidad: n }] };
        }),
      favorito: (slug) => set(({ favoritos }) => ({ favoritos: favoritos.includes(slug) ? favoritos.filter((f) => f !== slug) : [...favoritos, slug] })),
      vaciar: () => set({ lineas: [] }),
    }),
    {
      name: "canasto",
      skipHydration: true, // el servidor no conoce la canasta: se lee al montar la cabecera
      partialize: ({ lineas, favoritos }) => ({ lineas, favoritos }),
      merge: (guardado, actual) => {
        const g = (guardado ?? {}) as Partial<Estado>;
        return {
          ...actual, listo: true,
          lineas: Array.isArray(g.lineas) ? g.lineas.filter((l) => porSlug(l.slug) && Number.isInteger(l.cantidad) && l.cantidad > 0) : [],
          favoritos: Array.isArray(g.favoritos) ? g.favoritos.filter((f) => porSlug(f)) : [],
        };
      },
    },
  ),
);
export const useCantidad = (slug: string) => useTienda((s) => s.lineas.find((l) => l.slug === slug)?.cantidad ?? 0);
export const sumar = (lineas: Linea[]) => ({
  total: lineas.reduce((t, l) => t + (porSlug(l.slug)?.precio ?? 0) * l.cantidad, 0),
  unidades: lineas.reduce((t, l) => t + l.cantidad, 0),
});

/** La foto del producto vuela hasta la canasta. */
export function volar(desde: Element | null | undefined) {
  const hasta = document.querySelector("#icono-canasta");
  if (!desde || !hasta || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = desde.getBoundingClientRect(), b = hasta.getBoundingClientRect();
  const copia = desde.cloneNode() as HTMLElement;
  copia.setAttribute("style", `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;z-index:99;pointer-events:none;object-fit:contain;margin:0;border-radius:20px;background:#fff`);
  document.body.append(copia);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  copia.animate(
    [{ transform: "none", opacity: 1 }, { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 60}px) scale(0.4)`, opacity: 1, offset: 0.55 }, { transform: `translate(${dx}px, ${dy}px) scale(0.06)`, opacity: 0.3 }],
    { duration: 620, easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
  ).finished.finally(() => copia.remove());
}
