const trazos = {
  buscar: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.500 20.500l-4.500-4.500",
  corazon: "M12 20.300 4.600 13a4.900 4.900 0 0 1 0-7 5 5 0 0 1 7 0l.4.4.4-.4a5 5 0 0 1 7 0 4.900 4.900 0 0 1 0 7z",
  canasta: "M3 10h18l-1.800 8.600a2 2 0 0 1-2 1.600H6.800a2 2 0 0 1-2-1.600zM8 10l3-6.500M16 10l-3-6.500M9.500 13.500v3.500M14.500 13.500v3.500",
  cerrar: "M6 6l12 12M18 6 6 18", izquierda: "M15 5l-7 7 7 7", derecha: "M9 5l7 7-7 7",
  cuadros: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
};
export function Icono({ n, lleno, className = "size-5" }: { n: keyof typeof trazos; lleno?: boolean; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill={lleno ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={trazos[n]} /></svg>;
}
export function Estrellas({ valor, opiniones }: { valor: number; opiniones: number }) {
  const t = valor.toLocaleString("es-CO");
  return (
    <span className="flex items-center gap-1.5 text-sm" role="img" aria-label={`${t} de 5 estrellas, ${opiniones} opiniones`}>
      <span aria-hidden="true" className="bg-clip-text text-base leading-none tracking-tight text-transparent" style={{ backgroundImage: `linear-gradient(90deg, #e59a00 ${valor * 20}%, #cfd8e4 ${valor * 20}%)` }}>★★★★★</span>
      <span aria-hidden="true" className="text-suave">{t} ({opiniones.toLocaleString("es-CO")})</span>
    </span>
  );
}
