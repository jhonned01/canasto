/** Estudio de fotos: luz, sombra suave y cámara. Lo usan el visor, la portada y `npm run fotos`. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { crearPieza } from "./pieza";
import type { Esmalte } from "./productos";

/** Suavizado que depende del tiempo y no de los cuadros: dura igual en un equipo lento. */
export function reloj() {
  let antes = 0;
  return (ahora: number, quieto: boolean) => { const dt = quieto ? 1 / 60 : Math.min(0.5, (ahora - antes) / 1000); antes = ahora; return 1 - Math.exp(-dt * 6.5); };
}

/** Sin tarjeta gráfica falla a propósito y la página se queda con la foto; `sinTarjeta` es para tomar las fotos. */
export function crearEstudio(canvas: HTMLCanvasElement, fov = 26, sinTarjeta = false) {
  const render = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: !sinTarjeta });
  render.shadowMap.enabled = true;
  render.shadowMap.type = THREE.VSMShadowMap;
  render.toneMapping = THREE.NeutralToneMapping;
  render.toneMappingExposure = 1.02;
  const escena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(render);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04);
  escena.environment = entorno.texture;
  escena.environmentIntensity = 0.62;
  const sol = new THREE.DirectionalLight("#fff3e0", 2.7);
  sol.position.set(-3.6, 5.2, 3.4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.radius = 7; sol.shadow.blurSamples = 20; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02;
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  escena.add(sol);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: "#1a0f08", opacity: 0.32 }));
  piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true;
  escena.add(piso);
  const camara = new THREE.PerspectiveCamera(fov, 1, 0.1, 60);
  const medir = (ancho: number, alto: number, densidad = Math.min(devicePixelRatio, 2)) => {
    render.setPixelRatio(densidad); render.setSize(ancho, alto, false);
    camara.aspect = ancho / alto; camara.updateProjectionMatrix();
  };
  const cerrar = () => { entorno.dispose(); pmrem.dispose(); render.dispose(); };
  return { render, escena, camara, medir, cerrar, pintar: () => render.render(escena, camara) };
}

/** Ubica la cámara para que la pieza llene el cuadro sin cortarse. */
export function encuadrar(camara: THREE.PerspectiveCamera, pieza: THREE.Object3D, aire = 1.3) {
  const caja = new THREE.Box3().setFromObject(pieza);
  const t = caja.getSize(new THREE.Vector3());
  const radio = Math.max(t.x, t.z) / 2;
  const alto = Math.max(t.y, radio * 1.1), ancho = Math.max(caja.max.x, -caja.min.x, radio) * 2;
  if (t.y < radio) aire *= 0.8; // las piezas bajitas se acercan
  const tan = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const d = Math.max((alto * aire) / 2 / tan, (ancho * aire) / 2 / tan / Math.min(1, camara.aspect)) + radio * 0.6;
  const inclina = THREE.MathUtils.clamp(0.62 - (t.y / (radio * 2)) * 0.22, 0.2, 0.52);
  const centro = new THREE.Vector3(0, t.y * 0.47, 0);
  camara.position.set(0, centro.y + Math.sin(inclina) * d, Math.cos(inclina) * d);
  camara.lookAt(centro);
}

/** Bodegón de la portada. */
export function bodegon() {
  const g = new THREE.Group();
  const bloque = (geo: THREE.BufferGeometry, color: string, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.95 }));
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m);
  };
  bloque(new THREE.CylinderGeometry(0.95, 0.95, 0.7, 96), "#e86a4a", -0.62, 0.35, -0.75);
  bloque(new THREE.CylinderGeometry(0.72, 0.72, 0.34, 96), "#f7efe0", 1.15, 0.17, 0.25);
  bloque(new THREE.CylinderGeometry(0.62, 0.62, 1.15, 96), "#2d4fb5", 1.02, 0.575, -1.35);
  const piezas: [string, Esmalte, number, number, number, number][] = [
    ["florero-gota", "cobalto", -0.62, 0.7, -0.75, 0.4],
    ["taza-madrugada", "tomate", 1.15, 0.34, 0.25, -0.5],
    ["florero-botella", "hueso", 1.02, 1.15, -1.35, 0],
    ["cuenco-caldo", "musgo", -1.0, 0, 1.12, 0],
    ["pocillo-tinto", "hueso", 0.42, 0, 1.42, -0.5],
  ];
  const giran: THREE.Object3D[] = [];
  for (const [slug, e, x, y, z, giro] of piezas) {
    const p = crearPieza(slug, e);
    p.position.set(x, y, z); p.rotation.y = giro; g.add(p); giran.push(p);
  }
  return { grupo: g, giran };
}
export const camaraBodegon = (c: THREE.PerspectiveCamera) => { c.position.set(0.2, 2.9, 9.7); c.lookAt(0.2, 1.52, 0); };
