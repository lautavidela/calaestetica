GATE: OPEN 5 (rounds used up)

# Validación de CALA · Etapa 1

El resultado de la primera línea corresponde a las tres rondas del control de diseño de **design-taste-frontend** sobre `belleza.html`. Quedan cinco diferencias con el patrón de página comercial de la guía. Las pruebas de funcionamiento de las cuatro vistas se informan por separado.

## Cinco excepciones revisadas

| Señal | Motivo de la excepción |
| --- | --- |
| gaming-suspect | El módulo motion.js provisto por la guía contiene la detección de HeadlessChrome. El sitio activa el movimiento tanto en Chrome interactivo como en las pruebas automatizadas. |
| copy-fact | La descripción menciona General Alvear y el enlace a Maps agrega Mendoza. |
| effect-kind | esbuild integra el módulo picture-develops en cala.js para que funcione sin servidor. En Chrome se observó una animación de filtro en el retrato con 1200 ms de duración. |
| phone-number | El número de WhatsApp es el provisto en el encargo. El mensaje es editable. |
| off-grid | Los 19 px antes de General Alvear en móvil corresponden al ícono de ubicación y su separación. El enlace empieza en el margen. |

## Cinco observaciones abiertas

| Control | Decisión en la propuesta 01 |
| --- | --- |
| copy-headline | Se mantiene «La belleza de ser vos.» tal como se pidió. La frase de apoyo explica el rubro. |
| stagger | Las dos líneas rodean los rasgos del retrato. La guía prefiere un inicio de línea común. |
| container-edges · imagen | La capa de fondo contiene un contenedor para la transición entre dos fotografías durante el cambio de categoría. La guía espera una imagen o video como hijo directo. |
| container-edges · estructura | El título, la reserva, el selector y el pie son piezas independientes. Difieren de la agrupación predefinida de la guía. |
| edge-left | Los tratamientos del retrato se alinean al borde derecho frente al selector. El control de maquetación también señaló esta decisión a 1440 y 1024 px. A 820, 768 y 390 px ese control terminó sin observaciones. |

El verificador señaló además la redacción de botones, la identificación de la imagen y la altura de la sección. Se mantuvieron los llamados a reservar en voseo, el aviso de imágenes conceptuales y una sola pantalla por propuesta. La revisión de textos con `copy-lint` dio cero fallos y cero advertencias en los cuatro HTML.

## Pruebas en navegador

| Vista | Escritorio | Celular |
| --- | --- | --- |
| Selector | [1366 px](capturas/index-1366.jpg) | [390 px](capturas/index-390.jpg) |
| La belleza de ser vos. | [1366 px](capturas/belleza-1366.jpg) | [390 px](capturas/belleza-390.jpg) |
| Florecé en tu esencia. | [1366 px](capturas/esencia-1366.jpg) | [390 px](capturas/esencia-390.jpg) |
| Un momento. Para vos. | [1366 px](capturas/momento-1366.jpg) | [390 px](capturas/momento-390.jpg) |

Los enlaces abren copias livianas de las capturas. El ancho indica el tamaño de ventana al tomarlas.

- `npm run build` y `npm test` terminaron correctamente. Las pruebas abren la copia de dist desde el disco en Chrome con Playwright, sin solicitudes externas. Incluyen carga de tipografías e imágenes, desbordamiento horizontal, botones visibles, controles superpuestos, teclado, cambios rápidos de categoría, movimiento normal y reducido, y errores de página y de consola.
- Se capturaron las cuatro vistas a 1920×1080, 1440×900, 1366×768, 1024×768, 820×1180, 768×1024, 710×760, 430×932, 390×844, 360×800 y 320×640. Las capturas se reproducen en `.impeccable/review/`. En 320×640 se puede desplazar verticalmente para completar las vistas. En 710×760 también se desplazan el índice y la propuesta 03. La reserva quedó dentro de la primera pantalla de las tres propuestas en todas estas medidas.
- El recorrido de interacciones cubre los tres accesos del índice, el regreso, todas las opciones, las flechas, el enlace de salto, Servicios, el cierre y la devolución de foco. Los cuatro botones de la propuesta 01 conservan posición y tamaño al cambiar de categoría en 1366, 390 y 360 px.
- Se compararon los 45 archivos del ZIP por SHA-256 y se probó la copia extraída en Chrome con emulación táctil a 390×844. Se recorrieron las propuestas, el cambio de experiencia, la apertura de servicios, el cierre y el regreso. Queda pendiente cualquier ensayo en dispositivos físicos o en otros motores de navegador.
- Se compararon los enlaces con los datos del negocio. Las consultas HTTP siguieron las redirecciones de AgendaPro, Google Maps, Instagram y el acceso de WhatsApp por número. Se comprobó en el HTML la URL que incluye el texto precargado. La disponibilidad de turnos, los inicios de sesión y las aplicaciones instaladas dependen de terceros. No se enviaron mensajes ni se concretaron reservas.
- Impeccable se aplicó desde sus referencias locales. Su ejecutable no pudo crear la caché de contexto y el detector automático quedó sin ejecutar. Se trabajó en código a partir de las tres direcciones fijadas por el encargo. La revisión visual independiente pidió estabilizar los cuatro controles de la propuesta 01. La segunda revisión calificó ese punto como resuelto (`ship`) en las ocho capturas de estados a 360 y 390 px.

## Rendimiento local

Una carga por ancho en Chrome local con `perf.mjs`. Se informa la transferencia al abrir la vista, con HTML, JavaScript y CSS comprimidos por el servidor de prueba. No se midieron condiciones de producción.

| Vista | 1440 px | 390 px |
| --- | ---: | ---: |
| Selector | 710,3 KiB | 304,3 KiB |
| Belleza | 265,4 KiB | 254,1 KiB |
| Esencia | 216,0 KiB | 204,8 KiB |
| Momento | 293,6 KiB | 181,0 KiB |

Las ocho muestras registraron cero solicitudes fallidas y cero desplazamiento acumulado de diseño. Hubo advertencias por el ancho del retrato de fondo en móvil, el uso de tres familias de fuentes en 02 y 03 y la carga del procesador durante la medición de 02. El retrato se conserva a 1672 px para que el recorte vertical llene la pantalla con suficiente detalle.

## Contenido y procedencia

CALA es la marca proporcionada. Se preservaron los 18 archivos originales y se comprobaron sus huellas SHA-256. Toda la fotografía de campaña es conceptual. En [dirección de arte](direccion.md) se documentan la paleta, las tipografías, las escenas y el tono de voz. La configuración de referencia es `place`, con reserva externa. No se asumieron dominio, horarios, dirección postal, promociones vigentes ni formulario propio.

| Original generado en arte/generado | Motivo de campaña |
| --- | --- |
| portada.png | Retrato panorámico de la primera propuesta |
| rostro.png | Portada del índice, rostro en la flor y cuidado facial |
| cala.png | Flor escultórica de la segunda propuesta y del índice |
| cabello.png | Cabello y movimiento |
| manos.png | Detalle de manicura |
| mirada.png | Cejas y pestañas |
| cuerpo.png | Cuidado corporal |
| laser.png | Depilación láser |
| masajes.png | Masajes |

La presentación funciona con estas imágenes. Para mostrar trabajos, clientas, equipos o instalaciones reales se necesitarán fotografías autorizadas por CALA. Los ejemplos comerciales provienen de [datos/cala.json](../datos/cala.json). Antes de ampliar el catálogo conviene confirmar las duraciones de cejas y pestañas, la composición de los combos y los nombres y categorías marcados para revisión, incluidas las dos entradas de Nutrición y Corte + Botox. No se muestran precios ni descuentos en la demo.
