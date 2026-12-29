import type { Metadata, Viewport } from "next";
import { Gabarito } from "next/font/google";
import "./globals.css";
import { Cabecera } from "@/components/Cabecera";

const fuente = Gabarito({ subsets: ["latin"], variable: "--fuente" });

export const metadata: Metadata = {
  metadataBase: new URL("https://loza.jhonned01.dev"),
  title: { default: "Loza | Cerámica de mesa con color", template: "%s | Loza" },
  description: "Mini tienda de cerámica: gira cada pieza en 3D, escoge su esmalte y arma tu pedido por WhatsApp.",
  openGraph: { type: "website", locale: "es_CO", siteName: "Loza", images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#f5bd3f" };

export default function Raiz({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="es-CO" className={fuente.variable} data-scroll-behavior="smooth">
      <body>
        <Cabecera />
        {children}
        {modal}
        <footer className="bg-tinta px-5 py-12 text-white sm:px-10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8">
            <p className="max-w-md"><b className="block text-4xl font-extrabold">Loza</b><span className="mt-2 block text-white/75">Tienda de muestra. Las piezas son inventadas y no se cobra ni se envía nada.</span></p>
            <p className="text-white/75">Diseño y código: <a className="font-semibold text-white underline underline-offset-4" href="https://jhonned01.dev">John Delgado</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
