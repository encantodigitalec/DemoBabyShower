# Plan maestro — Adaptación de cumpleaños a baby shower

## Objetivo

Adaptar este proyecto existente, actualmente basado en la plantilla de cumpleaños, para ofrecer dos invitaciones de baby shower: niño y niña. Se trabaja sobre este mismo proyecto; no se crea un clon ni una nueva carpeta. La base de cumpleaños ya está respaldada por el usuario.

Conservar el enfoque, las observaciones y los criterios técnicos de `Plan_Maestro_Cumpleanos_Codex.md` cuando sigan aplicando. Mantener las secciones y funcionalidades que ya ofrece la plantilla, adaptando su contenido y presentación al baby shower. Antes de cualquier implementación, presentar este plan y esperar aprobación para iniciar cambios.

## Hallazgos del proyecto actual

- Sitio estático en HTML, CSS y JavaScript nativo, sin proceso de build.
- `index.html` contiene una única estructura compartida para apertura con sobre, portada, mensaje, detalles, contador, celebración, agenda, galería, código de vestimenta, regalos, RSVP, cierre, reproductor de música, modal de fotos y modal de mapa.
- `config/birthday.js` y `js/resolve-config.js` permiten elegir y combinar variantes desde `?demo=...` antes de mostrar la invitación.
- `js/app.js` renderiza los datos y controla visibilidad de secciones y contenido; los módulos restantes gestionan música, navegación, contador, Maps, galería, WhatsApp y calendario.
- `css/birthday.css` y `css/variables.css` contienen el estilo y las variables de tema. Los recursos de demostración actuales corresponden a cumpleaños, no a baby shower.
- La canción actualizada está en `assets/audio/cancion.mp3` y ya se usa en las configuraciones de cumpleaños.
- El repositorio tiene cambios de cumpleaños sin confirmar. La adaptación debe conservarlos como punto de partida y evitar sobrescribir o borrar trabajo existente.

## Alcance funcional que se conserva

Se mantiene una sola invitación y un solo motor compartido, con datos y recursos distintos para cada demo. Se conservan, adaptadas al evento, estas capacidades:

1. Apertura del sobre y transición a la invitación.
2. Reproductor flotante con reproducción y pausa, usando `assets/audio/cancion.mp3`.
3. Portada con título, nombre o nombres de los padres/familia y fecha.
4. Mensaje e invitación personalizados.
5. Fecha, hora, uno o más lugares, dirección y modal de Google Maps.
6. Agregar fecha al calendario.
7. Cuenta regresiva y estados de evento que ya soporta la plantilla.
8. Bloques opcionales de celebración y agenda.
9. Galería y visor ampliado de fotografías.
10. Código de vestimenta y colores reservados, si aplica.
11. Regalos, métodos disponibles y datos bancarios con las mismas protecciones del modo demo.
12. Confirmación de asistencia por WhatsApp, conservando simulación en demos.
13. Mensaje e imagen de cierre, marca actual y diseño adaptable.
14. Configuración de secciones opcionales sin huecos ni enlaces huérfanos.

No retirar capacidades que ya existan. Si una función no tiene sentido en un baby shower particular, se controla con la configuración de esa variante, no eliminando el soporte común.

## Demos y configuración

- Reemplazar los presets públicos actuales por dos demos identificables, por ejemplo `?demo=nino` y `?demo=nina`, usando el resolver actual y sin duplicar HTML, CSS o JavaScript.
- Preparar textos de ejemplo ficticios y editables, con voz familiar: celebración de la llegada del bebé, bienvenida, lugar, fecha y RSVP. Evitar asumir nombres, detalles médicos, regalos o actividades reales.
- Definir para cada demo paleta, motivos gráficos, tipografía, fotos y textos propios. Permitir cambiar los datos mediante configuración, sin editar componentes.
- Conservar la configuración base y el comportamiento de fallback del resolver; actualizar el catálogo de demos y la guía de parametrización para reflejar el nuevo propósito.
- La copia destinada a un cliente deberá poder desactivar demos públicas y usar solo sus datos, como ya documenta la plantilla.

## Dirección visual y fotografías de referencia

- Niño: lenguaje tierno y contemporáneo; paleta sugerida azul suave, verde salvia y crema. Motivos pequeños como estrellas, nubes o lunas, sin sobrecargar el contenido.
- Niña: lenguaje tierno y contemporáneo; paleta sugerida rosa empolvado, lavanda y crema. Motivos pequeños como flores, estrellas o mariposas, sin imponer estereotipos como requisito.
- Ambas variantes deben compartir jerarquía, legibilidad, estructura y calidad visual. Los colores son presets editables y no restricciones.
- Incorporar fotos referenciales locales para portada, galería y cierre, con una dirección visual coherente por variante. Usar fotografías de stock con permiso verificable para demos o imágenes originales generadas; no usar fotos privadas, hotlinks ni personajes o marcas protegidas. Las imágenes de referencia no deben presentarse como fotos de los bebés o familias ficticias.
- Optimizar y guardar los recursos en `assets/images/demos/nino/` y `assets/images/demos/nina/` siguiendo las convenciones que se definan al implementar. Añadir autoría, URL de origen, licencia, fecha y uso al `docs/asset-manifest.json`.
- Mantener `assets/audio/cancion.mp3` como música configurada para ambas demos. No reemplazarla. El manifiesto y la documentación deben reflejar su ubicación actual; no afirmar derechos de distribución que no estén verificados.

## Fases propuestas

### Fase 0 — Inventario y línea base

Contrastar este plan con `Plan_Maestro_Cumpleanos_Codex.md`, revisar configuración, módulos, estilos, catálogo, checklist, QA y manifiesto. Confirmar qué observaciones de cumpleaños se conservan literalmente y qué textos se adaptan al baby shower. Registrar archivos que cambiarían y riesgos; no cambiar la invitación.

### Fase 1 — Contrato de contenido y demos

Definir los datos ficticios, textos, secciones habilitadas, paletas, motivos y nombres de los presets niño/niña. Acordar textos neutrales configurables para nombres de padres, bebé y familia. Mantener el resolver, los fallbacks y las protecciones de demo.

### Fase 2 — Adaptación visual

Actualizar textos visibles, identidad gráfica, temas, iconografía y estilos responsive para baby shower. Mantener el sobre, el recorrido de la invitación y los componentes funcionales existentes. No reorganizar ni quitar secciones sin necesidad demostrada.

### Fase 3 — Recursos de referencia

Seleccionar o crear recursos visuales locales para portada, galería y cierre de ambas variantes. Optimizar imágenes, describirlas con textos alternativos y actualizar el manifiesto. Conservar la canción existente en `assets/audio/cancion.mp3`.

### Fase 4 — Contenido y comportamiento por sección

Configurar datos, rótulos y mensajes propios del baby shower en todas las secciones. Verificar visibilidad de secciones opcionales, enlaces, mapa, calendario, contador, galería, RSVP, regalos y controles de música con los mismos principios que la base de cumpleaños.

### Fase 5 — Revisión de calidad y documentación

Revisar las dos demos en móvil y escritorio, accesibilidad básica, enlaces y recursos locales, consola y ausencia de contenido residual de cumpleaños o boda. Actualizar catálogo, README, checklist de entrega, QA y manifiesto. No ejecutar build porque el sitio es estático y el proyecto indica que no tiene paso de build. No publicar ni hacer push sin solicitud explícita.

## Archivos previstos

- `config/birthday.js`: sustituir o adaptar presets y datos para las demos de baby shower, respetando el contrato actual.
- `config/birthday.example.js`: actualizar ejemplos y guía de configuración para una invitación de cliente.
- `index.html`: conservar estructura y controles; cambiar únicamente textos semánticos o atributos que deban ser específicos del baby shower.
- `css/birthday.css`, `css/variables.css`, `css/components.css`, `css/sections.css`, `css/responsive.css`: adaptar identidad visual manteniendo estilos funcionales y responsive.
- `js/app.js` y módulos existentes: modificar solo lo necesario para admitir contenido y etiquetas de baby shower; preservar funcionalidades.
- `assets/images/demos/`: añadir recursos referenciales locales para niño y niña.
- `docs/asset-manifest.json`, `docs/catalogo-demos.md`, `docs/checklist-entrega.md`, `docs/qa-ejecucion.md` y `README.md`: actualizar recursos, demos, operación y resultados.
- Este plan: referencia de alcance, fases y criterios para la adaptación.

## Criterios de aceptación

- El proyecto sigue siendo esta misma plantilla, con una estructura compartida y dos demos seleccionables por URL.
- Las demos de niño y niña presentan contenido, paletas y recursos de baby shower sin restos de cumpleaños o boda.
- Se conservan las secciones y funcionalidades existentes; cada sección opcional puede habilitarse o deshabilitarse por configuración.
- `assets/audio/cancion.mp3` continúa conectado al reproductor de ambas variantes.
- Las imágenes referenciales son locales, apropiadas, optimizadas y documentadas en el manifiesto; no se hacen pasar por fotografías de personas ficticias.
- Los enlaces y comportamientos de Maps, calendario, RSVP, galería, contador, regalos y música siguen correspondiendo a la demo seleccionada.
- El README y catálogo explican las dos demos y la configuración para una entrega privada.
- No se crea una copia paralela, no se modifica la base respaldada fuera de este proyecto y no se publica el sitio.

## Registro de ejecución

- Adaptación aplicada dentro de este mismo proyecto: configuración base y demos públicas ahora corresponden a baby shower de niño y niña.
- Se conservaron las secciones y módulos compartidos. Las demos conservan RSVP simulado y no exponen métodos de regalo ni datos bancarios; sí muestran el mensaje genérico de regalo.
- Se añadieron cuatro fotos locales originales para portada y galería. El cierre reutiliza la foto de galería de cada demo.
- `assets/audio/cancion.mp3` permanece conectado en ambas variantes y el manifiesto refleja su tamaño actual.
- Sintaxis JavaScript, resolución de presets y fallback, JSON del manifiesto, rutas de imágenes y contraste de los colores principales fueron verificados. No se ejecutó build.
- Las vistas iniciales de ambas variantes se revisaron en Chromium headless a 390 × 844 px. La revisión interactiva de modales y controles queda pendiente porque Chrome DevTools no estuvo disponible.
