# ECUADOR TV MAX — versión HLS depurada

Aplicación web estática para GitHub Pages, Android y escritorio. Incluye reproductor HTML5/HLS.js, reproductor incrustado cuando el proveedor lo permite, favoritos locales, búsqueda, modo PWA y recuperación ante errores HLS.

## Fuentes incluidas

- **Oromar TV:** HLS `https://stream.oromar.tv/hls/oromartv_hi/index.m3u8`, listado en el catálogo curado Teleonline para Ecuador. La disponibilidad debe comprobarse desde el navegador y puede variar por región o CORS.
- **Teleamazonas:** reproductor incrustado del canal de YouTube indicado en el catálogo curado. Se muestra dentro del reproductor de la app; no abre una pestaña externa.

No se incluyen páginas HTML de televisoras como fallback. Tampoco se incorporan enlaces comunitarios sin autorización verificable, fuentes HTTP inseguras, señales de pago ni enlaces pirateados.

## Limitación importante

No es técnicamente posible garantizar que todas las señales transmitan sin error solo por añadir una URL. El servidor puede bloquear CORS, geolocalizar, rotar tokens, exigir cabeceras o retirar el stream. En la revisión documental disponible, solo Oromar figura con URL HLS directa en el catálogo curado de Ecuador; Teleamazonas figura con inserción del canal oficial. Por eso no se inventan URLs para Ecuavisa, TC, RTS, Gamavisión, Ecuador TV, RTU, TVC ni Telerama.

La presencia de una URL en un directorio no equivale por sí sola a una licencia de retransmisión comercial. Antes de distribuir públicamente la app o monetizarla, confirma los permisos con cada titular.

## Reproducción

- HLS.js para navegadores Chromium/Android.
- HLS nativo cuando el navegador lo admite.
- Alternancia automática por `fallbackUrls` si se configuran fuentes adicionales autorizadas.
- Errores fatales dentro del reproductor; no abre sitios externos.
- Los reproductores incrustados permanecen dentro del marco de video.

## Ejecutar y publicar

1. Descomprime el ZIP.
2. Sube el contenido de la carpeta `ecuador_tv_max` a la raíz de un repositorio GitHub.
3. En GitHub: **Settings → Pages → Deploy from a branch → main → /(root)**.
4. Abre la URL HTTPS de Pages.

Para probar localmente, sirve la carpeta mediante un servidor HTTP; algunas funciones PWA no funcionan abriendo `index.html` directamente.

## Añadir un stream

En `channels.js`, agrega solo una fuente HTTPS que tengas derecho a insertar:

```js
{
  id: 'canal-ejemplo',
  name: 'Canal Ejemplo',
  category: 'Nacional',
  region: 'Ecuador',
  tag: 'Noticias',
  initials: 'CE',
  color: '#2f9e87',
  streamUrl: 'https://servidor-autorizado.example/live/index.m3u8',
  fallbackUrls: [],
  embedUrl: '',
  description: 'Señal en directo',
  sourceType: 'HLS directo',
  sourceStatus: 'configured'
}
```

No uses enlaces extraídos de servicios de pago, listas IPTV sin autorización o páginas HTML como si fueran archivos `.m3u8`.
