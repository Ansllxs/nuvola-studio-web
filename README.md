# Nuvola Studio

Portafolio de diseño web y desarrollo. Proyecto autónomo en Next.js y TypeScript con exportación estática.

## Vista local

Con Node.js 20 o superior:

```sh
npm ci
npm run dev
```

Abrí http://localhost:3000. Para validar tipos y generar el sitio estático:

```sh
npm run typecheck
npm run build
```

La versión de producción queda en `out/`. Para verla en local podés ejecutar `python3 -m http.server 3000 --bind 127.0.0.1 --directory out`.

## Páginas

- `/proyectos/` contiene el carrusel y la galería.
- `/proyectos/compacta/` abre el visor con el marco de celular seleccionado.
- `/servicios/` reúne los servicios y paquetes.
- `/contacto/` prepara el mensaje. Los enlaces de los paquetes llevan la selección al formulario.

## Contenido editable

- `app/content.ts` tiene los casos, los paquetes, los precios y el canal de contacto.
- Cada paquete muestra «Por cotización» con `price: null`. Para mostrar un monto preliminar, usá por ejemplo `price: { amount: 250000, currency: "CRC", draft: true }`. El monto del ejemplo es ilustrativo.
- El contacto prepara el texto dentro del navegador. La persona lo puede copiar y abrir el DM. Confirmá el usuario propuesto de Instagram antes de publicar. Si configurás un correo, el formulario también puede preparar un borrador en la aplicación de correo.
- Las galerías conservan los mockups aprobados de Bioenergy, las capturas de COELI y el prototipo original de Morpho. El visor usa capturas móviles reales de Bioenergy y Morpho (390 × 844), tomadas de sus proyectos locales, y la captura móvil existente del flujo de COELI. Las imágenes de celular se muestran completas, sin recortar la composición de escritorio.
- El carrusel avanza cada 5 segundos, con pausa manual y suspensión mientras se usa con teclado, está fuera de pantalla o la pestaña está oculta. Respeta movimiento reducido. Flechas, selectores y deslizamiento táctil siguen disponibles.
- Los paquetes comparten un panel de detalles en Inicio y Servicios. Su contenido y precio se editan en `app/content.ts`.
- La navegación se contrae al bajar y vuelve a su tamaño original al regresar al inicio. Mantiene un espacio fijo para evitar saltos en el contenido.
- `app/styles.css` contiene los colores del manual y el movimiento. Las transiciones de scroll usan CSS nativo, con degradación al diseño estático y soporte para movimiento reducido.

## Referencias

Manual de identidad de Nuvola Studio y archivos propios de Bioenergy y COELI. Movimiento original inspirado en los estudios de capas y composición de [The Prompts Factory](https://thepromptsfactory.com/effects).
