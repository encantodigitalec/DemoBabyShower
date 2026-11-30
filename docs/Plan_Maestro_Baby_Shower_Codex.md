# Especificación de la plantilla Baby Shower

## Objetivo

Mantener una única plantilla estática para las invitaciones de baby shower de niño y niña. Las dos variantes usan el mismo HTML, estilos y módulos; cambian mediante configuración y el parámetro `?demo=nino` o `?demo=nina`.

## Estructura vigente

- `index.html`: recorrido de la invitación, apertura, secciones y modales.
- `config/baby-shower.js`: valores base y las dos demos públicas.
- `config/baby-shower.example.js`: configuración de ejemplo para personalizar una entrega.
- `js/resolve-config.js`: validación y selección de variantes antes de mostrar el sobre.
- `js/`: render, audio, navegación, fecha, galería, calendario, Maps, RSVP y regalos.
- `css/baby-shower.css` y hojas comunes: identidad visual y comportamiento responsive.
- `assets/images/demos/nino/` y `assets/images/demos/nina/`: fotos locales de portada y galería.
- `assets/images/logoencanto.png`: marca activa de la plantilla.
- `assets/audio/cancion.mp3`: pista usada por ambas demos.

## Secciones y funciones

La plantilla conserva apertura con sobre, portada, mensaje, fecha y lugar, contador, celebración, agenda, galería con visor, código de vestimenta, regalos, RSVP por WhatsApp, cierre, música, mapa y enlace de calendario. Las secciones opcionales se controlan en `base.sections`. Las demos simulan el RSVP y ocultan métodos y datos bancarios.

## Configuración y recursos

Los datos de ejemplo son ficticios y editables. La fecha usa ISO 8601 con zona explícita; las rutas de imágenes son locales. Cada demo tiene su propia paleta, textos, foto de portada y foto de galería. El cierre reutiliza la foto de galería. Las fotos son imágenes originales generadas para esta plantilla y muestran detalles de ambientación, no bebés ni familias reales.

La canción existente permanece en `assets/audio/cancion.mp3`. El manifiesto de recursos documenta fotos, marca y audio. La marca existente se conserva.

## Verificación y publicación

La configuración base muestra la demo de niño; los identificadores desconocidos vuelven a la base. El sitio no tiene paso de build. Antes de una entrega, revisa `docs/checklist-entrega.md` y registra las comprobaciones en `docs/qa-ejecucion.md`. Publicar únicamente la copia configurada para el destino correspondiente.
