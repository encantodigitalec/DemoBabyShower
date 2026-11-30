# DemoBabyShower — Plantilla maestra

Este proyecto contiene dos demos de invitación de baby shower, para niño y niña, con una estructura compartida en HTML, CSS y JavaScript nativo. No requiere instalación, paquetes ni backend. La adaptación se hizo en este mismo proyecto y no genera una copia paralela.

## Demos

El parámetro `demo` acepta `nino` o `nina`. Sin parámetro, o con uno desconocido, se muestra la variante base de niño. Si se repite, se toma el primer valor permitido. [Abrir el catálogo de demos](docs/catalogo-demos.md).

La configuración se resuelve antes de mostrar la invitación. Los nombres y eventos son ficticios. Las demos simulan el RSVP y no envían mensajes; no muestran métodos ni datos bancarios reales.

## Arquitectura

- `index.html`: estructura compartida y orden de carga.
- `config/baby-shower.js`: configuración base, dos variantes, textos, secciones, temas y recursos.
- `config/baby-shower.example.js`: contrato de configuración para una entrega personalizada.
- `js/resolve-config.js`: validación de URL y configuración, selección y fusión de variantes.
- `js/app.js` y `js/*.js`: render y funciones compartidas: apertura, agenda, cuenta regresiva, galería, Maps, calendario, RSVP, regalos y audio.
- `css/baby-shower.css` y estilos comunes: identidad visual y presentación responsive.
- `assets/images/demos/nino/` y `assets/images/demos/nina/`: fotografías referenciales originales para las demos.
- `assets/audio/cancion.mp3`: canción existente del proyecto, conectada a las dos variantes.
- `docs/asset-manifest.json`: origen, tratamiento, licencia y peso de los recursos.

## Personalización

Configura los datos en `config/baby-shower.js` o parte del contrato en `config/baby-shower.example.js`. Los campos de nombre, textos, fecha, zona horaria, ubicación, fotos, tema y secciones son configurables. Las secciones opcionales se controlan mediante `base.sections`; las ubicaciones aceptan hasta dos elementos y la galería de una a cuatro imágenes. Una dirección habilita el mapa automáticamente; para ubicar un salón con precisión, configura su dirección completa o coordenadas en `base.map`.

Para usar una invitación de cliente, desactiva las demos con `demoEnabled: false`, deja `presets: {}` y configura los datos autorizados del evento. Usa rutas locales `assets/...` y una fecha ISO 8601 con zona explícita. Completa RSVP, mapa y recursos con autorización del cliente.

El resolver limita las imágenes a rutas locales y los mapas a URLs HTTPS de Google Maps. El contenido variable se inserta como texto. No agregues HTML recibido de parámetros o datos del cliente.

## Recursos y validación

Las cuatro fotos referenciales se generaron para este proyecto y muestran detalles de ambientación, no bebés ni familias reales. Se guardan localmente en las carpetas de las dos variantes; el manifiesto registra su uso. En una invitación de cliente, reemplázalas por recursos aprobados para esa entrega.

`assets/audio/cancion.mp3` es la canción existente del proyecto y se conserva para ambas demos. Los derechos de distribución no se verificaron de forma independiente; revisa los permisos antes de publicar. La marca del proyecto se conserva. Consulta `docs/checklist-entrega.md` y actualiza `docs/asset-manifest.json` si cambian los recursos.

Esta plantilla se sirve como archivos estáticos y no tiene paso de build. El catálogo usa rutas relativas para funcionar bajo subruta en GitHub Pages. El código está en el repositorio de GitHub; el despliegue de GitHub Pages no se ha verificado.
