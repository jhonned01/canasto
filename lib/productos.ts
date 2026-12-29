import datos from "./productos.json";

export const departamentos = [
  { id: "regalos", nombre: "Regalos dulces" },
  { id: "armarios", nombre: "Armarios" },
  { id: "muebles", nombre: "Muebles" },
  { id: "electronica", nombre: "Electrónica" },
  { id: "juguetes", nombre: "Juguetes" },
  { id: "futbol", nombre: "Fútbol" },
  { id: "herramientas", nombre: "Herramientas" },
  { id: "belleza", nombre: "Belleza" },
  { id: "deportes", nombre: "Deportes" },
] as const;
export type Depto = (typeof departamentos)[number]["id"];

export interface Producto {
  slug: string; nombre: string; marca: string; depto: Depto; precio: number;
  estrellas: number; opiniones: number; resumen: string; fotos: number;
  specs: [string, string][];
  /** Título con el que venía de la tienda de origen; también sirve para buscar en inglés. */
  original: string;
}
export const productos = datos as unknown as Producto[];

export const porSlug = (s: string) => productos.find((p) => p.slug === s);
export const deDepto = (d: string) => productos.filter((p) => p.depto === d);
export const nombreDepto = (d: string) => departamentos.find((x) => x.id === d)?.nombre;
export const foto = (slug: string, n = 1) => `/p/${slug}-${n}.webp`;

const formato = new Intl.NumberFormat("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const precio = (n: number) => `US$ ${formato.format(n)}`;
export const miles = (n: number) => new Intl.NumberFormat("es-CO").format(n);

const plano = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const indice = productos.map((p) => {
  const nombre = plano(p.nombre);
  return { p, nombre, todo: `${nombre} ${plano(`${p.marca} ${nombreDepto(p.depto)} ${p.resumen} ${p.original}`)}` };
});

/** Todas las palabras deben aparecer; primero van los que las tienen en el nombre. Acepta plurales. */
export function buscar(texto: string): Producto[] {
  const palabras = plano(texto).split(/[^a-z0-9.]+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/e?s$/, "") : w));
  if (!palabras.length) return productos;
  return indice
    .filter((x) => palabras.every((w) => x.todo.includes(w)))
    .sort((a, b) => Number(palabras.every((w) => b.nombre.includes(w))) - Number(palabras.every((w) => a.nombre.includes(w))))
    .map((x) => x.p);
}
