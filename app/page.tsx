import Image from "next/image";
import { Catalogo } from "@/components/Catalogo";
import { Portada } from "@/components/Portada";
import { ENVIO_GRATIS, pesos } from "@/lib/productos";

const pasos = [
  { f: "/piezas/pocillo-tinto-tomate.webp", c: "#bcd3ea", t: "Gírala", d: "Cada pieza está en 3D. Mírala por todos lados y pruébale los cinco esmaltes." },
  { f: "/piezas/azucarera-panela-mostaza.webp", c: "#7b3f52", t: "Guárdala", d: "El carrito se queda contigo aunque cierres la página." },
  { f: "/piezas/jarra-vereda-hueso.webp", c: "#1fa855", t: "Pídela por WhatsApp", d: "Tu pedido llega escrito, con cantidades, colores y total. Sin crear cuenta." },
];

export default function Inicio() {
  return (
    <main>
      <section className="overflow-hidden bg-mostaza">
        <div className="mx-auto grid max-w-[92rem] items-center gap-2 px-4 pb-6 pt-24 sm:px-8 min-[900px]:min-h-[min(100svh,54rem)] min-[900px]:grid-cols-[0.8fr_1fr] min-[900px]:py-0">
          <div className="relative z-10">
            <h1 className="sube text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">Barro con color para tu mesa</h1>
            <p className="sube mt-5 max-w-md text-lg sm:text-xl" style={{ "--d": "0.1s" } as React.CSSProperties}>Tazas, platos y floreros que puedes girar en 3D antes de escogerlos. Tú eliges el esmalte.</p>
            <div className="sube mt-7 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--d": "0.2s" } as React.CSSProperties}>
              <a href="#tienda" className="boton">Ver las piezas</a>
              <span className="font-medium">Envío gratis desde {pesos(ENVIO_GRATIS)}</span>
            </div>
          </div>
          <Portada />
        </div>
      </section>
      <Catalogo />
      <section id="pedir" className="mx-auto max-w-[92rem] px-4 pb-20 sm:px-8 sm:pb-28">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Cómo se pide</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {pasos.map((p) => (
            <li key={p.t} className="overflow-hidden rounded-3xl bg-nube">
              <div className="relative h-56" style={{ background: p.c }}><Image src={p.f} alt="" fill sizes="(max-width: 768px) 100vw, 32vw" className="object-contain" /></div>
              <div className="p-6"><h3 className="text-2xl font-bold">{p.t}</h3><p className="mt-1.5 text-suave">{p.d}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
