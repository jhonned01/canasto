import type { Metadata } from "next";
import { Suspense } from "react";
import { Resultados } from "@/components/Resultados";

export const metadata: Metadata = { title: "Productos" };

export default function Pagina() {
  return <main className="mx-auto min-h-[80svh] max-w-[90rem] px-4 py-8 sm:px-6 sm:py-12"><Suspense><Resultados /></Suspense></main>;
}
