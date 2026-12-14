# CALA Beauty & Spa · Etapa 1

Abrí **index.html** con doble clic. El selector y las tres propuestas funcionan desde el disco, sin conexión. Para abrir AgendaPro, Instagram, WhatsApp y Google Maps hace falta internet.

- **01 · La belleza de ser vos.** Elegí Rostro, Cabello, Manos o Cuerpo para cambiar el encuadre y los ejemplos de tratamientos.
- **02 · Florecé en tu esencia.** Pasá el cursor sobre «Descubrí tu momento» para ver el retrato dentro del pétalo. Activá el enlace para explorar los tratamientos.
- **03 · Un momento. Para vos.** Elegí una de siete experiencias para ver la composición y los servicios correspondientes.

Usá «Propuestas» para volver. «Servicios» abre una vista breve en cada propuesta. Podés recorrer los controles con Tab, cambiar de opción con las flechas, seleccionar con Enter o espacio y cerrar Servicios con Escape. Las animaciones respetan la preferencia de movimiento reducido del sistema.

## Presentación

Para compartir una copia local alcanza con la carpeta **dist** completa. Conservá los HTML y la carpeta assets juntos. Si usás el ZIP, extraelo antes de abrir el índice. Ningún paso publica el sitio. Cada vista incluye la instrucción noindex y la indicación de demo. Los enlaces son reales y abren una pestaña o la aplicación correspondiente. WhatsApp queda en borrador y los turnos se gestionan exclusivamente en AgendaPro.

## Desarrollo

Se requiere Node.js 22.19 o compatible para reconstruir la demo. Las dependencias de desarrollo se instalan con `npm ci`. El orden habitual es el siguiente.

1. `npm run assets` prepara SVG, fuentes con sus licencias y fotos WebP. Sólo hace falta al regenerar esos recursos.
2. `npm run build` produce los HTML y los paquetes CSS y JS de la raíz y copia la versión portátil a dist.
3. `npm test` abre dist localmente con Playwright y Chrome instalado. Escribe capturas en .impeccable/review. En PowerShell se puede elegir Microsoft Edge con `$env:BROWSER='msedge'` antes del comando.

Editá las fuentes en **src**. Los HTML y los archivos cala.css y cala.js se regeneran. Las vistas y los controles compartidos se encuentran en src/vistas.mjs, el comportamiento en src/cala.js y los estilos en src/styles. src/vendor conserva los módulos de movimiento de design-taste-frontend 2.5.1. La presentación funciona sin WebGL.

## Materiales y datos

- **referencias** conserva los 18 archivos entregados. El logo se vectorizó desde branding/logo_cala.png. El favicon es un recorte de la L con la cala.
- **arte/generado** conserva las nueve creaciones conceptuales del generador integrado de imágenes de OpenAI. Los textos de generación completos están en [arte/prompts.json](arte/prompts.json) y en los metadatos de los WebP. Las modelos, las manos y los detalles corporales ilustran campañas de belleza. Ninguna imagen documenta a una persona, un trabajo o un resultado real de CALA.
- [datos/cala.json](datos/cala.json) centraliza los enlaces, las 11 categorías, los 57 registros y la selección de servicios. Los precios corresponden a las capturas. Las duraciones no verificadas valen null. Las dos entradas Nutrición siguen separadas bajo Masajes. Revisá los campos validar antes de trabajar en la carta.
- [docs/direccion.md](docs/direccion.md) resume la inspección de referencias y las decisiones de diseño.
- [docs/validacion.md](docs/validacion.md) detalla las pruebas, las observaciones abiertas de composición y las mediciones de carga.
- [DESIGN.md](DESIGN.md) reúne los colores, las tipografías y los criterios visuales de las tres propuestas.

Antes de cualquier publicación comercial se requiere la conformidad de CALA, revisar los permisos de marca, imágenes y personas, y volver a validar la información comercial. La demo no incluye catálogo público de precios, formularios, backend ni reserva propia.
