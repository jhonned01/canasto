/* Toma las fotos del catálogo desde los modelos 3D: `npm run fotos` (necesita Playwright instalado y ffmpeg).
   PLAYWRIGHT_DESDE permite usar el Playwright de otra carpeta. Con nombres, solo toma esas piezas. */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const require = createRequire((process.env.PLAYWRIGHT_DESDE ?? process.cwd()) + "/");
const { chromium } = require("playwright");

const entrada = `
import * as E from "./lib/escena"; import * as P from "./lib/pieza"; import { productos, listaEsmaltes } from "./lib/productos";
const lienzo = document.createElement("canvas"); const foto = () => lienzo.toDataURL("image/png");
const s = E.crearEstudio(lienzo, 26, true);
window.lista = productos.flatMap((p) => listaEsmaltes.map((e) => [p.slug, e]));
window.tomar = (slug, e) => { s.medir(800, 800, 1); const p = P.crearPieza(slug, e); p.rotation.y = -0.5; s.escena.add(p); E.encuadrar(s.camara, p, 1.32); s.pintar(); const d = foto(); s.escena.remove(p); P.soltar(p); return d; };
window.portada = () => { s.medir(1500, 1500, 1); const b = E.bodegon(); s.escena.add(b.grupo); E.camaraBodegon(s.camara); s.pintar(); const d = foto(); s.escena.remove(b.grupo); return d; };`;
const { outputFiles } = await build({ stdin: { contents: entrada, resolveDir: process.cwd(), loader: "ts" }, bundle: true, write: false, format: "iife" });
const tmp = join(tmpdir(), `loza-${process.pid}`);
mkdirSync(tmp); mkdirSync("public/piezas", { recursive: true });
const nav = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const guardar = (datos, nombre) => {
  const png = join(tmp, "f.png");
  writeFileSync(png, Buffer.from(datos.split(",")[1], "base64"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", "82", `public/piezas/${nombre}.webp`]);
};
try {
  const pag = await nav.newPage();
  pag.on("pageerror", (e) => console.error("Error:", e.message));
  await pag.setContent("<html><body></body></html>");
  await pag.addScriptTag({ content: outputFiles[0].text });
  const pedidas = process.argv.slice(2);
  const lista = (await pag.evaluate("window.lista")).filter(([s]) => !pedidas.length || pedidas.includes(s));
  if (!pedidas.length || pedidas.includes("portada")) guardar(await pag.evaluate("window.portada()"), "portada");
  for (const [s, e] of lista) guardar(await pag.evaluate(([a, b]) => window.tomar(a, b), [s, e]), `${s}-${e}`);
  console.log(`${lista.length} fotos`);
} finally { await nav.close(); rmSync(tmp, { recursive: true }); }
