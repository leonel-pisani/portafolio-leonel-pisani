export type Link = { label: string; url: string }
export type Project = { title: string; summary: string; role?: string; stack: string[]; links: Link[] }

export const contact = {
  email: 'leonel49pisani@gmail.com',
  github: 'https://github.com/leonel-pisani',
  linkedin: 'https://www.linkedin.com/in/leonel-pisani-316a8136b/',
}

export const skills: { title: string; items: string[] }[] = [
  { title: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL', 'HTML5', 'CSS3'] },
  { title: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Axios'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'Spring Boot', 'APIs REST', 'JWT'] },
  { title: 'Bases de datos', items: ['MongoDB', 'MySQL'] },
  { title: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Maven', 'Vitest', 'ESLint', 'Scrum'] },
  { title: 'Datos y scraping', items: ['Cheerio', 'Oxylabs', 'JSON'] },
  { title: 'IA en el desarrollo', items: ['Claude', 'Gemini'] },
]

const org = 'https://github.com/DesApp-2026c1-Grupo-2'
const me = 'https://github.com/leonel-pisani'

export const projects: Project[] = [
  {
    title: 'Sistema de Gestión de Laboratorios',
    summary: 'Proyecto Final Integrador: aplicación full stack para gestionar laboratorios universitarios (pedidos, stock, equipamiento, usuarios y calendario), con frontend y backend en repositorios separados.',
    role: 'Equipo de 5, Scrum. 70 commits propios en el frontend y 69 en el backend. Implementé la autenticación con JWT.',
    stack: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Vitest'],
    links: [
      { label: 'Frontend', url: `${org}/Frontend-del-Proyecto-Final-Integrador` },
      { label: 'Backend', url: `${org}/Backend-del-Proyecto-Final-Integrador` },
    ],
  },
  {
    title: 'Red social “Anti-Social”',
    summary: 'Red social con autenticación, publicaciones con imágenes, comentarios, ruteo protegido y estado global, que consume una API REST propia.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'JWT', 'MongoDB'],
    links: [
      { label: 'Frontend', url: `${me}/front-UNAHUR-anti-social` },
      { label: 'Backend', url: `${me}/back-UNAHUR-anti-social` },
    ],
  },
  {
    title: 'API REST con Spring Boot',
    summary: 'API con arquitectura por capas (Controller / Service / Repository), persistencia en MySQL y contenerización con Docker.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Maven', 'Docker'],
    links: [{ label: 'Repositorio', url: `${me}/proyecto-final-java-backend-leonel-pisani` }],
  },
  {
    title: 'Carta digital de cafetería',
    summary: 'Aplicación web con catálogo de productos, carrito de compras y formulario de contacto y reservas.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    links: [{ label: 'Repositorio', url: `${me}/ciu-tp1-grupo2` }],
  },
]

export const moreProjects: Link[] = [
  { label: 'Videojuego de cafetería (Wollok)', url: `${me}/videojuego-cafeter-a-wollok` },
  { label: 'Pre-entrega Java', url: `${me}/pre-entrega-leonel-pisani` },
]

export const experience = [
  { role: 'Desarrollador de Web Scraping', place: 'Shalion', when: '2026', text: 'Desarrollé y mantuve scrapers en JavaScript (Cheerio) para páginas de listado de productos (PLP), fichas de producto (PDP) y banners de e-commerce de distintos países. Integré proxies y APIs de Oxylabs, junto con VPN, para sortear bloqueos. Estructuré los datos en JSON para la plataforma interna Data-Collector.' },
  { role: 'Facturador / Encargado de Ventas', place: 'Manjar Campestre', when: '2019 – actualidad', text: 'Stock, inventario y facturación en ferias y eventos con alta rotación de productos.' },
  { role: 'Vendedor Freelance', place: 'Speed', when: '2024 – 2025', text: 'Venta y atención al cliente en eventos masivos.' },
]

export const education = [
  { title: 'Técnico Universitario en Programación', place: 'UNAHUR', when: '2022 – 2026', text: 'Título obtenido. Promedio 8,05.' },
  { title: 'Data Analytics con Python', place: 'Talento Tech', when: 'En curso, hasta dic. 2026', text: '' },
  { title: 'Java Backend con Spring Boot', place: 'Talento Tech / Buenos Aires Aprende', when: 'Dic. 2025', text: '' },
  { title: 'Python e Introducción a la Inteligencia Artificial', place: 'UNAHUR', when: '', text: '' },
  { title: 'Introducción al Desarrollo Web (HTML y CSS)', place: 'Google Actívate / Universidad de Alicante', when: '', text: '' },
]
