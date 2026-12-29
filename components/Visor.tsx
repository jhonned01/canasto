"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { esmaltes, foto, type Esmalte } from "@/lib/productos";

interface Motor { cambiar: (e: Esmalte) => void; girar: (r: number) => void; cerrar: () => void }

/** La pieza en 3D: se arrastra para girarla. Solo dibuja cuando algo se mueve. */
export function Visor({ slug, nombre, esmalte }: { slug: string; nombre: string; esmalte: Esmalte }) {
  const caja = useRef<HTMLDivElement>(null);
  const motor = useRef<Motor | null>(null);
  const actual = useRef(esmalte);
  const [vivo, setVivo] = useState(false);

  useEffect(() => { actual.current = esmalte; motor.current?.cambiar(esmalte); }, [esmalte]);

  useEffect(() => {
    const el = caja.current!;
    const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fuera = false;
    (async () => {
      const [E, P] = await Promise.all([import("@/lib/escena"), import("@/lib/pieza")]);
      if (fuera) return;
      const lienzo = el.querySelector("canvas")!;
      const s = E.crearEstudio(lienzo);
      let puesto = actual.current;
      let pieza = P.crearPieza(slug, puesto);
      s.escena.add(pieza);
      const BASE = -0.5;
      let giro = BASE, meta = BASE, cabeceo = 0, metaCabeceo = 0, cuadro = 0, quieto = true;
      const avance = E.reloj();
      const pintar = () => {
        cuadro = 0;
        const k = calma ? 1 : avance(performance.now(), quieto);
        giro += (meta - giro) * k;
        cabeceo += (metaCabeceo - cabeceo) * k;
        pieza.rotation.y = giro;
        E.encuadrar(s.camara, pieza0, 1.32);
        const r = Math.hypot(s.camara.position.y - centro, s.camara.position.z);
        const a = Math.min(1.25, Math.max(0.06, Math.atan2(s.camara.position.y - centro, s.camara.position.z) + cabeceo));
        s.camara.position.set(0, centro + Math.sin(a) * r, Math.cos(a) * r);
        s.camara.lookAt(0, centro, 0);
        s.pintar();
        quieto = Math.abs(meta - giro) + Math.abs(metaCabeceo - cabeceo) < 0.001;
        if (!quieto) pedir();
      };
      const pedir = () => { cuadro ||= requestAnimationFrame(pintar); };
      // Copia quieta para encuadrar: si se midiera la pieza girando, la cámara temblaría con el asa.
      const pieza0 = pieza.clone(); pieza0.rotation.y = BASE; pieza0.updateMatrixWorld(true);
      const { Box3 } = await import("three");
      const c0 = new Box3().setFromObject(pieza0);
      const centro = (c0.max.y - c0.min.y) * 0.47;
      if (fuera) { P.soltar(pieza); s.cerrar(); return; }

      let x = 0, y = 0, toma = false;
      const baja = (e: PointerEvent) => { toma = true; x = e.clientX; y = e.clientY; el.setPointerCapture(e.pointerId); };
      const mueve = (e: PointerEvent) => {
        if (!toma) return;
        meta += (e.clientX - x) * 0.011; metaCabeceo = Math.min(0.9, Math.max(-0.4, metaCabeceo + (e.clientY - y) * (e.pointerType === "mouse" ? 0.005 : 0)));
        x = e.clientX; y = e.clientY; pedir();
      };
      const suelta = () => { toma = false; };
      el.addEventListener("pointerdown", baja); el.addEventListener("pointermove", mueve);
      el.addEventListener("pointerup", suelta); el.addEventListener("pointercancel", suelta);
      const medidor = new ResizeObserver(() => { s.medir(el.clientWidth, el.clientHeight); pintar(); });
      medidor.observe(el);
      motor.current = {
        cambiar: (e) => {
          if (e === puesto) return;
          puesto = e;
          const nueva = P.crearPieza(slug, e);
          s.escena.remove(pieza); P.soltar(pieza);
          pieza = nueva; s.escena.add(pieza);
          if (!calma) meta += Math.PI * 2;
          pedir();
        },
        girar: (r) => { meta += r; pedir(); },
        cerrar: () => {
          cancelAnimationFrame(cuadro); medidor.disconnect();
          el.removeEventListener("pointerdown", baja); el.removeEventListener("pointermove", mueve);
          el.removeEventListener("pointerup", suelta); el.removeEventListener("pointercancel", suelta);
          P.soltar(pieza); s.cerrar();
        },
      };
      s.medir(el.clientWidth, el.clientHeight); pintar();
      setVivo(true);
      if (actual.current !== puesto) motor.current.cambiar(actual.current);
      else if (!calma) { meta = BASE + Math.PI * 2; pedir(); }
    })().catch(() => {}); // sin WebGL queda la foto
    return () => { fuera = true; motor.current?.cerrar(); motor.current = null; };
  }, [slug]);

  return (
    <div
      ref={caja} tabIndex={0} role="group" aria-label={`${nombre} en 3D. Usa las flechas izquierda y derecha para girarla.`}
      onKeyDown={(e) => { const r = { ArrowLeft: -0.4, ArrowRight: 0.4 }[e.key]; if (r) { e.preventDefault(); motor.current?.girar(r); } }}
      className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <Image id="foto-pieza" src={foto(slug, esmalte)} alt={`${nombre}, esmalte ${esmaltes[esmalte].nombre.toLowerCase()}`} fill preload draggable={false} sizes="(max-width: 900px) 100vw, 58vw" className={`object-contain ${vivo ? "opacity-0" : ""}`} />
      <canvas aria-hidden="true" className={`absolute inset-0 h-full w-full ${vivo ? "" : "opacity-0"}`} />
      {vivo && <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center"><span className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lg">Arrastra para girarla</span></p>}
    </div>
  );
}
