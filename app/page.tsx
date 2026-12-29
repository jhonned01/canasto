import Image from "next/image";
import Link from "next/link";
import { Ficha } from "@/components/Ficha";
import { deDepto, departamentos, precio, productos, type Depto } from "@/lib/productos";

// Tamaño en la cuadrícula y parte de la foto que debe verse siempre.
const forma: Record<Depto, [clase: string, foco: string]> = {
  armarios: ["ancha alta", "50% 42%"], regalos: ["alta", "50% 25%"], muebles: ["alta", "30% 60%"],
  juguetes: ["ancha", "50% 38%"], futbol: ["ancha alta", "72% 70%"], electronica: ["", "50% 50%"],
  herramientas: ["", "70% 50%"], belleza: ["", "72% 60%"], deportes: ["", "50% 30%"],
};
const orden: Depto[] = ["armarios", "regalos", "muebles", "electronica", "futbol", "herramientas", "belleza", "deportes", "juguetes"];

const cuatro = "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-4";
const mejores = [...productos].filter((p) => p.opiniones > 1000).sort((a, b) => b.estrellas - a.estrellas || b.opiniones - a.opiniones)
  .filter((p, i, l) => l.findIndex((o) => o.depto === p.depto) === i).slice(0, 4);
const baratos = [...productos].filter((p) => p.precio < 20 && !mejores.includes(p)).sort((a, b) => b.opiniones - a.opiniones)
  .filter((p, i, l) => l.slice(0, i).filter((o) => o.depto === p.depto).length < 2).slice(0, 8);

export default function Inicio() {
  return (
    <main>
      <h1 className="sr-only">Canasto: de todo para la casa, en una sola tienda</h1>
      <section aria-label="Departamentos" className="depas mx-auto max-w-[90rem] px-3 pt-3 sm:px-6 sm:pt-6">
        {orden.map((id, i) => {
          const [clase, foco] = forma[id];
          const desde = Math.min(...deDepto(id).map((p) => p.precio));
          return (
            <Link key={id} href={`/buscar?depto=${id}`} className={`depa relative overflow-hidden rounded-3xl bg-marino text-white ${clase}`} style={{ "--foco": foco } as React.CSSProperties}>
              <Image src={`/d/${id}.webp`} alt="" fill preload={i < 2} sizes={clase.includes("ancha") ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} className="object-cover" />
              <span className="absolute inset-0 bg-linear-to-t from-marino/90 via-marino/25 to-transparent to-70%" />
              <span className="absolute inset-x-4 bottom-3.5 sm:inset-x-5 sm:bottom-5"><b className={`block font-extrabold leading-tight tracking-tight ${clase.includes("ancha") ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>{departamentos.find((d) => d.id === id)!.nombre}</b><span className="text-sm sm:text-base">Desde {precio(desde)}</span></span>
            </Link>
          );
        })}
        <Link href="/buscar" className="ancha relative flex items-center overflow-hidden rounded-3xl bg-sol text-marino">
          <Image src="/d/envio.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" className="left-auto! w-3/5! object-cover object-[35%_60%]" />
          <span className="absolute inset-0 bg-linear-to-r from-sol from-42% to-transparent to-80%" />
          <span className="relative max-w-[62%] p-5 sm:p-8"><b className="block text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">Disfruta el envío gratis</b><span className="mt-1 block text-lg">En todos los productos, sin mínimo de compra.</span></span>
        </Link>
      </section>

      <section className="mx-auto max-w-[90rem] px-4 pt-14 sm:px-6 sm:pt-20">
        <h2 className="mb-6 text-3xl font-extrabold tracking-tight sm:text-4xl">Los mejor calificados</h2>
        <div className={cuatro}>{mejores.map((p) => <Ficha key={p.slug} p={p} />)}</div>
      </section>
      <section className="mx-auto max-w-[90rem] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Por menos de US$ 20</h2>
          <Link href="/buscar?orden=menor" className="font-bold text-azul underline-offset-4 hover:underline">Ver todo por precio</Link>
        </div>
        <div className={cuatro}>{baratos.map((p) => <Ficha key={p.slug} p={p} />)}</div>
      </section>
    </main>
  );
}
