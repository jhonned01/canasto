import Link from "next/link";
export default function NoEsta() {
  return <main className="grid min-h-[80svh] place-content-center justify-items-center px-5 text-center"><h1 className="text-4xl font-extrabold sm:text-5xl">Esta pieza se rompió</h1><p className="mt-3 text-lg text-suave">La página que buscas no existe.</p><Link href="/" className="boton mt-6">Volver a la tienda</Link></main>;
}
