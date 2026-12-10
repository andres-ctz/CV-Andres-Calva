// Contenido del CV. Para actualizarlo, edita solo este archivo.

export type ColorCarcasa = 'cian' | 'magenta' | 'acido' | 'violeta'

export interface Entrada {
  titulo: string
  /** Una línea con las cifras clave del proyecto (todas tomadas del PDF). */
  gancho?: string
  color?: ColorCarcasa
  enlace?: string
  lugar?: string
  subtitulo?: string
  fecha: string
  tecnologias?: string[]
  logros?: string[]
}

export interface Chip {
  nombre: string
  /** Si existe, el chip es un botón desplegable que muestra estas piezas. */
  detalle?: string[]
}

export interface GrupoHabilidades {
  titulo: string
  items: Chip[]
}

export interface Referencia {
  nombre: string
  cargo: string
  institucion: string
  correo: string
  telefono: string
}

const chips = (...nombres: string[]): Chip[] => nombres.map((nombre) => ({ nombre }))

export const cv = {
  nombre: 'Andrés Calva',
  titular: 'Estudiante de Ingeniería en Sistemas de Información · Desarrollador Full Stack',
  pdf: '/CV_Andres_Calva.pdf',
  contacto: {
    correo: 'andrescalva108@gmail.com',
    telefono: '+593 96 961 1652',
    whatsapp: 'https://wa.me/593969611652',
    github: 'https://github.com/andres-ctz',
    ubicacion: 'Pomasqui, Quito, Ecuador',
    extra: 'Licencia de conducir tipo B',
  },
  perfil:
    'Estudiante de Ingeniería en Sistemas de Información con experiencia como desarrollador full stack freelance en React, Node.js, PostgreSQL y AWS. Comprometido, responsable y orientado a resultados, con trabajo en equipo y comunicación asertiva desarrollados en entornos de atención al cliente.',

  educacion: [
    {
      titulo: 'Universidad Internacional del Ecuador (UIDE)',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Ingeniería en Sistemas de Información',
      fecha: 'Sep. 2024 – Presente',
    },
    {
      titulo: 'Unidad Educativa “Casa de la Cultura Benjamín Carrión”',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Bachillerato Técnico en Informática',
      fecha: 'Sep. 2019 – Jun. 2024',
    },
  ] satisfies Entrada[],

  experiencia: [
    {
      titulo: 'Desarrollador Full Stack Freelance',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Independiente',
      fecha: 'Sep. 2024 – Presente',
      logros: [
        'Desarrollo interfaces en React y backends en Node.js con arquitectura de API REST.',
        'Diseño bases de datos relacionales y no relacionales (PostgreSQL, DynamoDB) para proyectos de clientes.',
        'Despliego aplicaciones con Docker, AWS y Vercel, y automatizo procesos con n8n.',
      ],
    },
    {
      titulo: 'Instituto Superior Tecnológico Edwards Deming',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Asistente Académico (contrato ocasional)',
      fecha: 'Ene. 2025 – Feb. 2025',
      logros: [
        'Desarrollé la base de datos de registro de proveedores y docentes de la institución.',
        'Gestioné facturación electrónica, carga de información en la plataforma académica y archivo digital y físico.',
      ],
    },
    {
      titulo: 'Restaurante Casa Vieja',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Mesero',
      fecha: 'Jul. 2024 – Presente',
      logros: [
        'Atiendo clientes en servicio regular y eventos sociales, coordinando con cocina para entregar órdenes correctas.',
        'Resuelvo quejas y recomiendo productos del menú, contribuyendo al aumento de ventas y fidelización.',
      ],
    },
    {
      titulo: 'Bartender Independiente',
      lugar: 'Quito, Ecuador',
      subtitulo: 'Emprendimiento propio',
      fecha: 'Jul. 2024 – Presente',
      logros: [
        'Gestiono de forma independiente la coordinación, organización y servicio de coctelería para eventos privados.',
      ],
    },
  ] satisfies Entrada[],

  proyectos: [
    {
      titulo: 'App Maestría',
      gancho: 'Sistema de gestión académica · 18 módulos · más de 1.900 pruebas',
      color: 'cian',
      fecha: '2026',
      tecnologias: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL'],
      logros: [
        'Desarrollé un sistema de 18 módulos para cursos preparatorios de maestría: admisiones, matrícula, evaluaciones en línea, calificaciones, reportes y auditoría.',
        'Construí una API REST con NestJS y Prisma y un frontend con Next.js, React y Tailwind CSS, validados con más de 1.900 pruebas automatizadas (Jest y Vitest).',
      ],
    },
    {
      titulo: 'EcoRAEE Cloud',
      gancho: 'Trazabilidad de residuos electrónicos · 8 roles · 100.000 registros',
      color: 'acido',
      fecha: '2026',
      tecnologias: ['FastAPI', 'React', 'PostgreSQL', 'AWS'],
      logros: [
        'Diseñé, como proyecto integrador de la UIDE, una plataforma de economía circular con 8 roles de usuario, desplegada en AWS EC2 con IAM, S3 cifrado y CloudFormation.',
        'Modelé PostgreSQL con triggers, vistas e índices evaluados sobre 100.000 registros, y optimicé rutas entre centros con un algoritmo de flujo máximo.',
      ],
    },
    {
      titulo: 'Microservicios multilenguaje',
      gancho: '4 APIs en 4 lenguajes, migradas a ECS Fargate',
      color: 'magenta',
      enlace: 'https://github.com/andres-ctz/actividad-cloud-microservicios',
      fecha: '2026',
      tecnologias: ['Python', 'Java', 'Go', 'Node.js', 'Docker', 'AWS ECS'],
      logros: [
        'Implementé 4 APIs (Flask, Java, Go y Node.js) y automaticé su migración de Docker Compose y SQLite a ECS Fargate y DynamoDB, con IAM de mínimo privilegio y logs en CloudWatch.',
      ],
    },
    {
      titulo: 'Acortador de URLs',
      gancho: 'Servicio de enlaces cortos desplegado en AWS EC2',
      color: 'violeta',
      enlace: 'https://github.com/andres-ctz/aws-url-shortener',
      fecha: '2026',
      tecnologias: ['Python', 'FastAPI', 'Amazon S3', 'DynamoDB', 'EC2'],
      logros: [
        'Desarrollé un servicio de acortamiento de enlaces con FastAPI, DynamoDB y Amazon S3 (boto3), desplegado en EC2.',
      ],
    },
  ] satisfies Entrada[],

  habilidades: [
    {
      titulo: 'Técnicas',
      items: [
        {
          nombre: 'Linux',
          detalle: ['Kali Linux', 'Fedora', 'Linux Mint', 'Ubuntu', 'Pop!_OS', 'Bazzite', 'Servidores'],
        },
        ...chips(
        'Python', 'JavaScript', 'Java', 'Go', 'Node.js', 'React', 'HTML', 'CSS',
        'Desarrollo Full Stack', 'n8n', 'Automatizaciones', 'Arquitectura de Hardware',
        'Windows', 'VMware', 'Hyper-V', 'Cisco Packet Tracer',
        'Visual Studio Code', 'IntelliJ IDEA', 'Microsoft Office', 'Canva',
        ),
      ],
    },
    {
      titulo: 'Otras tecnologías',
      items: [
        ...chips('TypeScript', 'SQL', 'PostgreSQL', 'DynamoDB', 'Docker'),
        { nombre: 'AWS', detalle: ['EC2', 'S3', 'ECS', 'IAM', 'CloudFormation'] },
        ...chips('Vercel', 'NestJS', 'Next.js', 'FastAPI', 'Git'),
      ],
    },
    {
      titulo: 'Interpersonales',
      items: chips(
        'Comunicación asertiva', 'Trabajo en equipo', 'Enfoque a resultados', 'Liderazgo',
        'Organización', 'Empatía', 'Ética orientada al servicio', 'Habilidades comerciales',
      ),
    },
    {
      titulo: 'Servicio y coctelería',
      items: chips(
        'Coctelería clásica', 'Coctelería moderna', 'Coctelería de autor',
        'Coctelería evolutiva', 'Vinos', 'Servicio de mesa',
      ),
    },
  ] satisfies GrupoHabilidades[],

  idiomas: ['Español – Nativo', 'Inglés – B2'],
  intereses: 'Investigación tecnológica, música, deportes, videojuegos y cine.',

  referencias: [
    {
      nombre: 'Cristian Rolando Negrete',
      cargo: 'Administrador',
      institucion: 'Restaurante Casa Vieja',
      correo: 'cristian.negrete1713@hotmail.com',
      telefono: '0995351664',
    },
    {
      nombre: 'Lic. Lizeth Estupiñán',
      cargo: 'Coordinadora de Talento Humano',
      institucion: 'Instituto Superior Tecnológico Edwards Deming',
      correo: 'd.estupinan@deming.edu.ec',
      telefono: '0992559246',
    },
  ] satisfies Referencia[],

  autor: { alias: 'Akemi_hidaeki', enlace: 'https://github.com/andres-ctz' },
}

/**
 * Nivel de dominio (0–100) de cada tecnología, mostrado como barra en las carcasas.
 * VALORES PROVISIONALES: ajústalos a tu criterio antes de publicar.
 */
export const nivelTecnologia: Record<string, number> = {
  TypeScript: 80,
  NestJS: 75,
  'Next.js': 80,
  PostgreSQL: 80,
  FastAPI: 75,
  React: 85,
  AWS: 70,
  Python: 85,
  Java: 65,
  Go: 60,
  'Node.js': 80,
  Docker: 75,
  'AWS ECS': 65,
  'Amazon S3': 75,
  DynamoDB: 70,
  EC2: 75,
}

export const navegacion = [
  { id: 'proyectos', etiqueta: 'Proyectos' },
  { id: 'experiencia', etiqueta: 'Experiencia' },
  { id: 'educacion', etiqueta: 'Educación' },
  { id: 'habilidades', etiqueta: 'Habilidades' },
  { id: 'referencias', etiqueta: 'Referencias' },
] as const
