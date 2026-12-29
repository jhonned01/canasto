import { esmaltes, listaEsmaltes, type Esmalte } from "@/lib/productos";

export function Esmaltes({ valor, alCambiar, nombre, grande }: { valor: Esmalte; alCambiar: (e: Esmalte) => void; nombre: string; grande?: boolean }) {
  return (
    <fieldset className={`flex ${grande ? "gap-3" : "gap-0.5"}`}>
      <legend className="sr-only">Esmalte de {nombre}</legend>
      {listaEsmaltes.map((e) => (
        <label key={e} title={esmaltes[e].nombre} className={`grid cursor-pointer place-items-center rounded-full has-focus-visible:outline-3 has-focus-visible:outline-cobalto ${grande ? "size-12" : "size-7"}`}>
          <input type="radio" className="sr-only" name={`esmalte-${nombre}`} checked={valor === e} onChange={() => alCambiar(e)} aria-label={esmaltes[e].nombre} />
          <span className={`rounded-full border border-black/15 transition-shadow ${grande ? "size-9" : "size-4.5"}`} style={{ background: esmaltes[e].tono, boxShadow: valor === e ? "0 0 0 2px #fff, 0 0 0 4px var(--color-tinta)" : undefined }} />
        </label>
      ))}
    </fieldset>
  );
}
