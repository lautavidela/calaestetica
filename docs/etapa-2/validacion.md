GATE: OPEN 59 (rounds used up)

# Validación de CALA · Etapa 2

La compilación y las pruebas funcionales del sitio y del ZIP extraído pasaron. La versión actual tiene nueve secciones. Se comprobó que la entrada a la carta conduce visualmente a Reservas y que el menú, las fotos de las experiencias y las fichas aplican el tratamiento en blanco y negro. La captura del hero a 1366 px coincidió con la versión aprobada.

La primera línea pertenece al último control automático de diseño de la versión anterior, con galería y fotografías cálidas. No se repitió ese control tras el cambio de dirección. [Este registro](control-diseno.txt) reúne las cinco excepciones con sus motivos y las 59 observaciones individuales, con el elemento afectado, el ancho y el diagnóstico de la herramienta.

## Resultado visual

Abrí el [inicio](section-1366.jpg), la [carta de escritorio](catalogo-1366.jpg) o una [ficha en celular](ficha-390.jpg). Las hojas de contacto incluyen las nueve secciones, el pie, el catálogo y la ficha. Se tomaron con movimiento reducido para poder comparar las fotografías en reposo.

[1920 × 1080](todo-1920.jpg) · [1366 × 768](todo-1366.jpg) · [768 × 1024](todo-768.jpg) · [390 × 844](todo-390.jpg) · [360 × 800](todo-360.jpg)

### Lectura del control automático anterior

En la modalidad `place` de design-taste-frontend, las tres rondas sobre `index.html` registraron 81, 70 y 59 hallazgos abiertos. La última ronda informó además 34 advertencias. El control aplica reglas sobre la disposición a 1440 y 390 px y recorre también la versión de 320 px.

- El patrón pide una barra con los enlaces y la acción principal, un título que nombre el rubro y una portada de hasta siete pantallas. En esa versión se conservaron el menú desplegable, la llamada a reservar dentro del hero, el título aprobado con el rubro en el subtítulo y la secuencia de diez secciones.
- La herramienta marca cambios de tamaño, alineación de líneas, márgenes, columnas, inclinaciones y separadores. La [dirección artística](direccion.md) explica los titulares asimétricos, el contraste negro y marfil y las fotografías que llegan al borde. Conviene revisar las distancias entre secciones si cambian los textos o las imágenes.
- La caja de la foto de la mirada coincide parcialmente con la del título en escritorio. Se revisó la máscara de la flor en las capturas y el texto se lee completo. El tramo de tres pantallas en Detalles se contabiliza en parte como vacío. Durante el desplazamiento el contenido permanece en pantalla y cambia la foto. Con movimiento reducido se ven las tres fotos juntas o en columna.
- El control de texto independiente `copy-lint` dio cero fallos en ambas páginas. En la portada se conservó el aviso `copy-numbered` porque los números identifican las ocho experiencias en el menú y en el selector. La carta no tuvo avisos.

Se aplicaron las referencias locales de Impeccable. Su lanzador no pudo crear la caché de contexto y no se ejecutó su detector automático. La revisión visual independiente confirmó la fidelidad al hero elegido. Tras agregar los enlaces al pie, colocar la categoría debajo del título de la ficha y actualizar [DESIGN.md](../../DESIGN.md), la segunda revisión dio por resueltos esos tres puntos.

## Pruebas ejecutadas

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Se compilaron las dos páginas, los estilos y los scripts. |
| `npm run review` | Chrome completó las capturas de los cinco tamaños indicados y los controles de geometría también a 320, 710, 820, 1024 y 1440 px. No se reportó desborde horizontal ni controles visibles de menos de 44 px en el conjunto medido. |
| `npm test` | Playwright abrió la portada desde disco a 1366 px y desde un servidor HTTP local a 390 px. No registró errores de página, consola o carga en los recorridos. |
| Paquete portátil | Se compararon los 54 archivos extraídos por SHA-256 con el proyecto y la compilación. Se repitió `npm test` sobre la copia extraída con `CALA_TEST_ROOT`. |
| Material original | Se inspeccionaron los 18 archivos de referencias y se verificó que sus huellas SHA-256 se conservaran. |

Las pruebas recorren menú, Servicios, las ocho experiencias, la flor, los controles de teclado y los gestos emulados. Se verificaron los destinos internos y la ausencia de la galería, sus enlaces y su visor. Se comprobó el movimiento activo por separado de la alternativa con movimiento reducido.

La carta conserva las once categorías y los 57 registros. Se comprobó el conteo por categoría, la búsqueda con y sin tilde, los máximos de precio y tiempo, el orden, las fichas, el historial y enlaces directos. Se verificaron las siete duraciones sin confirmar y ambas entradas de Nutrición.

Se cotejaron el número y el mensaje decodificado de WhatsApp en nueve fichas, entre ellas Limpieza Facial profunda, Soft Gel, Hollywood Peeling, Body Sculp (3 zonas) y Diseño y perfilado de cejas. Se comprobó la URL de reserva y se obtuvo respuesta HTTP 200 de la sucursal de AgendaPro. No se reservó, pagó ni envió ningún mensaje. La apertura final de la aplicación de WhatsApp depende del equipo.

## Rendimiento en laboratorio de la versión anterior

Una ejecución local de `perf.mjs` por página, antes de los últimos ajustes del pie, el orden de la ficha, la carga diferida, la retirada de la galería y los nuevos retratos. La transferencia incluye el recorrido de la página. Los valores describen esa ejecución en Chrome.

| Página | Ancho | Transferencia | Desplazamiento acumulado (CLS) | Solicitudes rotas |
| --- | --- | --- | --- | --- |
| Portada | 1440 px | 2041,6 KiB | 0 | 0 |
| Portada | 390 px | 1168,4 KiB | 0 | 0 |
| Carta | 1440 px | 202,8 KiB | 0,007 | 0 |
| Carta | 390 px | 167,9 KiB | 0 | 0 |

La portada tuvo cero fallos y nueve avisos. La carta tuvo cero fallos y cuatro avisos. Señalaron el peso de las fotos en escritorio, el tamaño de la foto recortada de reserva, la escala del logo SVG, las tres familias tipográficas y recursos fuera de pantalla. Después se ajustó la carga diferida del logo y la fotografía de la ficha. No se midió tráfico de producción.

## Alcance de la demo

Las pruebas usaron Chrome con distintos tamaños y emulación táctil. Quedan fuera Safari, Firefox, teléfonos físicos, lectores de pantalla y una auditoría completa de accesibilidad. La demo está marcada `noindex` y no se publicó.

CALA, la localidad, el teléfono y los enlaces provienen del encargo. No se asignaron dominio canónico, formulario, horarios, dirección postal, aparatos instalados ni disponibilidad. La reserva pasa por la sucursal general. Los precios, las dudas del catálogo y el origen de las fotografías figuran en [Datos y materiales](contenido.md).
