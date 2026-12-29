import type { Metadata } from "next";
import { Favoritos } from "@/components/Favoritos";

export const metadata: Metadata = { title: "Favoritos", robots: { index: false } };

export default function Pagina() {
  return <main className="mx-auto min-h-[70svh] max-w-[90rem] px-4 py-10 sm:px-6"><h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Tus favoritos</h1><Favoritos /></main>;
}
