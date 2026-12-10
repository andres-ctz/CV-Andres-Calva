---
name: Andrés Calva · CV
description: CV web personal como hardware de vidrio líquido en una noche neofuturista, con neón contenido.
colors:
  noche: "#05060d"
  abismo: "#0a0c1c"
  niebla: "#e8ecff"
  bruma: "#a9b1d6"
  blanco: "#ffffff"
  cian: "#22e6ff"
  magenta: "#ff3dcf"
  acido: "#c6ff3d"
  violeta: "#9b7bff"
  vidrio-base: "rgba(12, 14, 34, 0.55)"
  vidrio-borde: "rgba(255, 255, 255, 0.14)"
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
    fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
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
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  pastilla: "999px"
  carcasa: "32px"
  lamina: "28px"
  placa: "20px"
  componente: "10px"
spacing:
  margen: "clamp(20px, 5vw, 72px)"
  seccion: "clamp(72px, 10vw, 136px)"
  ancho: "1240px"
  hueco-vitrina: "clamp(18px, 2vw, 28px)"
  relleno-carcasa: "clamp(24px, 3vw, 36px)"
  relleno-lamina: "clamp(24px, 4vw, 52px)"
components:
  button-primary:
    backgroundColor: "{colors.cian}"
    textColor: "{colors.noche}"
    rounded: "{rounded.pastilla}"
    padding: "12px 26px"
    height: "52px"
  button-glass:
    backgroundColor: "{colors.vidrio-base}"
    textColor: "{colors.niebla}"
    rounded: "{rounded.pastilla}"
    padding: "12px 26px"
    height: "52px"
  button-small:
    backgroundColor: "{colors.cian}"
    textColor: "{colors.noche}"
    rounded: "{rounded.pastilla}"
    padding: "8px 20px"
    height: "44px"
  nav-capsule:
    backgroundColor: "{colors.vidrio-base}"
    textColor: "{colors.bruma}"
    rounded: "{rounded.pastilla}"
    padding: "8px 8px 8px 24px"
  carcasa:
    backgroundColor: "{colors.vidrio-base}"
    textColor: "{colors.niebla}"
    rounded: "{rounded.carcasa}"
    padding: "{spacing.relleno-carcasa}"
  lamina:
    backgroundColor: "{colors.vidrio-base}"
    textColor: "{colors.niebla}"
    rounded: "{rounded.lamina}"
    padding: "{spacing.relleno-lamina}"
  tecla:
    backgroundColor: "{colors.vidrio-base}"
    textColor: "{colors.niebla}"
    rounded: "{rounded.pastilla}"
    padding: "9px 18px"
  chip-idioma:
    textColor: "{colors.acido}"
    rounded: "{rounded.pastilla}"
    padding: "8px 16px"
---

# Design System: Andrés Calva · CV

## Overview

**Creative North Star: "Hardware de vidrio en la noche neofuturista"**

El CV es una línea de hardware de vidrio líquido oscuro flotando sobre una noche casi negra. Cada proyecto es una carcasa de vidrio tintada por un solo neón, con su stack visible dentro como componentes montados en una placa: chip, barra de nivel, línea guía y porcentaje. El neón es luz que sale del hardware, no pintura de cartel: vive en bordes, LEDs, barras y halos, y nunca en grandes superficies planas.

El fondo es serio y en movimiento lento: un degradado de noche a abismo, tres luces de neón (cian, magenta, violeta) que derivan en ciclos de 38 a 52 segundos y una red de pistas de circuito ortogonales con codos a 45 grados por las que viaja de vez en cuando un pulso cian. Todo el movimiento del fondo es ambiental; el movimiento con intención vive en las piezas que el reclutador toca (inclinación al puntero, luz que sigue al cursor, barras que se cargan al entrar en pantalla).

La densidad es de portafolio, no de panel: secciones amplias, una vitrina asimétrica de doce columnas y láminas de vidrio para la lectura larga. El sistema rechaza el CV de tarjetas blancas y el neón chillón de cartel; el tono es oscuro, preciso y profesional.

**Key Characteristics:**
- Noche casi negra con vidrio oscuro desenfocado (22px, saturación 1.6) y borde especular.
- Un neón por pieza: cian, magenta, ácido o violeta, inyectado por una sola variable de color.
- Display Unbounded en blanco puro, apretado y pesado; texto Onest en niebla.
- Profundidad por sombra larga oscura más halo interior del neón propio.
- Movimiento lento y ambiental en el fondo; respuesta física y corta en las piezas.

## Colors

Una noche azul casi negra, dos neutros fríos para el texto y cuatro neones saturados que funcionan como luz, nunca como relleno.

### Primary
- **Cian de señal** (cian): el neón principal y el único color de acción. Botón Contactar sólido, foco visible, selección de texto, iconos de datos, fechas de la trayectoria, LEDs de la trayectoria, pulsos del circuito, barra de desplazamiento y carcasa destacada de App Maestría.

### Secondary
- **Magenta de neón** (magenta): tinte de carcasa y de grupo de habilidades; segunda luz del fondo.
- **Violeta eléctrico** (violeta): tinte de carcasa y de grupo; tercera luz del fondo.

### Tertiary
- **Ácido** (acido): tinte de carcasa y de grupo, y color fijo de las pastillas de idiomas.

### Neutral
- **Noche** (noche): fondo de página, color del texto sobre el botón cian y `theme-color`.
- **Abismo** (abismo): extremo inferior del degradado del fondo.
- **Niebla** (niebla): texto de lectura y de piezas.
- **Bruma** (bruma): texto secundario (subtítulos, datos de contacto, enlaces de navegación en reposo, firma, intereses).
- **Blanco** (blanco): exclusivo de los titulares en Unbounded (nombre, títulos de sección, de lámina, de carcasa, de hito y de referencia).
- **Vidrio base** y **borde de vidrio**: el cuerpo translúcido y el filo de toda superficie de vidrio.

### Named Rules
**The Un Neón por Pieza Rule.** Cada carcasa y cada grupo de habilidades recibe exactamente un neón a través de su variable local (`--c` en carcasas, `--t` en grupos); todo su borde, halo, barra, LED, fecha y gancho se derivan de él con `color-mix`. Nunca se mezclan dos neones dentro de una misma pieza.

**The Cian Es Acción Rule.** El cian es el color de los botones sólidos, del foco y de los iconos de contacto. Los otros neones identifican piezas, no acciones.

**The Neón Es Luz Rule.** El neón aparece como borde, halo, barra, punto o texto corto; las superficies llevan como máximo un 20% de neón mezclado sobre vidrio oscuro.

## Typography

**Display Font:** Unbounded (con system-ui, sans-serif), variable 200–900, autoalojada.
**Body Font:** Onest (con system-ui, sans-serif), variable 100–900, autoalojada.

**Character:** Unbounded aporta el volumen ancho y técnico del neofuturismo en titulares cortos y pesados; Onest es una grotesca limpia y legible que deja leer los logros sin ruido.

### Hierarchy
- **Display** (800, clamp(2.9rem, 7vw, 6rem), 0.92, -0.04em): solo el nombre en la portada. El cierre «Hablemos» usa la misma voz (800, clamp(3rem, 9vw, 6rem), 0.95).
- **Headline** (800, clamp(2rem, 4.6vw, 3.6rem), 1, -0.04em): títulos de sección.
- **Title** (750, clamp(1.4rem, 2.4vw, 1.9rem), -0.03em): títulos de lámina y de carcasa (la carcasa destacada sube a clamp(1.9rem, 3.2vw, 2.75rem)). Los hitos y referencias usan un título menor en 700 (1.1–1.35rem, -0.02em).
- **Lead** (Onest 400, clamp(1.2rem, 1.8vw, 1.5rem), 1.45, máx. 34ch): la tesis de la portada.
- **Body** (Onest 400, 1.0625rem, 1.6): lectura; los logros de la trayectoria se limitan a 70ch.
- **Label** (Unbounded 600, 0.75–0.85rem, cifras tabulares): fechas de carcasa, fechas de hito y porcentajes de nivel.

### Named Rules
**The Titular Blanco Rule.** Todo titular en Unbounded es blanco puro, con tracking negativo y `text-wrap: balance`; el texto en Onest nunca es blanco puro, sino niebla o bruma.

**The Cifras Tabulares Rule.** Toda fecha, contador y porcentaje usa cifras tabulares (`font-variant-numeric: tabular-nums`).

## Layout

Contenedor centrado de ancho máximo 1240px con margen lateral fluido. Las secciones se separan por un espacio vertical fluido grande (72–136px). La portada es una rejilla de dos columnas (1.05fr / 0.95fr) con el texto a la izquierda y la carcasa destacada a la derecha, con alto mínimo de min(100svh − 96px, 860px).

La vitrina de proyectos es una rejilla de doce columnas asimétrica: la primera carcasa ocupa 7 columnas, la segunda 5 columnas a lo alto de dos filas con un solapamiento de −64px y centrada verticalmente, la tercera 6 columnas debajo. La lectura larga (experiencia, educación) vive en una lámina de vidrio a todo el ancho; idiomas y referencias forman una dupla 0.8fr / 1.2fr.

Puntos de quiebre observados: a 1080px desaparecen los enlaces de la barra; a 900px la portada, la vitrina, la dupla y los hitos pasan a una columna y el solapamiento se anula; a 480px los botones de acción ocupan el ancho completo y la fila de componente se compacta. La versión impresa elimina fondo, barra, acciones y decoración, y deja bordes grises de 1px sobre blanco.

## Elevation & Depth

Sistema híbrido: el vidrio flota por una sombra larga y oscura, se separa del fondo por desenfoque y se define por un brillo interior especular arriba. Las carcasas suman un halo interior de su propio neón y, al pasar el cursor, un resplandor exterior del mismo neón. No hay sombras de color fuera de la pieza que las emite ni sombras duras desplazadas.

### Shadow Vocabulary
- **Brillo especular** (`inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(255,255,255,0.04)`): filo de luz en toda superficie de vidrio.
- **Sombra flotante** (`0 30px 60px -24px rgba(0,0,0,0.75), 0 10px 24px -12px rgba(0,0,0,0.6)`): elevación de cápsula, láminas y carcasas.
- **Halo interior del neón** (`inset 0 0 40px -18px` del neón al 55%): la luz atrapada dentro de una carcasa.
- **Resplandor del neón** (`0 0 40px -12px` del neón al 55%): solo en hover o foco interno de una carcasa; las teclas usan `0 0 22px -6px`.
- **Placa hundida** (`inset 0 2px 12px rgba(0,0,0,0.45)`): la placa del stack, hundida dentro de la carcasa.

### Named Rules
**The Vidrio Flota Rule.** Toda superficie de vidrio combina las tres capas: desenfoque, brillo especular y sombra flotante. Un vidrio sin una de ellas se ve como un panel plano.

**The Halo Responde Rule.** El resplandor exterior de neón aparece como respuesta al puntero o al foco, nunca en reposo.

## Shapes

Formas redondeadas y blandas, como piezas moldeadas: pastilla completa (999px) para botones, cápsula de navegación, teclas, fechas y chips; 32px para carcasas, 28px para láminas, 20px para la placa interna y 10px para filas de componente y el anillo de foco. Los bordes son de 1px, translúcidos o mezclados con el neón propio. Las láminas llevan un borde iluminado desde arriba hecho con máscara (blanco al 42% que se desvanece hacia abajo). Los iconos son trazos dibujados a mano de 1.75px con puntas redondas en una caja de 24. El circuito del fondo usa pistas ortogonales con codos a 45 grados.

## Components

### Buttons
Firmes y luminosos, con un pequeño salto físico.
- **Shape:** pastilla completa (999px), alto mínimo 52px, icono a 10px del texto.
- **Primary (Contactar):** degradado vertical de cian claro a cian, texto noche en 650, brillo interior blanco y sombra cian difusa debajo.
- **Glass (Descargar CV, WhatsApp):** vidrio translúcido con borde blanco al 24% y texto niebla; en hover el borde pasa a cian con un anillo cian de 3px al 14%.
- **Hover / Active:** sube 2px en hover y baja 1px al presionar, con la curva de salida (0.4s). El sólido intensifica su sombra cian.
- **Small:** variante de 44px en la cápsula de navegación.

### Chips (teclas)
- **Style:** pastilla de vidrio oscuro tintada al 12–4% por el neón del grupo, borde del neón al 32%, sombra corta oscura.
- **State:** al pasar el cursor se inclina hacia el puntero, sube 4px, crece al 105%, el borde toma el neón completo y aparece una luz local bajo el cursor más un resplandor del neón.
- **Desplegable (AWS, Linux):** tecla en Unbounded 700 blanca con contador tabular y chevrón; al abrirse, la fila se tiñe al 7%, el chevrón gira 180 grados y las piezas internas (hundidas, más pequeñas) entran escalonadas desde la izquierda cada 45ms.
- **Idiomas:** pastillas fijas en ácido, borde al 40% y fondo al 8%.

### Cards / Containers
- **Carcasa (proyecto):** radio 32px, vidrio base con degradado del neón propio (20% → 6% → 10%), borde del neón al 40%, reflejo especular arriba a la izquierda, halo interior y sombra flotante. Al pasar el cursor se inclina hasta 5 grados hacia el puntero, sube 6px, el borde pasa al 75%, una luz de 380px sigue al cursor y aparece el resplandor exterior. Cabecera con título blanco y fecha en pastilla del neón; gancho en el neón; logros con LEDs del neón; enlace a GitHub en el neón con flecha.
- **Lámina (lectura):** radio 28px, vidrio con reflejo superior y borde iluminado desde arriba; relleno fluido 24–52px. Sin tinte de neón.

### Navigation
Cápsula de vidrio fija a 16px del borde superior, con la marca en Unbounded 700, enlaces en bruma 500 que en hover se aclaran a niebla sobre un fondo cian al 10%, y el botón Contactar pequeño a la derecha. Por debajo de 1080px quedan solo la marca y Contactar.

### Placa de componentes (firma)
La placa del stack dentro de cada carcasa: fondo negro al 32% con una retícula fina del neón (líneas cada 16px y 32px), hundida. Cada tecnología es una fila de cuatro partes: chip SVG con patas, barra de nivel de 8px con relleno degradado del neón y halo, línea guía punteada terminada en un punto de neón, y nombre con porcentaje en Unbounded tabular. El nivel de cada barra se lee de `nivelTecnologia` en `src/data/cv.ts` (valores fijados por el usuario); los estilos nunca inventan niveles. Al entrar en pantalla las barras se cargan desde el 12% escalonadas 90ms por fila y los chips se encienden escalonados 140ms; en hover la guía fluye, el chip brilla y el nombre se desplaza 4px.

### Fondo de circuito (firma)
Capa fija detrás de todo: degradado noche → abismo con un horizonte índigo abajo, tres luces de neón de 70vmax que derivan (38s, 46s, 52s, alternadas) y un SVG de ocho pistas de circuito en trazo azul pálido al 9% por las que viaja un pulso cian de 6 unidades cada 22s, desfasado 2.7s por pista. Con `prefers-reduced-motion` el fondo queda quieto y sin pulsos.

## Do's and Don'ts

### Do:
- **Do** tintar cada carcasa o grupo con un solo neón a través de `--c` o `--t` y derivar todo con `color-mix`.
- **Do** construir el vidrio con desenfoque `blur(22px) saturate(1.6)`, brillo especular y sombra flotante juntos.
- **Do** reservar el cian sólido para la acción principal (Contactar) y el foco visible (contorno cian de 2px a 3px).
- **Do** usar la curva de salida `cubic-bezier(0.16, 1, 0.3, 1)` para toda transición de estado, y ciclos de 22–52s solo para el movimiento ambiental del fondo.
- **Do** envolver toda animación en `prefers-reduced-motion: no-preference` y dejar cada pieza en su estado final sin JavaScript y al imprimir.
- **Do** leer los niveles de las barras de `nivelTecnologia`; si una tecnología no tiene valor, la barra queda en 0.

### Don't:
- **Don't** usar fondos claros ni tarjetas blancas: el sistema vive sobre noche y vidrio oscuro.
- **Don't** pintar superficies grandes con neón plano ni usar neón chillón de cartel; el neón es borde, halo, barra o punto.
- **Don't** mezclar dos neones dentro de una misma carcasa o grupo.
- **Don't** usar blanco puro para texto de lectura; el blanco es solo de los titulares en Unbounded.
- **Don't** mostrar el resplandor exterior de neón en reposo; es respuesta al puntero o al foco.
- **Don't** agregar foto de perfil.
