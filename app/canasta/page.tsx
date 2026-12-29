import type { Metadata } from "next";
import { Canasta } from "@/components/Canasta";

export const metadata: Metadata = { title: "Tu canasta", robots: { index: false } };

export default function Pagina() {
  return <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col py-10"><h1 className="px-5 text-4xl font-extrabold tracking-tight sm:px-7">Tu canasta</h1><Canasta /></main>;
}
