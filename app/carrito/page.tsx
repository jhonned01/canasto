import type { Metadata } from "next";
import { Carrito } from "@/components/Carrito";

export const metadata: Metadata = { title: "Tu carrito", robots: { index: false } };

export default function Pagina() {
  return (
    <main className="mx-auto flex min-h-[80svh] max-w-2xl flex-col pb-16 pt-28">
      <h1 className="mb-6 px-5 text-4xl font-extrabold tracking-tight sm:px-6 sm:text-5xl">Tu carrito</h1>
      <Carrito />
    </main>
  );
}
