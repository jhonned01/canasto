"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Bodegón 3D. La foto se ve de una vez; la escena viva la reemplaza cuando termina de cargar. */
export function Portada() {
  const caja = useRef<HTMLDivElement>(null);
  const [vivo, setVivo] = useState(false);
  useEffect(() => {
    const el = caja.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cerrar = () => {}, fuera = false;
    const arrancar = async () => {
      const E = await import("@/lib/escena");
      if (fuera) return;
      const lienzo = el.querySelector("canvas")!;
      const s = E.crearEstudio(lienzo);
      const { grupo, giran } = E.bodegon();
      s.escena.add(grupo);
      const giros = giran.map((g) => g.rotation.y);
      const meta = { x: 0, y: 0 }, va = { x: 0, y: 0 };
      let cuadro = 0, bajado = 0, quieto = true;
      const avance = E.reloj();
      const pintar = () => {
        cuadro = 0;
        const k = avance(performance.now(), quieto) * 0.7;
        va.x += (meta.x - va.x) * k; va.y += (meta.y - va.y) * k;
        E.camaraBodegon(s.camara);
        s.camara.position.x += va.x * 1.5; s.camara.position.y -= va.y * 0.7;
        s.camara.lookAt(0.2, 1.52, 0);
        giran.forEach((g, i) => { g.rotation.y = giros[i] + va.x * 0.5 * (i % 2 ? 1 : -1) + bajado * (i % 2 ? 2 : -2); });
        s.pintar();
        quieto = Math.abs(meta.x - va.x) + Math.abs(meta.y - va.y) < 0.002;
        if (!quieto) pedir();
      };
      const pedir = () => { cuadro ||= requestAnimationFrame(pintar); };
      const mover = (e: PointerEvent) => { if (e.pointerType !== "mouse" || scrollY > innerHeight) return; meta.x = e.clientX / innerWidth - 0.5; meta.y = e.clientY / innerHeight - 0.5; pedir(); };
      const bajar = () => { if (scrollY > innerHeight * 1.2) return; bajado = scrollY / innerHeight; pedir(); };
      const medidor = new ResizeObserver(() => { s.medir(el.clientWidth, el.clientHeight); s.pintar(); });
      medidor.observe(el);
      addEventListener("pointermove", mover, { passive: true });
      addEventListener("scroll", bajar, { passive: true });
      bajar(); pintar(); setVivo(true);
      cerrar = () => { cancelAnimationFrame(cuadro); medidor.disconnect(); removeEventListener("pointermove", mover); removeEventListener("scroll", bajar); import("@/lib/pieza").then((P) => P.soltar(grupo)); s.cerrar(); };
    };
    const espera = setTimeout(() => arrancar().catch(() => {}), 350); // sin WebGL queda la foto
    return () => { fuera = true; clearTimeout(espera); cerrar(); };
  }, []);
  return (
    <div ref={caja} className="relative aspect-square w-full [mask-image:linear-gradient(90deg,#000_88%,transparent)]">
      <Image src="/piezas/portada.webp" alt="Bodegón de piezas de cerámica: florero azul, botella color hueso, taza roja, cuenco verde y pocillo" fill preload sizes="(max-width: 900px) 100vw, 56vw" className={`object-contain ${vivo ? "invisible" : ""}`} />
      <canvas aria-hidden="true" className={`absolute inset-0 h-full w-full ${vivo ? "" : "opacity-0"}`} />
    </div>
  );
}
