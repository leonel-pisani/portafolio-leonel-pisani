import { useEffect, useState, type ReactNode } from 'react'
import { contact, skills, projects, moreProjects, experience, education } from './data'

const cv = `${import.meta.env.BASE_URL}CV_Leonel_Pisani_FullStack.pdf`
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
type Theme = 'dark' | 'light'

const initialTheme = (): Theme => {
  try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}

const highlights = [
  ['🎓', 'Técnico Universitario en Programación', 'UNAHUR · promedio 8,05'],
  ['⚛️', 'React + TypeScript', 'Interfaces y estado global'],
  ['🟢', 'Node.js + Express', 'APIs REST con JWT'],
  ['☕', 'Java + Spring Boot', 'Arquitectura por capas'],
  ['🗄️', 'MongoDB · MySQL', 'Modelado y consultas'],
]

const Section = ({ id, title, alt, children }: { id: string; title: string; alt?: boolean; children: ReactNode }) => (
  <section id={id} className={alt ? 'band' : ''} aria-labelledby={`${id}-t`}>
    <div className="wrap">
      <h2 id={`${id}-t`} className="reveal"><span>{title}</span></h2>
      {children}
    </div>
  </section>
)

type Item = { title?: string; role?: string; place: string; when: string; text: string }
const Timeline = ({ items }: { items: Item[] }) => (
  <ul className="timeline">
    {items.map((i, n) => (
      <li key={(i.title ?? i.role) + i.place} className="reveal" style={{ transitionDelay: `${n * 70}ms` }}>
        <div className="row">
          <strong>{i.title ?? i.role}</strong>
          <span className="muted">{i.place}{i.when && ` · ${i.when}`}</span>
        </div>
        {i.text && <p>{i.text}</p>}
      </li>
    ))}
  </ul>
)

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* sin almacenamiento */ }
  }, [theme])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Saltar al contenido</a>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#inicio">LP<span>.</span></a>
          <nav aria-label="Principal">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main id="main">
        <section id="inicio" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="eyebrow">Hola, soy</p>
              <h1>Leonel <span className="grad">Pisani</span></h1>
              <p className="role">Desarrollador Full Stack</p>
              <p className="lead">Construyo aplicaciones web con React, Node.js y Java. Técnico Universitario en Programación, con experiencia en equipo bajo Scrum y en extracción de datos.</p>
              <div className="actions">
                <a className="btn primary" href="#proyectos">Ver proyectos</a>
                <a className="btn" href={cv} download>Descargar CV</a>
                <a className="btn ghost" href={contact.github} {...ext}>GitHub</a>
                <a className="btn ghost" href={contact.linkedin} {...ext}>LinkedIn</a>
              </div>
            </div>
            <ul className="highlights" aria-label="Resumen">
              {highlights.map(([icon, t, s], i) => (
                <li key={t} style={{ animationDelay: `${i * 0.4}s` }}>
                  <span className="ico" aria-hidden="true">{icon}</span>
                  <div><strong>{t}</strong><span className="muted">{s}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section id="sobre-mi" title="Sobre mí" alt>
          <div className="about reveal">
            <p>Me recibí de Técnico Universitario en Programación en la UNAHUR (promedio 8,05). Me muevo con comodidad tanto en el frontend (React, TypeScript) como en el backend (Node.js/Express y Spring Boot), y trabajé en equipo con Git y Scrum en un sistema de gestión de laboratorios.</p>
            <p>También trabajé con web scraping a escala: scrapers en JavaScript, proxies y estructuración de datos en JSON. Hoy estoy terminando Data Analytics con Python. Uso Claude y Gemini como apoyo para desarrollar, depurar y documentar.</p>
          </div>
        </Section>

        <Section id="habilidades" title="Habilidades">
          <div className="grid skills">
            {skills.map((g, i) => (
              <div className={`card c${i % 6} reveal`} key={g.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <h3>{g.title}</h3>
                <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="proyectos" title="Proyectos destacados" alt>
          <div className="grid projects">
            {projects.map((p, i) => (
              <article className={`card c${(i + 1) % 6} reveal`} key={p.title} style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.role && <p className="muted">{p.role}</p>}
                <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="links">
                  {p.links.map((l) => <a key={l.url} href={l.url} {...ext}>{l.label} <span>↗</span></a>)}
                </div>
              </article>
            ))}
          </div>
          <p className="more reveal">Más trabajos: {moreProjects.map((l, i) => (
            <span key={l.url}>{i > 0 && ' · '}<a href={l.url} {...ext}>{l.label}</a></span>
          ))}</p>
        </Section>

        <Section id="experiencia" title="Experiencia y formación">
          <div className="cols">
            <div><h3>Experiencia</h3><Timeline items={experience} /></div>
            <div><h3>Formación</h3><Timeline items={education} /></div>
          </div>
        </Section>

        <Section id="contacto" title="Contacto" alt>
          <p className="reveal">¿Hablamos? Escribime y te respondo a la brevedad.</p>
          <div className="actions reveal">
            <a className="btn primary" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="btn" href={cv} download>Descargar CV</a>
            <a className="btn ghost" href={contact.github} {...ext}>GitHub</a>
            <a className="btn ghost" href={contact.linkedin} {...ext}>LinkedIn</a>
          </div>
        </Section>
      </main>

      <footer><div className="wrap"><p className="muted">© 2026 Leonel Pisani · Buenos Aires, Argentina</p></div></footer>
    </>
  )
}
