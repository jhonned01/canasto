export function Cantidad({ valor, alCambiar, minimo = 0, nombre }: { valor: number; alCambiar: (n: number) => void; minimo?: number; nombre: string }) {
  const b = "grid size-11 place-items-center rounded-full text-xl font-bold transition-colors hover:bg-linea disabled:opacity-35";
  return (
    <div role="group" aria-label={`Cantidad de ${nombre}`} className="flex w-fit items-center rounded-full bg-nube p-1">
      <button type="button" className={b} disabled={valor <= minimo} onClick={() => alCambiar(valor - 1)} aria-label={valor === 1 && !minimo ? `Quitar ${nombre}` : "Una menos"}>−</button>
      <output className="min-w-7 text-center font-bold tabular-nums">{valor}</output>
      <button type="button" className={b} disabled={valor >= 20} onClick={() => alCambiar(valor + 1)} aria-label="Una más">+</button>
    </div>
  );
}
