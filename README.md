# CALA Beauty & Spa · Florecé en tu esencia

Abrí [index.html](index.html) con doble clic. Si recibiste el ZIP, extraelo primero y conservá la carpeta de recursos junto a los HTML. Para ir directamente a la carta, abrí [servicios/index.html](servicios/index.html).

La navegación interna, las fotos, las tipografías y la búsqueda funcionan desde el disco. AgendaPro, WhatsApp, Google Maps e Instagram requieren conexión. Es una demo no oficial con `noindex`. Esa etiqueta no restringe el acceso. No se publicó el sitio.

## Recorridos

- **Menú** lleva a las secciones principales. **Servicios +** abre el índice fotográfico de las ocho experiencias y sus cartas filtradas.
- **Descubrí tu momento** baja a la selección de experiencias. Las opciones cambian el encuadre, el texto y los ejemplos. Cada ejemplo abre su ficha directamente.
- En **Cada pétalo, una experiencia** podés alternar motivos con los controles, las flechas del teclado o un gesto horizontal. El enlace sigue la imagen elegida.
- En la **carta** combiná búsqueda y categoría con filtros de duración o precio máximo. Cambiá el orden, abrí una ficha y usá Atrás o Escape para volver. Podés copiar la URL del tratamiento o de la búsqueda.
- Los enlaces de reserva abren la [sucursal de AgendaPro](https://calaestetica.site.agendapro.com/ar/sucursal/463584). Allí se elige el servicio y se confirma la disponibilidad. WhatsApp abre un borrador editable. La web no envía mensajes, crea turnos ni procesa pagos.

## Ejecución y desarrollo

Se usó Node.js 22.19, npm, esbuild, Sharp, Fontsource, vectorizer y Playwright con Chrome instalado. No hay dependencias de servidor para la presentación.

1. `npm ci` instala las herramientas de desarrollo a partir del archivo de bloqueo.
2. `npm run assets` genera el logo, las fuentes e imágenes optimizadas. Sólo hace falta al cambiar los originales de campaña o las tipografías.
3. `npm run build` recompila los HTML, CSS y JS de la raíz y prepara la copia portátil en `dist/`. Repetilo cuando modifiques datos o código.
4. `npm test` comprueba la copia local y la ruta HTTP mediante un servidor de prueba efímero limitado a la máquina. Los destinos comerciales se validan sin completar ninguna operación externa.
5. `npm run review` toma capturas de las secciones y de la carta para inspección en `.impeccable/review/cala/`. En PowerShell se puede elegir Edge con `$env:BROWSER='msedge'`.

No edites los HTML compilados. Los componentes se generan en [src/vistas.mjs](src/vistas.mjs), [src/catalogo.mjs](src/catalogo.mjs) y [src/comun.mjs](src/comun.mjs). El comportamiento se reparte entre `src/cala.js`, `src/carta.js` y `src/interaccion.js`. Los estilos están en `src/styles/` y los módulos de animación de design-taste-frontend en `src/vendor/`. La carta carga sus propios paquetes ligeros. No necesita los módulos de movimiento de la portada.

## Rutas

| Destino | Ruta al servir la carpeta |
| --- | --- |
| Portada, navegación y reserva | `/` |
| Identidad, experiencias y flor | `/#cala`, `/#experiencias`, `/#flor` |
| Detalles, tecnología y entrada a la carta | `/#detalles`, `/#tecnologia`, `/#tratamientos` |
| Turnos y ubicación | `/#turnos`, `/#contacto` |
| Carta completa | `/servicios/` |
| Una categoría oficial | `/servicios/#categoria=tratamientos-faciales` |
| Un grupo editorial | `/servicios/#universo=laser` |
| Una ficha | `/servicios/#tratamiento=peeling-11-5` |

La navegación desde disco conserva el nombre `index.html`. Un alojamiento estático con índice por carpeta admite las rutas cortas sin reglas de reescritura. Los enlaces anteriores a belleza.html, esencia.html y momento.html vuelven al inicio. El ZIP original de la etapa de propuestas permanece separado.

## Documentación

- [Datos, fotografías y decisiones comerciales](docs/etapa-2/contenido.md)
- [Dirección artística y estructura de la experiencia](docs/etapa-2/direccion.md)
- [Pruebas y limitaciones](docs/etapa-2/validacion.md)

Los archivos de la Etapa 1 documentan la exploración previa. La dirección elegida corresponde a Esencia, con el logotipo blanco original vectorizado sobre negro.
