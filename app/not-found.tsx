import Link from "next/link";
export default function NoEsta() {
  return <main className="grid min-h-[80svh] place-content-center justify-items-center px-5 text-center"><h1 className="text-4xl font-extrabold sm:text-5xl">Aquí no hay nada</h1><p className="mt-3 text-lg text-suave">La página que buscas no existe o cambió de lugar.</p><Link href="/" className="boton mt-6">Volver a la tienda</Link></main>;
}
