/** Catálogo de Loza. Las piezas son inventadas: su forma 3D está en `lib/pieza.ts`. */
export const esmaltes = {
  cobalto: { nombre: "Cobalto", tono: "#1f3fae", borde: "#5f86e6", dentro: "#f1ede2" },
  tomate: { nombre: "Tomate", tono: "#d8412a", borde: "#f08a63", dentro: "#f6e9d8" },
  mostaza: { nombre: "Mostaza", tono: "#e0a01e", borde: "#f5cd6a", dentro: "#f7efdc" },
  musgo: { nombre: "Musgo", tono: "#3e6b4a", borde: "#8fb18a", dentro: "#efeddd" },
  hueso: { nombre: "Hueso", tono: "#ece5d4", borde: "#fbf8ef", dentro: "#f7f3e8" },
} as const;
export type Esmalte = keyof typeof esmaltes;
export const listaEsmaltes = Object.keys(esmaltes) as Esmalte[];

export const categorias = ["Café", "Mesa", "Flores", "Casa"] as const;
export type Categoria = (typeof categorias)[number];

export interface Producto {
  slug: string;
  nombre: string;
  categoria: Categoria;
  precio: number;
  /** Esmalte con el que se muestra al entrar. */
  esmalte: Esmalte;
  /** Color de la pared del fondo. */
  pared: string;
  resumen: string;
  detalle: string;
  medidas: string;
  cabe?: string;
}

export const productos: Producto[] = [
  { slug: "taza-madrugada", nombre: "Taza Madrugada", categoria: "Café", precio: 42_000, esmalte: "cobalto", pared: "#f3b93f", resumen: "La del primer café.", detalle: "Asa ancha para agarrarla con toda la mano y pared gruesa que guarda el calor. El borde es fino, para que no gotee.", medidas: "9 cm de alto · 9 cm de boca", cabe: "300 ml" },
  { slug: "pocillo-tinto", nombre: "Pocillo Tinto", categoria: "Café", precio: 26_000, esmalte: "tomate", pared: "#bcd3ea", resumen: "Un tinto y ya.", detalle: "El tamaño justo para un tinto cargado. Se apilan de a cuatro sin rayarse.", medidas: "5,5 cm de alto · 7 cm de boca", cabe: "90 ml" },
  { slug: "vaso-sereno", nombre: "Vaso Sereno", categoria: "Café", precio: 34_000, esmalte: "hueso", pared: "#3f7f78", resumen: "Sin asa, para las dos manos.", detalle: "Para café con leche, aguapanela o jugo. La base queda en barro crudo, así no resbala.", medidas: "10,5 cm de alto · 7,5 cm de boca", cabe: "280 ml" },
  { slug: "jarra-vereda", nombre: "Jarra Vereda", categoria: "Café", precio: 118_000, esmalte: "mostaza", pared: "#24407f", resumen: "Sirve y se queda en la mesa.", detalle: "Panza amplia y cuello angosto: sirve parejo y no salpica. También funciona de florero.", medidas: "16,5 cm de alto · 12 cm de ancho", cabe: "1,2 litros" },
  { slug: "cuenco-caldo", nombre: "Cuenco Caldo", categoria: "Mesa", precio: 48_000, esmalte: "musgo", pared: "#f4c9b8", resumen: "Changua, sopa o cereal.", detalle: "Hondo y de boca abierta. Aguanta horno, microondas y lavaplatos.", medidas: "6 cm de alto · 15,5 cm de boca", cabe: "600 ml" },
  { slug: "plato-domingo", nombre: "Plato Domingo", categoria: "Mesa", precio: 56_000, esmalte: "cobalto", pared: "#f0dfc2", resumen: "Cabe el almuerzo completo.", detalle: "Plato grande con el borde levantado, para que nada se escape. Combina con cualquiera de los cuencos.", medidas: "2 cm de alto · 26 cm de ancho" },
  { slug: "ensaladera-plaza", nombre: "Ensaladera Plaza", categoria: "Mesa", precio: 134_000, esmalte: "tomate", pared: "#a9c8a4", resumen: "Para poner en el centro.", detalle: "La pieza más grande del horno. Cada una sale con su propia línea de esmalte.", medidas: "7 cm de alto · 26 cm de boca", cabe: "2,4 litros" },
  { slug: "azucarera-panela", nombre: "Azucarera Panela", categoria: "Mesa", precio: 62_000, esmalte: "mostaza", pared: "#7b3f52", resumen: "Con tapa que sí ajusta.", detalle: "Tapa torneada junto con el cuerpo, por eso cierra exacto. Sirve también para sal o café molido.", medidas: "11 cm de alto · 11,5 cm de ancho", cabe: "350 ml" },
  { slug: "florero-gota", nombre: "Florero Gota", categoria: "Flores", precio: 96_000, esmalte: "tomate", pared: "#f2b8c6", resumen: "Tres tallos y queda listo.", detalle: "La boca angosta sostiene los tallos en su sitio, sin espuma ni alambre.", medidas: "21,5 cm de alto · 13,5 cm de ancho" },
  { slug: "florero-botella", nombre: "Florero Botella", categoria: "Flores", precio: 88_000, esmalte: "cobalto", pared: "#e9e2d0", resumen: "Alto, para una sola rama.", detalle: "Silueta de botella de botica. Se ve bien incluso vacío.", medidas: "23 cm de alto · 10,5 cm de ancho" },
  { slug: "matera-patio", nombre: "Matera Patio", categoria: "Casa", precio: 72_000, esmalte: "musgo", pared: "#f0a27c", resumen: "Con plato para el agua.", detalle: "Tiene hueco de drenaje y plato incluido. El barro crudo de la base deja respirar la raíz.", medidas: "13 cm de alto · 15 cm de boca" },
  { slug: "candelero-apagon", nombre: "Candelero Apagón", categoria: "Casa", precio: 38_000, esmalte: "hueso", pared: "#c9502f", resumen: "Para cenar o para cuando se va la luz.", detalle: "Plato ancho que recoge la cera. Recibe velas de 2 cm.", medidas: "7,5 cm de alto · 11 cm de ancho" },
];

export const porSlug = (slug: string) => productos.find((p) => p.slug === slug);
export const foto = (slug: string, e: Esmalte) => `/piezas/${slug}-${e}.webp`;

export const ENVIO = 14_000;
export const ENVIO_GRATIS = 180_000;
const formato = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
export const pesos = (n: number) => `$ ${formato.format(n)}`;
/** Para buscar sin importar tildes ni mayúsculas. */
export const plano = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
