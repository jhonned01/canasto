import type { Metadata } from "next";
import { Pedido } from "@/components/Pedido";

export const metadata: Metadata = { title: "Tu pedido", robots: { index: false } };

export default function Pagina() {
  return <main className="mx-auto min-h-[85svh] max-w-6xl px-5 pb-20 pt-28 sm:px-8"><Pedido /></main>;
}
