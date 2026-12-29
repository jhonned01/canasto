/** Piezas de cerámica generadas por código: un perfil que gira sobre el torno, más asa, pico o tapa. */
import * as THREE from "three";
import { esmaltes, type Esmalte } from "./productos";

type Punto = [radio: number, alto: number];
interface Forma {
  perfil: Punto[];
  grosor?: number;
  /** Qué parte del perfil exterior queda en barro crudo (0 a 1). */
  crudo?: number;
  asa?: { arriba: Punto; abajo: Punto; sale: number; ancho: number };
  pico?: { desde: number; fuerza: number };
  tapa?: { perfil: Punto[]; y: number };
  plato?: Punto[];
  /** Esmaltada también por dentro (piezas planas, donde lo de adentro es lo que se ve). */
  llena?: boolean;
}

/** 1 unidad = 10 cm. */
export const formas: Record<string, Forma> = {
  "taza-madrugada": { perfil: [[0, 0], [0.34, 0], [0.4, 0.04], [0.44, 0.2], [0.45, 0.5], [0.46, 0.9]], crudo: 0.42, asa: { arriba: [0.43, 0.74], abajo: [0.42, 0.26], sale: 0.33, ancho: 0.062 } },
  "pocillo-tinto": { perfil: [[0, 0], [0.19, 0], [0.24, 0.04], [0.33, 0.24], [0.36, 0.55]], grosor: 0.034, crudo: 0.4, asa: { arriba: [0.335, 0.46], abajo: [0.3, 0.17], sale: 0.2, ancho: 0.042 } },
  "vaso-sereno": { perfil: [[0, 0], [0.27, 0], [0.32, 0.04], [0.35, 0.3], [0.34, 0.62], [0.385, 1.05]], crudo: 0.45 },
  "jarra-vereda": { perfil: [[0, 0], [0.36, 0], [0.45, 0.06], [0.61, 0.5], [0.5, 0.98], [0.33, 1.3], [0.4, 1.65]], crudo: 0.3, asa: { arriba: [0.33, 1.38], abajo: [0.56, 0.68], sale: 0.4, ancho: 0.07 }, pico: { desde: 1.3, fuerza: 0.2 } },
  "cuenco-caldo": { perfil: [[0, 0], [0.27, 0], [0.31, 0.05], [0.62, 0.26], [0.78, 0.6]], crudo: 0.45 },
  "plato-domingo": { perfil: [[0, 0], [0.62, 0], [0.7, 0.035], [1.06, 0.075], [1.3, 0.21]], grosor: 0.05, crudo: 0.5, llena: true },
  "ensaladera-plaza": { perfil: [[0, 0], [0.42, 0], [0.47, 0.06], [0.98, 0.32], [1.3, 0.7]], grosor: 0.055, crudo: 0.45, llena: true },
  "azucarera-panela": { perfil: [[0, 0], [0.33, 0], [0.4, 0.05], [0.575, 0.36], [0.5, 0.7], [0.46, 0.76]], crudo: 0.38, tapa: { y: 0.76, perfil: [[0, 0], [0.47, 0], [0.49, 0.03], [0.4, 0.1], [0.14, 0.17], [0.08, 0.21], [0.12, 0.3], [0.08, 0.35], [0.005, 0.36]] } },
  "florero-gota": { perfil: [[0, 0], [0.3, 0], [0.4, 0.06], [0.67, 0.56], [0.5, 1.16], [0.2, 1.6], [0.165, 1.9], [0.27, 2.15]], crudo: 0.26 },
  "florero-botella": { perfil: [[0, 0], [0.44, 0], [0.51, 0.05], [0.525, 0.5], [0.52, 0.95], [0.42, 1.25], [0.16, 1.48], [0.135, 1.8], [0.14, 2.18], [0.2, 2.3]], grosor: 0.04, crudo: 0.3 },
  "matera-patio": { perfil: [[0, 0.09], [0.46, 0.09], [0.51, 0.13], [0.63, 0.7], [0.7, 1.12], [0.76, 1.15], [0.75, 1.3]], grosor: 0.055, crudo: 0.55, plato: [[0, 0], [0.58, 0], [0.64, 0.03], [0.72, 0.14]] },
  "candelero-apagon": { perfil: [[0, 0], [0.46, 0], [0.53, 0.04], [0.5, 0.11], [0.2, 0.15], [0.13, 0.26], [0.13, 0.46], [0.2, 0.6], [0.2, 0.75]], grosor: 0.05, crudo: 0.3 },
};

const EXT = 130; // muestras del perfil exterior
const BORDE = 6;
/** Fracción de la textura (de abajo arriba) donde termina la cara exterior. */
const FIN_EXT = (EXT - 1) / (2 * EXT + BORDE - 1);

function perfilCompleto(p: Punto[], grosor: number, macizo = false): THREE.Vector2[] {
  const curva = new THREE.CatmullRomCurve3(p.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, "centripetal");
  const fuera = curva.getSpacedPoints(EXT - 1).map((v) => new THREE.Vector2(Math.max(0, v.x), Math.max(p[0][1], v.y)));
  if (macizo) return fuera;
  const dentro = fuera.map((v, i) => {
    const a = fuera[Math.max(0, i - 1)], b = fuera[Math.min(EXT - 1, i + 1)];
    const t = new THREE.Vector2().subVectors(b, a).normalize();
    return new THREE.Vector2(Math.max(0, v.x - t.y * grosor), Math.max(p[0][1] + grosor, v.y + t.x * grosor));
  });
  const a = fuera[EXT - 1], b = dentro[EXT - 1];
  const centro = new THREE.Vector2().addVectors(a, b).multiplyScalar(0.5);
  const labio = Array.from({ length: BORDE }, (_, k) => {
    const ang = Math.PI * ((k + 1) / (BORDE + 1));
    const r = new THREE.Vector2().subVectors(a, centro);
    return new THREE.Vector2(centro.x + r.x * Math.cos(ang) - r.y * Math.sin(ang), centro.y + r.x * Math.sin(ang) + r.y * Math.cos(ang));
  });
  return [...fuera, ...labio, ...dentro.reverse()];
}

function azar(semilla: number) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** Dibuja el esmalte: barro crudo abajo, línea ondulada, degradado, motas y vetas del torno. */
function texturas(e: Esmalte, crudo: number, semilla: number, soloEsmalte = false, liso = false, llena = false) {
  const N = 1024;
  const lienzo = () => Object.assign(document.createElement("canvas"), { width: N, height: N });
  const color = lienzo(), aspero = lienzo(), relieve = lienzo();
  const c = color.getContext("2d")!, a = aspero.getContext("2d")!, r = relieve.getContext("2d")!;
  const t = esmaltes[e];
  const rnd = azar(semilla * 7919 + 13);
  const yDe = (v: number) => N * (1 - v);
  const fin = soloEsmalte ? 1 : FIN_EXT;
  const base = soloEsmalte ? 0 : fin * crudo;

  // esmalte exterior con degradado: más claro donde se adelgaza, junto al borde
  const g = c.createLinearGradient(0, yDe(base), 0, yDe(fin));
  g.addColorStop(0, t.tono); g.addColorStop(0.72, t.tono); g.addColorStop(1, t.borde);
  c.fillStyle = liso ? t.tono : g; c.fillRect(0, 0, N, N);
  if (!soloEsmalte) {
    const gi = c.createLinearGradient(0, yDe(fin), 0, yDe(fin + 0.05));
    gi.addColorStop(0, t.borde); gi.addColorStop(1, llena ? t.tono : t.dentro);
    c.fillStyle = gi; c.fillRect(0, 0, N, yDe(fin));
  }
  a.fillStyle = "rgb(0,62,0)"; a.fillRect(0, 0, N, N);
  r.fillStyle = "#808080"; r.fillRect(0, 0, N, N);

  if (!soloEsmalte) {
    const f1 = rnd() * 6, f2 = rnd() * 6;
    const linea = (x: number) => {
      const u = (x / N) * Math.PI * 2;
      return yDe(base) + (Math.sin(u * 2 + f1) * 0.5 + Math.sin(u * 5 + f2) * 0.22) * N * 0.014;
    };
    const abajo = (ctx: CanvasRenderingContext2D, dy: number) => {
      ctx.beginPath(); ctx.moveTo(0, N);
      for (let x = 0; x <= N; x += 4) ctx.lineTo(x, linea(x) + dy);
      ctx.lineTo(N, N); ctx.closePath(); ctx.fill();
    };
    c.fillStyle = "rgba(0,0,0,0.28)"; abajo(c, -7); // el esmalte se acumula y oscurece en la línea
    c.fillStyle = "#c08a63"; abajo(c, 0);
    a.fillStyle = "rgb(0,225,0)"; abajo(a, 0);
    r.fillStyle = "#5c5c5c"; abajo(r, 0);
    c.save(); c.beginPath(); c.rect(0, yDe(base) + 16, N, N); c.clip();
    for (let i = 0; i < 1500; i++) { c.fillStyle = rnd() > 0.5 ? "rgba(90,50,28,0.28)" : "rgba(255,225,195,0.22)"; c.fillRect(rnd() * N, yDe(base) + rnd() * N * base, 1 + rnd() * 3, 1 + rnd() * 1.6); }
    c.restore();
  }
  // motas de hierro
  for (let i = 0; i < 420; i++) {
    const y = rnd() * (soloEsmalte ? N : yDe(base) - 12), s = 0.7 + rnd() ** 3 * 3.4;
    c.fillStyle = `rgba(58,34,22,${0.25 + rnd() * 0.4})`;
    c.beginPath(); c.ellipse(rnd() * N, y, s, s * 0.8, 0, 0, 7); c.fill();
  }
  // vetas del torno
  for (let y = 0; y < N; y += 5 + rnd() * 9) { r.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "0,0,0"},0.1)`; r.fillRect(0, y, N, 2 + rnd() * 3); }

  const tex = (k: HTMLCanvasElement, srgb = false) => {
    const x = new THREE.CanvasTexture(k);
    x.wrapS = THREE.RepeatWrapping; x.anisotropy = 8;
    if (srgb) x.colorSpace = THREE.SRGBColorSpace;
    return x;
  };
  return { map: tex(color, true), roughnessMap: tex(aspero), bumpMap: tex(relieve) };
}

const material = (e: Esmalte, crudo: number, semilla: number, solo = false, liso = false, llena = false) =>
  new THREE.MeshPhysicalMaterial({ ...texturas(e, crudo, semilla, solo, liso, llena), roughness: 1, bumpScale: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.75 });

export function crearPieza(slug: string, e: Esmalte): THREE.Group {
  const f = formas[slug];
  const grosor = f.grosor ?? 0.045;
  const semilla = [...slug].reduce((s, l) => s + l.charCodeAt(0), 0);
  const grupo = new THREE.Group();
  const poner = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const malla = new THREE.Mesh(g, m);
    malla.castShadow = malla.receiveShadow = true;
    grupo.add(malla);
    return malla;
  };

  const cuerpo = new THREE.LatheGeometry(perfilCompleto(f.perfil, grosor), 160);
  if (f.pico) {
    const pos = cuerpo.attributes.position;
    const alto = f.perfil[f.perfil.length - 1][1];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const k = THREE.MathUtils.smoothstep(y, f.pico.desde, alto);
      if (!k) continue;
      const cerca = Math.max(0, -x / (Math.hypot(x, z) || 1)) ** 7;
      pos.setX(i, x - cerca * k * f.pico.fuerza);
      pos.setY(i, y + cerca * k * 0.05);
      pos.setZ(i, z * (1 - cerca * k * 0.25));
    }
    cuerpo.computeVertexNormals();
  }
  poner(cuerpo, material(e, f.crudo ?? 0.35, semilla, false, false, f.llena));

  if (f.asa) {
    const { arriba: [r1, y1], abajo: [r2, y2], sale, ancho } = f.asa;
    const m = Math.max(r1, r2) + sale;
    const curva = new THREE.CatmullRomCurve3([
      new THREE.Vector3(r1 - 0.03, y1, 0), new THREE.Vector3(r1 + sale * 0.55, y1 + 0.03, 0), new THREE.Vector3(m, y1 - (y1 - y2) * 0.28, 0),
      new THREE.Vector3(m - sale * 0.12, y2 + (y1 - y2) * 0.28, 0), new THREE.Vector3(r2 + sale * 0.35, y2 - 0.01, 0), new THREE.Vector3(r2 - 0.03, y2, 0),
    ]);
    const asa = new THREE.TubeGeometry(curva, 80, ancho, 20);
    asa.scale(1, 1, 1.5);
    poner(asa, material(e, 0, semilla + 1, true, true));
  }
  if (f.tapa) poner(new THREE.LatheGeometry(perfilCompleto(f.tapa.perfil, 0, true), 128), material(e, 0, semilla + 2, true)).position.y = f.tapa.y;
  if (f.plato) poner(new THREE.LatheGeometry(perfilCompleto(f.plato, 0.045), 160), material(e, 0.42, semilla + 3));
  return grupo;
}

/** Libera la memoria de la tarjeta gráfica. */
export function soltar(o: THREE.Object3D) {
  o.traverse((n) => {
    if (!(n instanceof THREE.Mesh)) return;
    n.geometry.dispose();
    const m = n.material as THREE.MeshPhysicalMaterial;
    m.map?.dispose(); m.roughnessMap?.dispose(); m.bumpMap?.dispose(); m.dispose();
  });
}
