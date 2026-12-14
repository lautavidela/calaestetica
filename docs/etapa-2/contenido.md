# Datos y materiales de la presentación

## Una fuente de información

[datos/cala.json](../../datos/cala.json) contiene el negocio, el catálogo y las selecciones de campaña. Los componentes leen esa misma fuente al compilar. Cada categoría incluye el nombre de AgendaPro, el archivo de referencia, el identificador de URL, términos relacionados y la foto predeterminada. Sus tratamientos heredan la categoría, la fuente y la foto, salvo que indiquen otra. Cada agrupación editorial declara qué categorías abarca. Las ocho experiencias conviven con las once categorías originales.

Cada servicio tiene un identificador estable, una dirección legible con el ID como sufijo, nombre, descripción disponible, orden, estado de presentación, revisión, precio relevado en ARS, precio confirmado, duración en minutos, fecha de actualización y enlace individual. Un valor nulo expresa falta de confirmación. El campo `estadoValidacion` indica el cotejo de la entrada con el material aportado. La vigencia del precio se controla aparte.

La carta se construye en [src/modelo.mjs](../../src/modelo.mjs). Los resultados se actualizan en el navegador sin consultas remotas. La búsqueda normaliza signos, mayúsculas y tildes. Todas las palabras deben estar presentes en el conjunto formado por nombre, categoría, descripción y términos relacionados. No se deducen diagnósticos ni beneficios. Los filtros de máximos excluyen registros sin el dato correspondiente. El orden por duración deja los tiempos desconocidos al final. La lista predeterminada respeta las categorías. Al ordenar se incluye el grupo en cada fila.

Los parámetros `q`, `categoria`, `universo`, `importe`, `tiempo`, `orden` y `tratamiento` se conservan en el fragmento de la URL. La escritura sustituye la búsqueda en curso para que Atrás no avance letra por letra. Cambiar de categoría o abrir una ficha crea una entrada en el historial.

## Revisión pendiente

- Los 57 precios son orientativos. El precio vigente se consulta en AgendaPro. No se aplicó el descuento de la app. No hay fechas ni importes confirmados inventados.
- Las siete duraciones de Cejas y pestañas quedan en `null`. La captura pequeña no permite comprobarlas todas con seguridad.
- El tercer combo masculino y las abreviaturas de los combos 1, 3 y 4 de Soprano requieren confirmar zonas y alternativas. Se conserva el texto de referencia disponible junto a la interpretación pendiente.
- Masajes conserva Corte + Botox, Mechas y ambas entradas de Nutrición de $28.000 y $30.000 como registros separados. La demo indica que hay que confirmar la categoría. Se usa una imagen de pétalo y se evita atribuir un procedimiento médico a esos nombres.
- El enlace oficial de la sucursal respondió en la consulta pública. No se verificaron enlaces específicos por servicio. Por eso las fichas remiten a la sucursal y piden elegir de nuevo el tratamiento.
- El mensaje de consulta usa `negocio.consulta`, sustituye `{nombre}` por el nombre real y codifica el texto completo con `encodeURIComponent`. Los accesos generales usan `negocio.mensaje`. No se ejecuta ningún envío automático.

## Recursos visuales

Se inspeccionaron el logo, las cinco grillas de Instagram y las doce capturas de AgendaPro. Los originales permanecen en [referencias](../../referencias). El logo en negro y blanco y el favicon proceden de la vectorización de la primera etapa. La flor del hero conserva la fotografía, la luz y la animación aprobadas.

Los originales y las variantes se conservan en [arte/generado](../../arte/generado). Los textos de generación están en [arte/prompts.json](../../arte/prompts.json) y los archivos optimizados en [assets/fotos](../../assets/fotos). Los retratos de Rostro y Cabello se generaron en blanco y negro con ImageGen. Las demás fotos de personas fuera de la portada reciben un tratamiento monocromático en [site.css](../../src/styles/site.css). El campo original de cada foto identifica el archivo que se usa al compilar los recursos.

El retrato de la animación de inicio se conserva por separado. La flor, el pétalo y el cristal mantienen sus tonos naturales. La galería de Instagram se retiró junto con sus recortes, ampliación y filtros. Las fotos actuales son conceptuales. No acreditan clientela, trabajos, aparatos ni resultados.

Antes de publicar conviene verificar derechos y autorizaciones de uso de las imágenes y la marca, revisar precios y resolver los registros pendientes con CALA. Dirección exacta, horarios, políticas y disponibilidad quedan fuera de la demo.
