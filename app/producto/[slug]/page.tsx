import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compra } from "@/components/Compra";
import { Ficha } from "@/components/Ficha";
import { Galeria } from "@/components/Galeria";
import { Estrellas } from "@/components/Iconos";
import { deDepto, foto, nombreDepto, porSlug, precio, productos } from "@/lib/productos";

export const dynamicParams = false;
export const generateStaticParams = () => productos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const p = porSlug((await params).slug);
  return p ? { title: p.nombre, description: p.resumen, openGraph: { images: [foto(p.slug)] } } : {};
}

export default async function Pagina({ params }: PageProps<"/producto/[slug]">) {
  const p = porSlug((await params).slug);
  if (!p) notFound();
  const otros = deDepto(p.depto).filter((o) => o.slug !== p.slug).slice(0, 4);
  return (
    <main className="mx-auto max-w-[90rem] px-4 pb-20 pt-6 sm:px-6">
      <nav aria-label="Ruta" className="mb-5 flex gap-2 text-suave"><Link href="/" className="hover:text-azul hover:underline">Inicio</Link><span aria-hidden="true">/</span><Link href={`/buscar?depto=${p.depto}`} className="font-semibold text-azul hover:underline">{nombreDepto(p.depto)}</Link></nav>
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Galeria key={p.slug} slug={p.slug} nombre={p.nombre} fotos={p.fotos} />
        <div>
          <p className="font-semibold text-suave">{p.marca}</p>
          <h1 className="mt-1 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-[2.75rem]">{p.nombre}</h1>
          <div className="mt-3"><Estrellas valor={p.estrellas} opiniones={p.opiniones} /></div>
          <p className="mt-5 text-4xl font-extrabold tabular-nums">{precio(p.precio)}</p>
          <p className="mt-1 font-semibold text-[#0b7a3b]">Envío gratis</p>
          <div className="mt-6"><Compra slug={p.slug} nombre={p.nombre} /></div>
          <p className="mt-5 max-w-prose text-lg">{p.resumen}</p>
          <h2 className="mt-9 text-2xl font-extrabold tracking-tight">Especificaciones</h2>
          <table className="mt-3 w-full text-left"><tbody>
            {p.specs.map(([k, v]) => <tr key={k} className="border-b border-linea"><th scope="row" className="w-2/5 py-3 pr-4 font-normal text-suave">{k}</th><td className="py-3 font-semibold">{v}</td></tr>)}
          </tbody></table>
        </div>
      </div>
      <section className="mt-20">
        <h2 className="mb-6 text-3xl font-extrabold tracking-tight">Más en {nombreDepto(p.depto)}</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-4">{otros.map((o) => <Ficha key={o.slug} p={o} />)}</div>
      </section>
    </main>
  );
}
