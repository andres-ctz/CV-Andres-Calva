# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Reclutadores y equipos de contratación de tecnología (desarrollo full stack y cloud) que evalúan a Andrés Calva como candidato. Llegan desde un enlace (postulación, GitHub, LinkedIn o mensaje), escanean en pocos segundos y, si les interesa, descargan el PDF o lo contactan.

## Product Purpose
CV web personal de Andrés Calva, estudiante de Ingeniería en Sistemas de Información (UIDE) y desarrollador full stack freelance. Tiene éxito cuando un reclutador entiende en el primer vistazo qué construye Andrés, ve proyectos reales y llega al contacto o al PDF sin fricción.

## Positioning
Estudiante que ya entrega sistemas completos y desplegados: un sistema académico de 18 módulos con más de 1.900 pruebas, una plataforma en AWS con CloudFormation y microservicios migrados a ECS Fargate. La experiencia en atención al cliente (mesero, bartender) respalda comunicación y trabajo en equipo.

## Operating Context
Se abre en escritorio y en móvil, a menudo junto a otras postulaciones. El PDF descargable (`public/CV_Andres_Calva.pdf`) es el documento formal que se adjunta y se imprime.

## Capabilities and Constraints
- React + TypeScript + Vite, desplegado como sitio estático en Vercel (`vercel.json`).
- Todo el contenido vive en `src/data/cv.ts`; los componentes solo lo presentan.
- Idioma: español.
- Orden confirmado: los proyectos van justo después del perfil; luego experiencia, educación, habilidades, idiomas e intereses y referencias.
- Las referencias se muestran completas (nombre, cargo, institución, correo y teléfono), por decisión del usuario.

## Brand Commitments
- Nombre: Andrés Calva. Alias de autor en el pie de página: Akemi_hidaeki.
- Sin foto de perfil: el usuario pidió quitarla (10/12/2026).
- Dirección visual pedida por el usuario: neofuturismo y liquid glass. Desde el 10/12/2026, paleta oscura tipo cyberpunk (noche con neón) y fondo serio, animado y profesional; el vidrio líquido se mantiene.

## Evidence on Hand
- Contenido del CV en `src/data/cv.ts`, tomado de `CV_Andres_Calva.pdf`.
- Repos públicos: github.com/andres-ctz/actividad-cloud-microservicios y github.com/andres-ctz/aws-url-shortener.
- No hay testimonios, logos de clientes ni métricas aparte de las del PDF: no se inventan.

## Product Principles
1. Escaneable en segundos: lo que hace y lo que ha construido, antes que todo lo demás.
2. Los proyectos son la prueba; el estilo los realza, no compite con ellos.
3. Contacto y PDF siempre a un clic.
4. Fiel al PDF: no se agregan logros ni cifras que no estén ahí.

## Accessibility & Inclusion
Contraste WCAG AA en todo el texto, navegación por teclado con foco visible, respeto de `prefers-reduced-motion` y una versión impresa legible.
