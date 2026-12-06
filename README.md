# ECUADOR TV MAX

Aplicación web estática, adaptable a móviles y lista para GitHub Pages. Incluye guía de canales, búsqueda, filtros, favoritos locales, reproductor HLS interno, soporte para reproductor oficial incrustable, modo instalable (PWA) y caché de la interfaz.

## Importante sobre las señales

El proyecto no incluye URLs de retransmisión no autorizadas ni inventa streams. Para los canales sin HLS o embed autorizado configurado, intenta mostrar la página oficial del canal dentro del marco del reproductor. Esto es una prueba de compatibilidad, no una garantía de reproducción: algunos proveedores bloquean iframes mediante CSP/X-Frame-Options, exigen inicio de sesión o aplican restricciones geográficas. En esos casos la app no abre pestañas externas y muestra el aviso dentro del reproductor.

Para habilitar un canal en reproducción interna, el administrador debe contar con:
- `streamUrl`: URL HTTPS directa `.m3u8` cuyo uso esté autorizado por el titular; o
- `embedUrl`: URL HTTPS de un reproductor que el titular permita insertar en sitios de terceros. Si no existe, la app intenta cargar `officialUrl` dentro del marco, siempre sujeto a las políticas del sitio.

Edita `channels.js` y coloca el valor correspondiente. No uses una URL de una página HTML como `streamUrl`. No uses URLs extraídas de servicios de pago ni de directorios de terceros sin permiso.

## Ejecutar localmente

Abre `index.html` para revisar la interfaz. Para PWA/service worker y pruebas de reproducción es mejor servir la carpeta por HTTP/HTTPS (por ejemplo, la vista previa de VS Code o un servidor estático).

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos y carpetas de este ZIP a la raíz del repositorio.
3. En **Settings → Pages**, selecciona **Deploy from a branch**.
4. Elige `main` y `/ (root)`, guarda y espera la publicación.
5. Abre la URL HTTPS asignada por GitHub Pages.

## Archivos

- `index.html`: estructura de la aplicación.
- `styles.css`: diseño adaptable.
- `app.js`: interfaz y lógica de reproducción.
- `channels.js`: catálogo y configuración de fuentes.
- `sw.js`, `manifest.webmanifest`: PWA y caché de interfaz.

## Canales incluidos

Ecuavisa, Teleamazonas, TC Televisión, RTS, Gamavisión, Ecuador TV, Oromar TV, RTU, TVC/Televicentro, Telerama, Canela TV, Canal Uno, Ecotel TV, Manavisión y Telesucesos.

Las páginas oficiales/referencias se revisan a fecha de creación, pero su disponibilidad, políticas de inserción y acceso pueden cambiar.


## Fuentes oficiales revisadas (6 de diciembre de 2026)

Se localizaron páginas oficiales de señal en vivo o secciones en vivo para Ecuavisa, RTS, Gamavisión, Oromar y Telerama. Teleamazonas puede solicitar autenticación para contenido en vivo. El dominio de RTU consultado aparece aparcado, por lo que no se marca como señal confirmada. La existencia de una página oficial no garantiza que acepte inserción dentro de una web de terceros.
