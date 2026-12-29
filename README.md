# Loza

Mini tienda de cerámica: giras cada pieza en 3D, escoges el esmalte y el pedido sale escrito para WhatsApp.
En línea en [loza.jhonned01.dev](https://loza.jhonned01.dev).

Es una tienda de muestra: las piezas son inventadas y no se cobra ni se envía nada.

Nació como una práctica de rutas paralelas e interceptadas de Next.js (la versión original, CopyWalmart, está en el historial). Esa idea sigue aquí: el carrito abre como ventana lateral desde la tienda (`app/@modal/(.)carrito`) y como página completa con enlace directo (`app/carrito`).

## Cómo está hecha

- Next.js 16, React 19, Tailwind 4, Three.js y Zustand. Todas las páginas son estáticas.
- `lib/pieza.ts`: las piezas se modelan por código. Un perfil gira como en el torno; el esmalte, las motas y el barro crudo se dibujan en un lienzo.
- `lib/escena.ts`: luz, sombra y cámara. Solo dibuja cuando algo se mueve; sin tarjeta gráfica queda la foto.
- `lib/productos.ts`: catálogo, precios y envío.
- `npm run fotos`: vuelve a tomar las fotos del catálogo desde los modelos (necesita Playwright y ffmpeg).

## Desarrollo

```
npm install
npm run dev
```
