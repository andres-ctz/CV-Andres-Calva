---
name: Andrés Calva · CV
description: CV web personal como línea de hardware translúcido Y2K sobre campo cobalto.
colors:
  cobalto: "#1f3cff"
  cobalto-hondo: "#1229c4"
  cobalto-noche: "#0a1680"
  mandarina: "#ff7a1f"
  lima: "#d8ff3a"
  fresa: "#ff5c95"
  uva: "#b896ff"
  tinta: "#0b0b2a"
  tinta-suave: "#2c2c5e"
  hielo: "#f1f3ff"
  cielo: "#dfe4ff"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(1.45rem, 2.2vw, 1.9rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  label-numeric:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  capsula: "999px"
  carcasa: "40px"
  lamina: "32px"
  placa: "22px"
  foco: "12px"
spacing:
  seccion: "clamp(72px, 10vw, 136px)"
  margen: "clamp(20px, 5vw, 72px)"
  ancho: "1240px"
  rejilla: "clamp(18px, 2vw, 28px)"
  carcasa-interior: "clamp(24px, 3vw, 36px)"
  lamina-interior: "clamp(24px, 4vw, 52px)"
components:
  boton-solido:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.cobalto-hondo}"
    typography: "{typography.label}"
    rounded: "{rounded.capsula}"
    padding: "12px 26px"
    height: "52px"
  boton-contorno:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "{colors.blanco}"
    rounded: "{rounded.capsula}"
    padding: "12px 26px"
    height: "52px"
  boton-chico:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.cobalto-hondo}"
    rounded: "{rounded.capsula}"
    padding: "8px 20px"
    height: "44px"
  barra-capsula:
    backgroundColor: "rgba(18, 35, 196, 0.55)"
    textColor: "{colors.hielo}"
    rounded: "{rounded.capsula}"
    padding: "8px 8px 8px 24px"
  carcasa:
    backgroundColor: "{colors.mandarina}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.carcasa}"
    padding: "{spacing.carcasa-interior}"
  lamina:
    backgroundColor: "rgba(255, 255, 255, 0.12)"
    textColor: "{colors.hielo}"
    rounded: "{rounded.lamina}"
    padding: "{spacing.lamina-interior}"
  tecla:
    backgroundColor: "{colors.lima}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.capsula}"
    padding: "9px 18px"
  tecla-interna:
    backgroundColor: "rgba(255, 255, 255, 0.88)"
    textColor: "{colors.tinta}"
    rounded: "{rounded.capsula}"
    padding: "6px 13px"
  carcasa-fecha:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.tinta}"
    typography: "{typography.label-numeric}"
    rounded: "{rounded.capsula}"
    padding: "4px 12px"
---

# Design System: Andrés Calva · CV

## Overview

**Creative North Star: "Hardware translúcido Y2K"**

El CV se presenta como una línea de aparatos de policarbonato de color sobre un campo cobalto saturado. Cada proyecto es una carcasa translúcida (mandarina, lima, fresa o uva) con su stack visible dentro, anotado como componentes con líneas guía; la lectura larga (experiencia, educación, referencias) vive en láminas de vidrio claro y frío. El material es plástico caramelo con brillo especular, no vidrio oscuro con neón.

La densidad es media y la jerarquía es de tres niveles: el campo cobalto (fondo con esferas de plástico caramelo detrás del contenido), las láminas de vidrio (lectura) y las carcasas de color (prueba). El display es pesado, ancho y apretado, siempre en blanco sobre cobalto; el texto corrido es Onest, cómodo y legible. La luz es el estado: las piezas se encienden por dentro al pasar o enfocar, nunca cambian de color.

El mundo rechaza el CV de tarjetas blancas sobre gris y el glassmorphism oscuro con neón.

**Key Characteristics:**
- Campo cobalto dominante; los cuatro colores caramelo solo como carcasas, teclas y esferas.
- Toda forma interactiva o de etiqueta es una cápsula (999px).
- Borde especular blanco, brillo interior y sombra flotante azulada en cada superficie elevada.
- El stack de cada proyecto se dibuja como chips de circuito con líneas guía punteadas.
- Movimiento corto, con salida suave, y un único momento de encendido al cargar.

## Colors

Un cobalto eléctrico que domina, cuatro acentos de plástico caramelo y una tinta casi negra que solo aparece sobre superficies de color.

### Primary
- **Cobalto eléctrico** (cobalto): el campo de toda la página, el color de tema del navegador y del favicon. Ocupa al menos un tercio de cada pantalla.
- **Cobalto hondo** (cobalto-hondo): base del degradado del campo, fondo de `html`, texto de los botones sólidos y riel de la barra de desplazamiento. La cápsula de navegación lo usa al 55 % de opacidad.
- **Cobalto noche** (cobalto-noche): el tono más profundo de la familia; reservado, sin uso visible amplio en la primera construcción. Las sombras flotantes usan su pariente `rgba(6, 10, 90, …)`.

### Secondary
- **Lima ácida** (lima): el acento de estado y de sistema. Anillo de foco, selección de texto, fechas de la trayectoria, viñetas de logros sobre lámina, chips de idiomas, halo del botón sólido al pasar y pulgar de la barra de desplazamiento.

### Tertiary
- **Mandarina** (mandarina), **Fresa** (fresa), **Uva** (uva) y **Lima** (lima): los cuatro plásticos de las carcasas de proyecto, de las teclas de habilidades por grupo y de las esferas de fondo. Cada carcasa mezcla su color con blanco en OKLab (55 % arriba; hacia abajo un tono claro al 82 % de color, con 80 % y 74 % de opacidad) sobre un respaldo hielo al 32 %, y define un tono hondo propio para su sombra interior: mandarina #b8420a, lima #7da300, fresa #b8124f, uva #6a3fd6. Las teclas mandarina y fresa usan tonos aclarados (#ffa05c y #ff8db5) para que la tinta lea con holgura.

### Neutral
- **Tinta** (tinta): todo texto sobre carcasas, teclas y chips de color; puntos guía y LED de logros.
- **Tinta suave** (tinta-suave): tono secundario de la tinta, definido pero sin uso visible en la primera construcción.
- **Hielo** (hielo): texto corrido sobre el campo y sobre las láminas.
- **Cielo** (cielo): texto secundario sobre cobalto (enlaces de la barra, datos de contacto, títulos de grupo, firma).
- **Blanco** (blanco): todos los titulares de display, el botón sólido y los bordes especulares (blanco a 32–85 % de opacidad).

### Named Rules
**La regla del campo cobalto.** El cobalto es el fondo, no un acento: nunca se reemplaza por blanco, gris ni un neutro oscuro.

**La regla de la tinta sobre color.** Sobre plástico de color el texto es tinta; sobre cobalto o lámina el texto es blanco, hielo o cielo. No se mezclan.

**La regla de la lima como estado.** La lima marca foco, selección y fechas; no se usa como color de superficie grande salvo en una carcasa o tecla.

## Typography

**Display Font:** Unbounded (con system-ui, sans-serif), variable 200–900, autoalojada.
**Body Font:** Onest (con system-ui, sans-serif), variable 100–900, autoalojada.

**Character:** Unbounded aporta la anchura redonda y pesada del hardware de fin de siglo; Onest equilibra con una lectura neutra, cálida y compacta. Los números de fecha van en Unbounded con cifras tabulares.

### Hierarchy
- **Display** (800, clamp(2.9rem, 7vw, 6rem), 0.92): el nombre en la portada y el «Hablemos» del cierre (este último hasta clamp(3rem, 9vw, 6rem), 0.95). Blanco, tracking −0.04em.
- **Headline** (800, clamp(2rem, 4.6vw, 3.6rem), 1): títulos de sección sobre el campo. Blanco.
- **Title** (750, clamp(1.45rem, 2.2vw, 1.9rem), 1.05): título de carcasa; la carcasa destacada sube a clamp(1.9rem, 3.2vw, 2.75rem). Los títulos de lámina usan el mismo peso con clamp(1.4rem, 2.4vw, 1.9rem).
- **Title small** (700, clamp(1.15rem, 1.6vw, 1.35rem), 1.2): cargo o título de cada hito y nombre de referencia (1.1rem).
- **Body** (400, 1.0625rem, 1.6): texto corrido; listas de logros a 0.98rem y 1.5. Los logros de trayectoria se limitan a 70ch; la tesis de portada (lead, clamp(1.2rem, 1.8vw, 1.5rem), 1.45) a 34ch.
- **Label** (600–650, 0.95–1.05rem): botones, enlaces de navegación, chips y componentes del stack. Sin mayúsculas forzadas ni tracking abierto. Las teclas desplegables llevan el nombre en Unbounded 700.
- **Label numérico** (Unbounded 600, 0.85–0.9rem, cifras tabulares): fechas en la cápsula de carcasa y en la trayectoria; el contador de la tecla desplegable usa Onest 0.78rem tabular.

### Named Rules
**La regla del display apretado.** Todo titular es Unbounded pesado (700–800) con tracking negativo (−0.02em a −0.04em) y `text-wrap: balance`. Nunca ligero ni espaciado.

**La regla sin rótulos.** No hay texto en mayúsculas pequeñas con tracking abierto sobre los titulares; la jerarquía la llevan el tamaño y el peso.

## Layout

Contenedor único de 1240px centrado, con margen lateral fluido (clamp(20px, 5vw, 72px)) y separación entre secciones de clamp(72px, 10vw, 136px). La portada es una rejilla de dos columnas (1.05fr / 0.95fr) con nombre, tesis, acciones y datos a la izquierda y la carcasa destacada a la derecha, alta mínima min(100svh − 96px, 860px). Los proyectos restantes se disponen en una vitrina de 12 columnas con superposición deliberada: la segunda carcasa ocupa la columna 8–12 en dos filas, centrada y metida 24px sobre la primera. Idiomas y referencias comparten una dupla 0.8fr / 1.2fr. La trayectoria usa filas de fecha + cuerpo (minmax(150px, 0.28fr) / 1fr) separadas por una línea blanca al 18 %.

Responsivo: por debajo de 1080px la navegación se reduce a marca + botón; por debajo de 900px portada, vitrina, dupla e hitos pasan a una columna; por debajo de 480px los botones de acción ocupan el ancho completo. La impresión elimina campo, esferas, navegación y acciones, y deja bordes grises finos sobre blanco.

## Elevation & Depth

Profundidad de plástico real: cada superficie elevada combina un borde especular blanco, un brillo interior (luz arriba, reflejo tenue abajo) y una sombra flotante azulada larga y difusa. Las carcasas añaden una sombra interior de su propio tono hondo y un reflejo radial en la esquina superior. El campo lleva esferas de plástico con sombreado interior. El vidrio (`backdrop-filter`) desenfoca 16–20px y satura 1.5–1.6 en carcasas, láminas y barra.

### Shadow Vocabulary
- **Sombra flotante** (`box-shadow: 0 28px 56px -18px rgba(6, 10, 90, 0.55), 0 8px 18px -8px rgba(6, 10, 90, 0.35)`): carcasas, láminas y barra.
- **Brillo** (`box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(255, 255, 255, 0.35)`): toda pieza de plástico (botón sólido, teclas, chips, fechas, carcasas, láminas, barra).
- **Sombra de tecla** (`0 6px 14px -6px rgba(6, 10, 90, 0.6)`): teclas de habilidades en reposo; al pasar, `0 14px 24px -10px rgba(6, 10, 90, 0.7)` más un resplandor de su propio color.
- **Sombra hundida** (`inset 0 2px 10px rgba(11, 11, 42, 0.18)`): la placa interior de componentes; las teclas internas usan `inset 0 1px 3px rgba(11, 11, 42, 0.2)`.

### Named Rules
**La regla de la luz como estado.** Al pasar o enfocar, una pieza se eleva (−2px botones, −4px teclas, −6px carcasas) y se enciende por dentro (resplandor radial blanco que sigue al puntero, componentes con brillo); no cambia de tono.

**La regla de la sombra azul.** Las sombras son siempre azul noche translúcido, largas y difusas. Ninguna sombra dura desplazada ni negra.

## Shapes

Tres familias de redondeo: cápsula completa (999px) para todo lo que se pulsa o etiqueta (botones, barra, enlaces, teclas, chips, fechas); carcasas muy redondeadas (40px) y láminas algo menos (32px); la placa interior de 22px. Los bordes son blancos y finos (1.5px, 2px en el botón de contorno) con opacidad según material. La placa de componentes lleva una retícula técnica tenue (líneas cada 16px y 32px). Las viñetas son puntos o LED circulares, nunca guiones ni glifos.

## Components

### Buttons
Botones de plástico pulsables, cápsula completa.
- **Shape:** cápsula (999px), alto mínimo 52px (44px en la variante chica).
- **Sólido:** degradado blanco a #e6eaff, texto cobalto hondo, brillo más sombra corta azul; peso 650.
- **Contorno:** borde blanco al 85 % de 2px, relleno blanco al 8 %, texto blanco.
- **Hover / Focus:** sube 2px con la curva de salida (0.4s); el sólido gana un halo lima de 4px; el contorno aclara el relleno al 20 %. Al pulsar baja 1px. Foco: contorno lima de 3px con 3px de separación.
- Los iconos de los botones son trazos propios de 1.75px a 20px, alineados a la izquierda del texto.

### Chips (teclas)
- **Style:** cápsula con degradado del color del grupo (mezclado con blanco arriba, puro abajo), texto tinta 600, brillo y sombra de tecla. El color rota por grupo: lima, mandarina, fresa, uva.
- **Hover:** se inclina hacia el puntero, sube 4px, crece al 106 %, gana un foco de luz blanca bajo el cursor y un resplandor de su color; al pulsar baja 1px y se encoge al 98 %.
- **Desplegable:** una tecla botón (Unbounded 700, contador en cápsula tinta al 14 % y chevrón) abre hacia el lado sus piezas internas: cápsulas blancas al 88 %, hundidas, que entran en cascada (45ms entre piezas). Abierta, la fila gana un riel blanco al 14 % con borde interior. Usa `aria-expanded` y el contenido cerrado queda inerte.
- **Idiomas:** chips lima con brillo, sin sombra exterior.

### Cards / Containers
- **Carcasa (proyecto):** radio 40px, plástico del color del proyecto en degradado translúcido sobre respaldo hielo, texto tinta, borde blanco al 75 %, brillo + sombra interior del tono hondo + sombra flotante, reflejo especular arriba a la izquierda. Contiene cabecera (título y fecha en cápsula), gancho, placa de componentes, logros con LED y enlace a GitHub con flecha. Cada componente de la placa lleva un chip con patas, una barra de nivel (0–100, tomada de `nivelTecnologia` en `src/data/cv.ts`, nunca inventada en el estilo), la línea guía y el nombre con su porcentaje.
- **Carcasa, estados:** se inclina hasta 5° hacia el puntero (perspectiva 1100px), sube 6px y se enciende con un resplandor que sigue al cursor.
- **Lámina (lectura):** radio 32px, vidrio blanco del 12 % al 4 %, borde blanco al 32 %, brillo + sombra flotante, desenfoque 16px, texto hielo, titulares blancos.
- **Internal Padding:** carcasa clamp(24px, 3vw, 36px); lámina clamp(24px, 4vw, 52px).

### Navigation
- **Style:** cápsula adhesiva a 16px del borde superior, cobalto hondo al 55 % con desenfoque 20px, borde blanco al 40 %, brillo + sombra flotante. Marca en Unbounded 700 a la izquierda, enlaces en cápsula (cielo, 500) y un botón sólido chico «Contactar» a la derecha.
- **Hover:** el enlace gana fondo blanco al 16 % y texto blanco.
- **Móvil:** por debajo de 1080px los enlaces se ocultan; quedan marca y botón.

### Placa de componentes (firma)
El stack de cada proyecto se dibuja como lista de chips de circuito (rectángulo con patas, 36×22px, en el tono hondo de la carcasa) unidos a su nombre por una línea guía punteada con un punto tinta en el origen, sobre una placa hundida con retícula técnica. Al pasar o enfocar la carcasa los chips se encienden; al pasar sobre un componente su fila se aclara, la línea guía pasa a tinta y fluye, y el nombre se desplaza 4px; en la carcasa destacada se encienden en cascada al cargar (1.4s, 140ms entre piezas, desde 400ms), salvo con movimiento reducido.

### Trayectoria
Filas de fecha lima (Unbounded tabular) y cuerpo con título blanco, subtítulo hielo y logros con punto lima de 8px, separadas por líneas blancas al 18 %.

## Do's and Don'ts

### Do:
- **Do** mantener el campo cobalto (#1f3cff a #1229c4) como fondo de toda la página.
- **Do** usar cápsula completa (999px) para botones, chips, fechas y navegación.
- **Do** dar a toda superficie elevada borde especular blanco, el brillo interior y la sombra flotante azul.
- **Do** escribir sobre carcasas y teclas de color en tinta (#0b0b2a), y sobre cobalto o lámina en blanco, hielo o cielo.
- **Do** expresar los estados con luz y elevación (subir 2–6px, encenderse por dentro) usando la curva `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Do** mostrar tecnologías como componentes anotados con líneas guía dentro de su carcasa.
- **Do** dibujar los iconos como trazos propios de 1.75px con puntas redondas.
- **Do** respetar `prefers-reduced-motion` y conservar la versión impresa sobria.

### Don't:
- **Don't** poner tarjetas blancas opacas sobre fondo gris.
- **Don't** usar glassmorphism oscuro con brillos neón.
- **Don't** usar sombras duras desplazadas o negras; las sombras son azul noche y difusas.
- **Don't** cambiar el tono de una pieza para marcar un estado; se enciende, no se recolorea.
- **Don't** añadir rótulos en mayúsculas pequeñas con tracking abierto sobre los titulares.
- **Don't** usar los colores caramelo como fondo de página ni para texto sobre cobalto.
