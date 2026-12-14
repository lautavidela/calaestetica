---
name: "CALA Beauty & Spa"
description: "Selector y tres portadas para comparar propuestas de diseño."
colors:
  ink: "#211c18"
  ivory: "#faf8f3"
  blanco: "#fff"
  cacao: "#29170e"
  crema: "#fffaf3"
  negro: "#000"
  petalo: "#faf6ef"
  papel: "#f7f2eb"
  rubor: "#f4e8e3"
  arena: "#ece5db"
  cafe: "#2b211c"
  terracota: "#795747"
  cobre: "#704c39"
  p-ink: "#111"
  p-accent: "#40342e"
typography:
  display-belleza:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "min(9.85vw, 18svh)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  display-esencia:
    fontFamily: "Italiana, Georgia, serif"
    fontSize: "min(8.25vw, 14.5svh)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-momento:
    fontFamily: "Bodoni, Georgia, serif"
    fontSize: "min(5.45vw, 10svh)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "4.25vw"
    fontWeight: 450
    lineHeight: 0.94
    letterSpacing: "-0.037em"
  title:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(28px, 2.65vw, 52px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title-servicios:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(34px, 3.4vw, 56px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  nav:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "clamp(15px, 1.12vw, 19px)"
    fontWeight: 450
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "clamp(11px, 0.81vw, 14px)"
    fontWeight: 550
    lineHeight: 1.3
    letterSpacing: "0.145em"
  reserva:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "clamp(11px, 0.81vw, 14px)"
    fontWeight: 550
    lineHeight: 1.3
    letterSpacing: "0.105em"
  zona:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(19px, 1.7vw, 34px)"
    fontWeight: 450
    lineHeight: 1.2
  experiencia:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "clamp(16px, 1.26vw, 25px)"
    fontWeight: 400
rounded:
  recto: "0px"
  ovalo: "50%"
spacing:
  s-2: "8px"
  xs: "12px"
  sm: "16px"
  md: "20px"
  lg: "24px"
  xl: "32px"
components:
  reserva-belleza:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.cacao}"
    typography: "{typography.reserva}"
    rounded: "{rounded.recto}"
    padding: "14px clamp(20px, 2vw, 38px)"
  reserva-esencia:
    backgroundColor: "{colors.petalo}"
    textColor: "{colors.negro}"
    typography: "{typography.reserva}"
    rounded: "{rounded.recto}"
    padding: "14px clamp(20px, 2vw, 38px)"
  reserva-momento:
    backgroundColor: "{colors.cafe}"
    textColor: "{colors.papel}"
    typography: "{typography.reserva}"
    rounded: "{rounded.recto}"
    padding: "14px clamp(20px, 2vw, 38px)"
  reserva-servicios:
    backgroundColor: "{colors.p-accent}"
    textColor: "{colors.ivory}"
    typography: "{typography.reserva}"
    rounded: "{rounded.recto}"
    padding: "14px clamp(20px, 2vw, 38px)"
  propuesta:
    textColor: "{colors.blanco}"
    typography: "{typography.headline}"
    padding: "clamp(24px, 2.55vw, 60px)"
    rounded: "{rounded.recto}"
  navegacion:
    typography: "{typography.nav}"
  zona-activa:
    textColor: "{colors.blanco}"
    typography: "{typography.zona}"
    width: "3.15em"
  experiencia:
    typography: "{typography.experiencia}"
    textColor: "{colors.ink}"
  experiencia-activa:
    textColor: "{colors.cobre}"
  servicio:
    textColor: "{colors.p-ink}"
    typography: "{typography.body}"
    padding: "12px 0"
  miniatura:
    width: "clamp(75px, 6.25vw, 112px)"
    rounded: "{rounded.ovalo}"
---

# Sistema visual de CALA Beauty & Spa

## Extensión aprobada · Florecé en tu esencia

La portada definitiva es Esencia. La cala monumental, los titulares partidos en Italiana y Cormorant, el fondo negro, el logo central y los controles en DM Sans se conservan. Menú ocupa el lugar de Propuestas y Servicios abre un índice fotográfico de ocho universos. El visitante llega a la carta desde ese índice, desde las experiencias o desde la flor interactiva. El pie reúne los canales comerciales y la navegación.

En la carta se usan las mismas tipografías sobre blanco. Once categorías de AgendaPro conservan su propio orden. La búsqueda se combina con una columna de categorías en escritorio y una lista desplegable en celular. Cada ficha abre con el nombre del servicio, la categoría, los datos disponibles y las dos acciones de contacto. Los retratos de servicios van en blanco y negro. El hero conserva su color original.

La [guía de la etapa actual](docs/etapa-2/direccion.md) describe las nueve secciones. Las referencias al selector, las tres propuestas y el diálogo de siete categorías que siguen documentan exclusivamente la exploración de la primera etapa.

## Overview

**«Retratos y pétalos a escala de revista»**

La luz color miel deja ver la textura de la piel, el pelo y los pétalos. Los títulos grandes ocupan los márgenes de la foto o el espacio que queda entre imágenes.

El logotipo conserva la cala en la L y el descriptor «Beauty & Spa». La navegación en DM Sans y las flechas de trazo fino se mantienen al cambiar de portada.

- Títulos con serif y énfasis en cursiva.
- Fotografías rectangulares y divisiones de un píxel.
- Una sola acción con fondo pleno en cada vista.

## Colors

La tinta sobre marfil identifica el selector. El blanco distingue los títulos y las acciones sobre cada foto.

| Vista | Fondo y texto | Acentos |
| --- | --- | --- |
| Belleza | Cacao y crema | Blanco en la zona activa |
| Esencia | Negro y pétalo | La flor aporta la luz cálida |
| Momento | Papel y tinta | Café para reservar, terracota en la cursiva y cobre en la fila activa |
| Servicios | Marfil y carbón | Nogal para reservar |

En Momento, el fondo cambia a rubor para manos y mirada, y a arena para masajes y cuerpo. El borde de la foto secundaria acompaña el cambio.

**Contraste de la reserva.** Usá un botón claro sobre las fotos oscuras y uno oscuro sobre los fondos claros. El texto toma el color del fondo de la vista.

## Typography

Cormorant Garamond reúne las tres propuestas en el selector. La segunda línea va en cursiva (430). En Belleza, la cursiva destaca «belleza» y «vos». En Esencia, «en tu» usa Cormorant en cursiva (0,62 em) entre las palabras en Italiana. Momento combina Bodoni Moda con Cormorant para el nombre de la experiencia.

DM Sans se usa en el texto, los enlaces y las listas. La reserva va en mayúsculas con menos espacio entre letras que «Ver propuesta». Los números de los índices conservan un ancho uniforme.

## Layout

El selector pasa de tres columnas iguales a tres franjas apiladas hasta 680 px. En celular, la foto queda a la derecha y el texto a la izquierda, con 15 px de margen exterior y 10 px entre franjas.

Las portadas comparten una cabecera de tres columnas con el logo centrado. El margen lateral varía entre 32 y 96 px (4,5 vw). Baja a 20 px hasta 680 px y a 16 px hasta 389 px.

- **Belleza** distribuye el título a los costados del retrato. En formato vertical o hasta 850 px, el texto se reúne abajo.
- **Esencia** deja el centro para la cala. En celular, el tallo se funde con el negro antes de la reserva.
- **Momento** reparte el ancho entre tres columnas (34 %, 37 % y 25 %) con calles del 2 %. Hasta 960 px usa dos columnas. Hasta 680 px apila fotos, índice y detalle, con las opciones en dos columnas.

Las portadas ocupan al menos la altura visible (100 svh). En pantallas bajas, el contenido puede extenderse hacia abajo.

## Elevation & Depth

Las fotos se separan con recortes y bordes del color del fondo. Los degradados oscurecen la zona de lectura. Sólo el título de Esencia lleva sombra en formatos angostos. El diálogo atenúa la vista de fondo. Los botones y las fotos no llevan sombra de caja.

## Shapes

Los encuadres, el diálogo y los botones tienen esquinas rectas. La miniatura de «Descubrí tu momento» es ovalada (3∶4) y se oculta hasta 680 px. Las flechas son SVG de trazo fino con puntas redondeadas.

## Components

- **Propuesta.** Toda la foto es un enlace. Al recibir foco o pasar el puntero, la flecha avanza 8 px.
- **Navegación.** «Propuestas» vuelve al selector. «Servicios» abre el diálogo. El foco visible en enlaces y botones tiene un contorno de 2 px separado 4 px.
- **Reserva.** El enlace a AgendaPro lleva una flecha diagonal. Su altura mínima va de 52 a 64 px en escritorio y baja a 48 px en celular. Al pasar el puntero, el color de la acción se mezcla con un 16 % del fondo.
- **Selección.** En Belleza, la zona activa va en cursiva y subrayada. En Momento, la fila activa sube a peso 600 y muestra una flecha que se reemplaza por un subrayado en celular. Las flechas del teclado, Inicio y Fin cambian la opción y el foco.
- **Servicios.** El diálogo muestra una foto y una lista de siete categorías. Sólo la elegida despliega ejemplos. En celular ocupa la pantalla y ubica la imagen arriba. Cerrar el diálogo conserva la selección de la portada.

Con movimiento reducido, las fotos y los textos cambian sin transiciones. La selección sigue visible.

## Do's and Don'ts

### Hacé

- Conservá el logotipo completo en su versión clara u oscura.
- Mostrá qué opción está activa también con una línea, una flecha o un cambio de peso.
- Revisá el recorte de cada foto con el título, las opciones y la reserva visibles.

### Evitá

- No tapes el rostro ni la flor con el texto de la portada.
- No hagas depender la selección de pasar el puntero.
- No presentes las imágenes conceptuales como resultados de tratamientos.
