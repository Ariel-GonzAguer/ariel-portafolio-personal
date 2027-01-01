export interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  enlace: string;
  repositorio?: string;
  rol: string;
  impacto: string;
  enfoque: string[];
  img: string;
  lang: 'es' | 'en';
}

/**
 * Proyectos destacados del portafolio personal.
 * El campo `repositorio` se completa solo cuando el código es público.
 */
export const proyectos: Proyecto[] = [
  {
    id: 'superkeg',
    nombre: 'SUPER KEG',
    descripcion:
      'Aplicación web para gestión inteligente de barriles, inventario y operación diaria de cervecerías artesanales.',
    tecnologias: ['React', 'Zustand', 'Waku', 'Firebase'],
    enlace: 'https://superkeg.beer',
    rol: 'Product Engineer',
    impacto:
      'Producto SaaS real en uso diario: dominio operativo complejo, inventario en tiempo real y flujos de estado avanzados.',
    enfoque: ['SaaS', 'Estado global', 'UX operativa'],
    img: '/imagenes/proyectos/sk-laptop.webp',
    lang: 'en',
  },
  {
    id: 'gluten-corp',
    nombre: 'Gluten Corp',
    descripcion:
      'Ecommerce con tienda, carrito y flujo de tickets para validar una experiencia de compra de punta a punta.',
    tecnologias: ['React', 'Zustand', 'Sonner', 'Pocketbase'],
    enlace: 'https://glutencorp.gatorojolab.com/',
    rol: 'Frontend/Product Engineer',
    impacto:
      'Arquitectura de estado compleja con flujo de compra completo e integración bidireccional con panel administrativo propio.',
    enfoque: ['Flujo de compra', 'Estado global'],
    img: '/imagenes/proyectos/gluten-corp.webp',
    lang: 'es',
  },
  {
    id: 'shuttle506',
    nombre: 'Shuttle 506',
    descripcion:
      'Sitio web para un negocio de transporte turístico privado en Costa Rica, con SEO local e internacional.',
    tecnologias: ['Astro', 'React', 'EmailJS'],
    enlace: 'https://shuttle506.com/',
    rol: 'Frontend/Product Engineer',
    impacto:
      'Alta performance y flujo de conversión directo que genera contactos reales para el negocio.',
    enfoque: ['SEO', 'Conversión', 'Performance'],
    img: '/imagenes/proyectos/shuttle.webp',
    lang: 'en',
  },
  {
    id: 'pasaporte-cervecero-cr',
    nombre: 'Pasaporte Cervecero CR',
    descripcion:
      'Aplicación web para registrar visitas a cervecerías artesanales, eventos y festivales. Mobile-first, para cientos de asistentes por evento.',
    tecnologias: ['Waku', 'TailwindCSS', 'QRCode', 'Motion'],
    enlace: 'https://birra.pasaporte.app/',
    rol: 'Product Engineer',
    impacto:
      'Producto físico-digital: integración QR y UX mobile-first pensada para miles de asistentes por evento.',
    enfoque: ['QR', 'Mobile-first', 'Eventos'],
    img: '/imagenes/proyectos/pasaporteapp.webp',
    lang: 'es',
  },
  {
    id: 'estado-de-la-birra',
    nombre: 'Estado de la Birra',
    descripcion:
      'Encuesta anual de ACEF para 2026: cuestionario de 39 preguntas con cuentas verificadas, gate 18+ y anonimato.',
    tecnologias: ['Waku', 'React', 'Pocketbase', 'Tailwind'],
    enlace: 'https://estadodelabirra.com/',
    rol: 'Product Engineer',
    impacto:
      'Producto para un gremio real: backend Pocketbase en VPS propia con hooks de validación, consentimientos y control antiabuso.',
    enfoque: ['Encuesta', 'Pocketbase', 'Seguridad'],
    img: '/imagenes/proyectos/estado-de-la-birra.png',
    lang: 'es',
  },
  {
    id: 'boucardi',
    nombre: 'Boucardi',
    descripcion:
      'SaaS multi-tenant para gestionar alquileres con QR: equipos, entregas, devoluciones y clientes por empresa.',
    tecnologias: ['Waku', 'React', 'Firebase', 'Zustand'],
    enlace: 'https://boucardi.gatorojolab.com/',
    rol: 'Product Engineer',
    impacto:
      'Producto SaaS en producción: datos en tiempo real con Firestore, roles por equipo, CLI de administración y backups automáticos.',
    enfoque: ['SaaS', 'Multi-tenant', 'Realtime'],
    img: '/imagenes/proyectos/boucardi.png',
    lang: 'es',
  },
];

export interface ProyectoIA {
  id: string;
  nombre: string;
  tipo: 'Producto con IA' | 'Chatbot LLM' | 'Workflow de agentes';
  descripcion: string;
  tecnologias: string[];
  enlace?: string;
} /**
 * Experiencia con IA/LLMs para la sección dedicada.
 * Incluye productos privados: solo se enlaza lo que es público.
 */
export const proyectosIA: ProyectoIA[] = [
  {
    id: 'mandarino',
    nombre: 'Mandarino',
    tipo: 'Chatbot LLM',
    descripcion:
      'Asistente virtual con streaming de respuestas integrado en gatorojolab.com: responde preguntas sobre servicios y proyectos usando la API de OpenAI con historial conversacional.',
    tecnologias: ['OpenAI API', 'Netlify Functions', 'React'],
    enlace: 'https://gatorojolab.com',
  },
  {
    id: 'ai-code-reviewer',
    nombre: 'AI Code Reviewer',
    tipo: 'Producto con IA',
    descripcion:
      'Pega un unified diff y recibe review técnico estructurado con severidad, categoría y fix sugerido. Construido sobre Infron con JSON Schema estricto y streaming en vivo.',
    tecnologias: ['Infron', 'Waku', 'Netlify Functions', 'TypeScript'],
    enlace: 'https://arielgonzaguer.gatorojolab.com/review',
  },
  {
    id: 'patchwork',
    nombre: 'Patchwork - WebMCP',
    tipo: 'Producto con IA',
    descripcion:
      'Trabaja en equipo con un agente de IA para diseñar, plantar, mantener y diagnosticar problemas en un huerto urbano, usando el WebMCP.',
    tecnologias: ['WebMCP', 'OpenAI', 'Google', 'Michi-Router'],
    enlace: 'https://patchwork-webmcp-challenge.netlify.app/',
  },
  {
    id: 'crossdocq',
    nombre: 'CrossDocQ',
    tipo: 'Producto con IA',
    descripcion:
      'Auditoría de consistencia de documentos largos con LLM: detecta contradicciones, referencias cruzadas rotas y citas verificadas línea por línea.',
    tecnologias: ['SubQ Savant', 'Waku', 'Hono', 'TypeScript'],
    enlace: 'https://github.com/Ariel-GonzAguer/CrossDocQ',
  },
];

export interface ProyectoGame {
  id: string;
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  enlace?: string;
}

export const proyectosGame: ProyectoGame[] = [
  {
    id: 'michicoins',
    nombre: 'MichiCoins',
    descripcion:
      'Aplicación web donde podés adoptar gatitos cada semana. Dales de comer y juega con ellos todos los días, no los olvides ¡o se irán a una casa de cuido en Michigan!',
    tecnologias: ['Waku', 'Pocketbase', 'VPS'],
    enlace: 'https://michicoins.gatorojolab.com/',
  },
  {
    id: 'adn-roseus',
    nombre: 'ADN Roseus',
    descripcion:
      'Juego shooter en el océano que se calienta. `Algo despierta. Exterminarlo en el fondo es la única barrera.`',
    tecnologias: ['React', 'Pocketbase', 'Phaser'],
    enlace: 'https://adnroseus.gatorojolab.com/',
  },
  {
    id: 'beercarrace',
    nombre: 'Beer Car Race',
    descripcion:
      'Juego de carreras de autos, multijugador, con realtime podio mundial. ¡Si tomas, no manejes!',
    tecnologias: ['Waku', 'Pocketbase', 'Phaser'],
    enlace: 'https://beercarrace.gatorojolab.com/',
  },
];

export interface RepoOpenSource {
  id: string;
  nombre: string;
  tipo: 'Librería npm' | 'Aplicación open source' | 'Laboratorio de IA' | 'Skills y agentes';
  descripcion: string;
  tecnologias: string[];
  enlace: string;
  licencia?: string;
}

/**
 * Repositorios públicos que cualquier persona puede inspeccionar: código real verificable.
 */
export const openSource: RepoOpenSource[] = [
  {
    id: 'michi-router',
    nombre: 'michi-router',
    tipo: 'Librería npm',
    descripcion:
      'Router Client-side minimalista para React publicado en npm (@arielgonzaguer/michi-router): TypeScript first, cero dependencias de runtime, rutas dinámicas y navegación interna segura.',
    tecnologias: ['TypeScript', 'React', 'npm', 'Vitest'],
    enlace: 'https://github.com/Ariel-GonzAguer/michi-router',
    licencia: 'Ver repo',
  },
  {
    id: 'comida-emergencia',
    nombre: 'ComidaEmergencia',
    tipo: 'Aplicación open source',
    descripcion:
      'Aplicación offline para gestionar alimentos, medicamentos y recursos en emergencias. Proyecto mantenido con colaboradores, issues y pull requests abiertos.',
    tecnologias: ['React', 'Zustand', 'Firebase', 'OpenAI', 'Vitest'],
    enlace: 'https://github.com/Ariel-GonzAguer/comidaEmergencia',
    licencia: 'MIT + Commons Clause',
  },
  {
    id: 'miau-local-year',
    nombre: 'miau-local-year',
    tipo: 'Aplicación open source',
    descripcion:
      'CLI en Node y TypeScript que resume tu trabajo Git del año en un HTML autocontenido: commits, líneas, rachas y lenguajes, sin red ni dependencias de runtime.',
    tecnologias: ['TypeScript', 'Node', 'CLI', 'HTML'],
    enlace: 'https://github.com/Ariel-GonzAguer/miau-local-year',
    licencia: 'MIT',
  },
  {
    id: 'skills-and-agents',
    nombre: 'Skills & Agents',
    tipo: 'Skills y agentes',
    descripcion:
      'Colección pública de mis skills, agentes y comandos para OpenCode: evaluación multi-agente de viabilidad de productos con red team, auditorías de seguridad OWASP, deploy de Waku en Netlify y más.',
    tecnologias: ['OpenCode', 'LLMs', 'Skills', 'Agentes', 'MCP'],
    enlace: 'https://github.com/Ariel-GonzAguer/skills-and-agents',
  },
];
