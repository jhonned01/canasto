# Canasto

Mini tienda en línea con nueve departamentos. En línea en [canasto.jhonned01.dev](https://canasto.jhonned01.dev).

Es una tienda de muestra: no cobra ni envía nada. Los productos, sus fotos y sus marcas son de sus dueños y están solo como ejemplo.

Es el rediseño de una de mis primeras prácticas con Next.js, un clon de Walmart que leía los productos en vivo (la versión original está en el historial). Conserva sus departamentos, sus fotos, el buscador, la ficha con especificaciones y la canasta en ventana.

## Cómo está hecha

- Next.js 16, React 19, Tailwind 4 y Zustand. Todas las páginas son estáticas.
- `lib/productos.json`: 54 productos guardados en el proyecto, sin servicios de pago.
- `lib/productos.ts`: buscador sin tildes, por marca, por departamento y también en inglés.
- `app/@modal/(.)canasta`: la canasta abre como ventana desde la tienda y como página con enlace directo.
- La canasta y los favoritos quedan en el navegador. El pedido sale escrito para WhatsApp.

## Desarrollo

```
npm install
npm run dev
```
