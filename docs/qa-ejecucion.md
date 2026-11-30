# Revisión de la adaptación a baby shower

Fecha: 30 de noviembre de 2026.

## Verificaciones realizadas

- `node --check` pasó en los archivos JavaScript del proyecto.
- El manifiesto `docs/asset-manifest.json` se pudo leer como JSON y los tamaños de las cuatro imágenes generadas coinciden con los archivos guardados.
- Una comprobación temporal con el resolver verificó la variante `nino`, `nina` y el fallback de un identificador desconocido. Los nombres, portadas, música, secciones de regalos y protección de métodos/datos bancarios corresponden a lo configurado.
- Google Chrome headless cargó `nino`, `nina` y el fallback desde `index.html`. El título, la imagen de portada, la galería, el mensaje de regalos, el texto de RSVP y la pista `assets/audio/cancion.mp3` aparecen en el DOM según la variante. No se encontró texto de cumpleaños en el contenido renderizado.
- Se capturaron vistas de apertura a 390 × 844 px para ambas variantes. El sobre, título, monograma y paleta se muestran; los recursos nuevos son bodegones de ambientación, no retratos de bebés o familias reales.
- El color principal azul `#557896` tiene contraste calculado de 4.65:1 con texto blanco; el rosa `#A75C76`, 4.73:1.
- No se ejecutó build: este proyecto estático no tiene paso de build.

## Límites de esta revisión

- La conexión de Chrome DevTools no estuvo disponible para automatizar clics y recorrer cada modal o sección. La carga headless y la inspección del DOM confirman la configuración; una revisión interactiva completa en navegador queda pendiente.
- Después de capturar las vistas se acortó el texto de ayuda y se limitó el ancho de la apertura móvil. No se repitió la captura visual tras ese ajuste.
- No se probó el sitio publicado en GitHub Pages ni en dispositivos físicos.
- `assets/audio/cancion.mp3` se conserva y apunta a 5,541,648 bytes. Sus derechos de distribución no se verificaron de forma independiente.
- Las fotos generadas son referenciales. Para una invitación de cliente deben reemplazarse por imágenes aprobadas por la familia.
