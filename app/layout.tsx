import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { Cabecera } from "@/components/Cabecera";

const fuente = Onest({ subsets: ["latin"], variable: "--fuente" });

export const metadata: Metadata = {
  metadataBase: new URL("https://canasto.jhonned01.dev"),
  title: { default: "Canasto | De todo para la casa, en una sola tienda", template: "%s | Canasto" },
  description: "Tienda en línea de muestra: nueve departamentos, buscador, favoritos, canasta y pedido por WhatsApp.",
  openGraph: { type: "website", locale: "es_CO", siteName: "Canasto", images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#0171dc" };

export default function Raiz({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="es-CO" className={fuente.variable}>
      <body>
        <Cabecera />
        {children}
        {modal}
        <footer className="bg-marino text-white">
          <div className="mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-6 px-4 py-10 sm:px-6">
            <p className="max-w-xl"><b className="text-2xl font-extrabold">Canasto</b><span className="mt-1 block text-white/80">Tienda de muestra: no se cobra ni se envía nada. Los productos, sus fotos y sus marcas son de sus dueños y están aquí solo como ejemplo.</span></p>
            <p className="text-white/80">Diseño y código: <a className="font-semibold text-white underline underline-offset-4" href="https://jhonned01.dev">John Delgado</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
