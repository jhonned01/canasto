import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compra } from "@/components/Compra";
import { Ficha } from "@/components/Ficha";
import { porSlug, productos } from "@/lib/productos";

export const dynamicParams = false;
export const generateStaticParams = () => productos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const p = porSlug((await params).slug);
  return p ? { title: p.nombre, description: `${p.resumen} ${p.detalle}` } : {};
}

export default async function Pagina({ params }: PageProps<"/producto/[slug]">) {
  const p = porSlug((await params).slug);
  if (!p) notFound();
  const i = productos.indexOf(p);
  const otras = [...productos.slice(i + 1), ...productos.slice(0, i)].sort((a, b) => Number(b.categoria === p.categoria) - Number(a.categoria === p.categoria)).slice(0, 4);
  return (
    <main>
      <Compra key={p.slug} p={p} />
      <section className="mx-auto max-w-[92rem] px-4 py-16 sm:px-8 sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Quedan bien con esta</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-5 lg:grid-cols-4">{otras.map((o) => <Ficha key={o.slug} p={o} />)}</div>
      </section>
    </main>
  );
}
