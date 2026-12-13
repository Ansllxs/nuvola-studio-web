# Nuvola Studio

Portafolio bilingüe de diseño web y desarrollo. Proyecto autónomo en Next.js y TypeScript con exportación estática.

## Vista local

Usá Node.js 20 o superior.

```sh
npm ci
npm run dev
```

Abrí http://localhost:3000. Para validar tipos y generar el sitio estático, ejecutá estos comandos.

```sh
npm run typecheck
npm run build
```

La versión de producción queda en `out/`. Para verla en local podés ejecutar `python3 -m http.server 3000 --bind 127.0.0.1 --directory out`.

## Páginas

El selector del menú cambia de idioma en la misma página. El español usa las rutas originales. El inglés tiene su propia raíz en `/en/`. Ambos grupos usan las mismas secciones y capturas.

| Página | Español | Inglés |
| --- | --- | --- |
| Inicio | `/` | `/en/` |
| Sobre Angie | `/sobre-mi/` | `/en/about/` |
| Proyectos | `/proyectos/` | `/en/projects/` |
| Caso | `/proyectos/[slug]/` | `/en/projects/[slug]/` |
| Vista de celular | `/proyectos/compacta/` | `/en/projects/compact/` |
| Servicios | `/servicios/` | `/en/services/` |
| Contacto | `/contacto/` | `/en/contact/` |

## Contenido editable

- `app/content.ts` contiene los casos, los servicios, los paquetes, los precios y los canales de contacto. `app/localized-content.ts` contiene sus textos en inglés. Las descripciones de cada captura siguen el orden de la galería en español.
- `app/home.tsx` contiene la portada y sus secciones. `app/language.ts` define las rutas equivalentes.
- `app/profile.tsx` reúne la presentación, la trayectoria y la formación de Angie en ambos idiomas. La fecha prevista de graduación se edita en esa página. El indicador de año de `app/profile-history.tsx` acompaña la lectura hasta el final de la trayectoria. El botón descarga el archivo público `public/Angie-Alpizar-CV.pdf` en español.
- `app/profile-hackathons.tsx` presenta [Kumo](https://github.com/KumoPay/kumo-app) y [Spectra](https://github.com/Spectra-io/Spectra-V1). Los reconocimientos se muestran juntos en escritorio y se pueden deslizar en celular. Las animaciones de entrada respetan la preferencia de movimiento reducido.
- `app/profile-highlights.tsx` usa las capturas del portafolio y contiene los textos de los proyectos web. El carrusel avanza cada 6,5 segundos cuando está visible, admite gestos y teclado y respeta la preferencia de movimiento reducido.
- Cada paquete muestra «Por cotización» con `price: null`. Para mostrar un monto preliminar, usá por ejemplo `price: { amount: 250000, currency: "CRC", draft: true }`. El monto del ejemplo es ilustrativo.
- El formulario prepara el mensaje en el idioma elegido. WhatsApp recibe el texto en el enlace. Instagram y Messenger abren el chat y ofrecen el mensaje para pegar. Si el navegador bloquea el portapapeles, la persona puede copiarlo manualmente. El envío se confirma en cada aplicación.
- Cada proyecto presenta la marca y el sitio realizado. Usá `description` para las tarjetas, el carrusel y los buscadores, `story` para la historia de la marca y `storyTitle` y `detail` para contar el trabajo de Nuvola. Cada captura tiene un título, una nota y un encuadre opcional (`crop`).
- El carrusel de Inicio avanza cada tres segundos. Se pausa con el control manual, al navegar con teclado, cuando sale de pantalla o al ocultar la pestaña. Respeta la preferencia de movimiento reducido.
- `app/swipe-row.tsx` permite recorrer proyectos, capturas, servicios y paquetes con gestos, botones o teclado hasta los 800 px. En pantallas más anchas conserva las columnas.
- `app/styles.css` contiene los colores y el movimiento. Al entrar a otra página o recargar, el menú arranca extendido. Se contrae al bajar.

## Referencias

Manual de identidad de Nuvola Studio y archivos propios de Bioenergy y COELI. Movimiento original inspirado en los estudios de capas y composición de [The Prompts Factory](https://thepromptsfactory.com/effects).
