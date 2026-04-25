// Datos estáticos del evento

export type Track = "Todas" | "IA" | "Linux / Sysadmin" | "Lenguajes" | "Comunidad" | "Workshops";

export interface Talk {
  id: string;
  time: string;
  title: string;
  speaker: string;
  role: string;
  duration: string;
  track: Track;
  tags: string[];
  abstract: string;
  prerequisites: string;
  level: "Intro" | "Intermedio" | "Avanzado";
  room: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  org: string;
  bio: string;
  talkId: string;
  github?: string;
  linkedin?: string;
}

export const EVENT_DATE = new Date("2026-04-25T09:00:00-03:00");
export const EVENT_END = new Date("2026-04-25T18:00:00-03:00");

export const talks: Talk[] = [
  {
    id: "apertura",
    time: "09:30",
    title: "Apertura · ¿Qué es el Software Libre?",
    speaker: "Organización FLISoL UNViMe",
    role: "Organizadores",
    duration: "30 min",
    track: "Comunidad",
    tags: ["#bienvenida"],
    abstract:
      "Bienvenida al festival, historia del Software Libre y por qué importa en LATAM. Presentación de la jornada y espíritu comunitario.",
    prerequisites: "Ninguno",
    level: "Intro",
    room: "Aula Magna",
  },
  {
    id: "ia-agentica",
    time: "10:30",
    title: "IA agéntica para todos — Open Code",
    speaker: "Francisco Rodriguez",
    role: "Senior Full Stack",
    duration: "45 min",
    track: "IA",
    tags: ["#ia", "#opensource", "#LATAM"],
    abstract:
      "Un recorrido práctico por herramientas de IA agéntica de código abierto. Cómo construir agentes que resuelvan tareas reales sin depender de APIs cerradas. Casos de uso en automatización de workflows y desarrollo asistido.",
    prerequisites: "Conocimientos básicos de Python o JavaScript",
    level: "Intermedio",
    room: "Aula Magna",
  },
  {
    id: "linux-cero",
    time: "11:30",
    title: "Linux desde cero: instalá tu primer distro",
    speaker: "María Sosa",
    role: "SysAdmin · UNViMe",
    duration: "60 min",
    track: "Workshops",
    tags: ["#linux", "#taller"],
    abstract:
      "Taller práctico de instalación de Linux. Particionado, elección de escritorio y primeros pasos en la terminal. Traé tu notebook.",
    prerequisites: "Notebook con 20 GB libres",
    level: "Intro",
    room: "Laboratorio 3",
  },
  {
    id: "python-automation",
    time: "13:30",
    title: "Python para automatizar lo aburrido",
    speaker: "Diego Pereyra",
    role: "Backend · Python Argentina",
    duration: "45 min",
    track: "Lenguajes",
    tags: ["#python", "#automation"],
    abstract:
      "Scripts que te salvan horas: automatización de archivos, scraping ético, procesamiento de datos y notificaciones. Todo con la biblioteca estándar.",
    prerequisites: "Python 3.10+ instalado",
    level: "Intro",
    room: "Aula Magna",
  },
  {
    id: "docker-rapido",
    time: "14:30",
    title: "Docker en 30 minutos (sí, en serio)",
    speaker: "Lucía Fernández",
    role: "DevOps · CNCF Argentina",
    duration: "30 min",
    track: "Linux / Sysadmin",
    tags: ["#docker", "#devops"],
    abstract:
      "De cero a contenedor en 30 minutos. Dockerfile, imágenes, volúmenes y docker-compose para tu primer stack local.",
    prerequisites: "Docker Desktop instalado",
    level: "Intro",
    room: "Aula Magna",
  },
  {
    id: "rust-hype",
    time: "15:30",
    title: "Rust: por qué todos hablan de eso",
    speaker: "Tomás Núñez",
    role: "Systems Engineer · Rust LATAM",
    duration: "45 min",
    track: "Lenguajes",
    tags: ["#rust", "#systems"],
    abstract:
      "Ownership, borrowing y zero-cost abstractions sin miedo. Comparativa con C y Python. Cuándo elegir Rust para tu próximo proyecto.",
    prerequisites: "Ninguno",
    level: "Intermedio",
    room: "Aula Magna",
  },
  {
    id: "primer-pr",
    time: "16:30",
    title: "Tu primer pull request: contribuir a OSS",
    speaker: "Ana Romero",
    role: "OSS Maintainer · Mozilla Reps",
    duration: "60 min",
    track: "Comunidad",
    tags: ["#community", "#oss"],
    abstract:
      "Cómo encontrar proyectos amigables para principiantes, leer una base de código ajena, escribir un PR de calidad y interactuar con maintainers.",
    prerequisites: "Cuenta de GitHub",
    level: "Intro",
    room: "Laboratorio 3",
  },
  {
    id: "ciberseguridad",
    time: "10:30",
    title: "Ciberseguridad con herramientas libres",
    speaker: "Julián Castro",
    role: "Security Analyst",
    duration: "45 min",
    track: "Linux / Sysadmin",
    tags: ["#security", "#linux"],
    abstract:
      "Hardening básico de sistemas Linux, análisis de tráfico con Wireshark y escaneo de vulnerabilidades con herramientas open source.",
    prerequisites: "Linux básico",
    level: "Intermedio",
    room: "Laboratorio 2",
  },
  {
    id: "mujeres-tech",
    time: "14:30",
    title: "Mujeres en tecnología: rompiendo barreras",
    speaker: "Carla Mendoza",
    role: "Community Lead · Women Who Code",
    duration: "45 min",
    track: "Comunidad",
    tags: ["#diversity", "#community"],
    abstract:
      "Experiencias, recursos y comunidades para mujeres y disidencias en tecnología. Cómo crear espacios más inclusivos en el software libre.",
    prerequisites: "Ninguno",
    level: "Intro",
    room: "Laboratorio 2",
  },
  {
    id: "install-party",
    time: "11:00",
    title: "Install Party",
    speaker: "Equipo FLISoL",
    role: "Voluntarios",
    duration: "Todo el día",
    track: "Workshops",
    tags: ["#linux", "#install"],
    abstract:
      "Traé tu notebook y te ayudamos a instalar Linux. Disponemos de USBs con Ubuntu, Mint, Fedora y Arch. Backups recomendados.",
    prerequisites: "Notebook + backup de datos",
    level: "Intro",
    room: "Patio Central",
  },
  {
    id: "cierre",
    time: "17:30",
    title: "Cierre y sorteos",
    speaker: "Organización FLISoL UNViMe",
    role: "Organizadores",
    duration: "30 min",
    track: "Comunidad",
    tags: ["#cierre"],
    abstract: "Cierre de la jornada, agradecimientos, sorteos de libros y merchandising de nuestros sponsors.",
    prerequisites: "Ninguno",
    level: "Intro",
    room: "Aula Magna",
  },
];

export const speakers: Speaker[] = [
  {
    id: "francisco-rodriguez",
    name: "Francisco Rodriguez",
    role: "Senior Full Stack",
    org: "Open Code",
    bio: "Senior Full Stack Developer con pasión por el código abierto. Ex-Globant y ex-MercadoLibre. Mentor en Coderhouse y Fundación Formar. Creador de comunidades técnicas en LATAM.",
    talkId: "ia-agentica",
    github: "#",
    linkedin: "#",
  },
  {
    id: "maria-sosa",
    name: "María Sosa",
    role: "SysAdmin",
    org: "UNViMe",
    bio: "Administradora de sistemas con 8 años de experiencia en infraestructura Linux. Docente universitaria y activista del software libre en San Luis.",
    talkId: "linux-cero",
    github: "#",
    linkedin: "#",
  },
  {
    id: "diego-pereyra",
    name: "Diego Pereyra",
    role: "Backend Developer",
    org: "Python Argentina",
    bio: "Desarrollador backend especializado en Python y automatización. Miembro activo de Python Argentina y organizador de PyCones.",
    talkId: "python-automation",
    github: "#",
    linkedin: "#",
  },
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "DevOps Engineer",
    org: "CNCF Argentina",
    bio: "Ingeniera DevOps enfocada en contenedores, Kubernetes y pipelines CI/CD. Promotora de la nube nativa y las prácticas de infraestructura como código.",
    talkId: "docker-rapido",
    github: "#",
    linkedin: "#",
  },
  {
    id: "tomas-nunez",
    name: "Tomás Núñez",
    role: "Systems Engineer",
    org: "Rust LATAM",
    bio: "Ingeniero de sistemas y entusiasta de Rust. Co-organizador de Rust LATAM. Trabaja en sistemas de baja latencia y herramientas de desarrollo.",
    talkId: "rust-hype",
    github: "#",
    linkedin: "#",
  },
  {
    id: "ana-romero",
    name: "Ana Romero",
    role: "Open Source Maintainer",
    org: "Mozilla Reps",
    bio: "Maintainer de proyectos open source y representante de Mozilla. Apasionada por onboarding de nuevos contribuidores y la salud de comunidades técnicas.",
    talkId: "primer-pr",
    github: "#",
    linkedin: "#",
  },
  {
    id: "julian-castro",
    name: "Julián Castro",
    role: "Security Analyst",
    org: "Independent",
    bio: "Analista de ciberseguridad con enfoque en herramientas libres. Instructor de CTFs y defensor del conocimiento de seguridad accesible.",
    talkId: "ciberseguridad",
    github: "#",
    linkedin: "#",
  },
  {
    id: "carla-mendoza",
    name: "Carla Mendoza",
    role: "Community Lead",
    org: "Women Who Code",
    bio: "Líder de comunidad y defensora de la diversidad en tecnología. Organizadora de eventos inclusivos y mentora de desarrolladoras en crecimiento.",
    talkId: "mujeres-tech",
    github: "#",
    linkedin: "#",
  },
];

export const sponsorTiers = [
  {
    name: "Diamond",
    sponsors: ["GNU", "Linux Foundation"],
  },
  {
    name: "Gold",
    sponsors: ["Mozilla", "GitLab", "EFF"],
  },
  {
    name: "Community",
    sponsors: ["Wikimedia", "Python AR", "UNViMe", "Coderhouse", "Fundación Formar"],
  },
];

export const sponsorColors: Record<string, string> = {
  GNU: "#A42E2B",
  Mozilla: "#FF7139",
  "Linux Foundation": "#003366",
  "Python AR": "#3776AB",
  GitLab: "#FC6D26",
  EFF: "#EC1E1E",
  Wikimedia: "#006699",
  UNViMe: "#1E3A5F",
  Coderhouse: "#3A3A3A",
  "Fundación Formar": "#2E7D32",
};

export const distros = [
  {
    name: "Ubuntu",
    description: "La distro más popular del mundo. Perfecta para empezar: interfaz amigable, comunidad enorme y documentación en español.",
    level: "Principiante",
    color: "#E95420",
  },
  {
    name: "Linux Mint",
    description: "Basada en Ubuntu pero con un escritorio más tradicional. Ideal si venís de Windows y querés algo familiar.",
    level: "Principiante",
    color: "#87CF3E",
  },
  {
    name: "Fedora",
    description: "Innovación y software actualizado. Excelente para desarrolladores que quieren estar a la vanguardia sin sacrificar estabilidad.",
    level: "Intermedio",
    color: "#294172",
  },
  {
    name: "Arch Linux",
    description: "Para quienes quieren aprender Linux desde adentro. Instalación manual, control total, documentación excepcional.",
    level: "Avanzado",
    color: "#1793D1",
  },
];

export const faq = [
  {
    question: "¿Pierdo mis datos al instalar Linux?",
    answer:
      "No necesariamente. Podemos instalar Linux junto a Windows (dual boot) o en un disco externo. De todos modos, siempre recomendamos hacer backup de tus archivos importantes antes de cualquier instalación.",
  },
  {
    question: "¿Puedo tener Windows y Linux al mismo tiempo?",
    answer:
      "Sí, es lo más común. Configuramos un 'dual boot' para que al encender tu PC elijas qué sistema usar. Ambos conviven sin problemas en el mismo disco.",
  },
  {
    question: "¿Cuánto tarda la instalación?",
    answer:
      "Entre 20 y 40 minutos dependiendo de tu hardware y la distro elegida. Ubuntu y Mint suelen ser más rápidas. Arch requiere más tiempo por ser manual.",
  },
  {
    question: "¿Necesito traer algo?",
    answer:
      "Solo tu notebook y el cargador. Nosotros proveemos los USBs booteables con las distros. Si tenés un disco externo para backup, mejor.",
  },
  {
    question: "¿Y si mi notebook es muy vieja?",
    answer:
      "Linux funciona excelente en hardware antiguo. Tenemos versiones 'ligera' como Xubuntu o Lubuntu diseñadas específicamente para equipos con pocos recursos.",
  },
];

export const locationInfo = {
  address: "Av. 25 de Mayo 384, Villa Mercedes, San Luis, Argentina",
  room: "Aula Magna · Edificio Central",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+25+de+Mayo+384%2C+Villa+Mercedes%2C+San+Luis%2C+Argentina",
};

export const travelOptions = [
  {
    mode: "Auto",
    description: "Estacionamiento gratuito sobre calle Bolívar, a 50 m del campus.",
    time: "Inmediato",
  },
  {
    mode: "Colectivo",
    description: "Líneas 1, 3 y 5 paran a media cuadra del campus universitario.",
    time: "5-15 min",
  },
  {
    mode: "A pie",
    description: "Desde la terminal de ómnibus, 12 minutos caminando por Av. Mitre.",
    time: "12 min",
  },
];
