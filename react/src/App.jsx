import { useMemo, useState } from 'react'
import jobsCatalog from './data/jobs.json'

const RESULTS_PER_PAGE = 4

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/gi, ' ')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

function shuffle(items) {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
  }
  return shuffled
}

function getTechnologies(job) {
  const technologies = job.data?.technology || []
  const values = Array.isArray(technologies) ? technologies : String(technologies).split(',')
  return values.map(value => String(value).trim()).filter(Boolean)
}

function getUniqueValues(values) {
  const unique = new Map()
  values.filter(Boolean).forEach(value => {
    const label = String(value).trim()
    const key = normalizeText(label)
    if (!unique.has(key)) unique.set(key, label)
  })
  return [...unique.values()].sort((first, second) => first.localeCompare(second, 'es'))
}

function getSearchableText(job) {
  return normalizeText([
    job.titulo,
    job.empresa,
    job.ubicacion,
    job.descripcion,
    job.data?.nivel,
    ...getTechnologies(job),
    ...(job.responsabilidades || []),
    ...(job.requisitos || []),
  ].join(' '))
}

export function Header({ isDark, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="logo">
        <img className="logito" src="/img/code.svg" alt="" />
        <a href="./index.html">DevJobs</a>
      </div>
      <nav aria-label="Navegación principal">
        <ul>
          <li><a href="./empleos.html#job-search">Buscar</a></li>
          <li><a href="./empleos.html">Empleos</a></li>
          <li><a href="./index.html#companies">Empresas</a></li>
          <li><a href="./empleos.html">Salarios</a></li>
        </ul>
      </nav>
      <div className="user-actions">
        <button className="btn-secondary" type="button">Publicar empleo</button>
        <button className="btn-primary" type="button">Iniciar sesión</button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
        </button>
        <span className="react-avatar" aria-label="Perfil de Retcon010">R</span>
      </div>
    </header>
  )
}

function JobCard({ job, onApply, isApplied }) {
  return (
    <article className="job-card">
      <div>
        <h3><a href={`./detalles.html?id=${encodeURIComponent(job.id)}`}>{job.titulo}</a></h3>
        <p className="job-meta">{job.empresa} | {job.ubicacion}</p>
        <p>{job.descripcion}</p>
      </div>
      <button
        className={`apply-button${isApplied ? ' is-applied' : ''}`}
        type="button"
        disabled={isApplied}
        onClick={() => onApply(job.id)}
      >
        {isApplied ? '✓ Aplicado' : 'Aplicar'}
      </button>
    </article>
  )
}

function DetailList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) return null
  return (
    <section className="job-detail-section">
      <h2>{title}</h2>
      <ul className="job-detail-list">
        {items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
      </ul>
    </section>
  )
}

function JobDetails({ job, onApply, isApplied }) {
  return (
    <main className="jobs-main job-detail-main">
      <article className="job-detail-container">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <a href="./empleos.html">Empleos</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{job.titulo}</span>
        </nav>
        <header className="job-detail-header">
          <div>
            <h1>{job.titulo}</h1>
            <p className="job-detail-meta">{job.empresa || 'Empresa'} · {job.ubicacion || 'Ubicación no especificada'}</p>
          </div>
          <button className="btn-apply" type="button" disabled={isApplied} onClick={() => onApply(job.id)}>
            {isApplied ? '✓ Aplicado' : 'Aplicar ahora'}
          </button>
        </header>
        <section className="job-detail-section">
          <h2>Descripción del puesto</h2>
          <p>{job.descripcion || 'No hay una descripción disponible para esta oferta.'}</p>
        </section>
        <DetailList title="Responsabilidades" items={job.responsabilidades} />
        <DetailList title="Requisitos" items={job.requisitos} />
        {job.acercaEmpresa && (
          <section className="job-detail-section">
            <h2>Acerca de la empresa</h2>
            <p>{job.acercaEmpresa}</p>
          </section>
        )}
      </article>
    </main>
  )
}

function App() {
  const [jobs] = useState(() => shuffle(jobsCatalog))
  const [search, setSearch] = useState(() => new URLSearchParams(window.location.search).get('q') || '')
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('')
  const [technologies, setTechnologies] = useState([])
  const [page, setPage] = useState(1)
  const [appliedIds, setAppliedIds] = useState(() => new Set())
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark-mode'))

  const locations = useMemo(() => getUniqueValues(jobs.map(job => job.ubicacion)), [jobs])
  const experienceLevels = useMemo(() => getUniqueValues(jobs.map(job => job.data?.nivel)), [jobs])
  const allTechnologies = useMemo(
    () => getUniqueValues(jobs.flatMap(getTechnologies)),
    [jobs],
  )
  const selectedJobId = Number(new URLSearchParams(window.location.search).get('id'))
  const selectedJob = jobsCatalog.find(job => job.id === selectedJobId)

  const filteredJobs = useMemo(() => {
    const terms = normalizeText(search).split(/\s+/).filter(Boolean)
    const selectedLocation = normalizeText(location)
    const selectedExperience = normalizeText(experience)
    const selectedTechnologies = technologies.map(normalizeText)

    return jobs.filter(job => {
      const searchableText = getSearchableText(job)
      const matchesSearch = terms.every(term =>
        searchableText.split(' ').some(word => word.startsWith(term))
      )
      const matchesLocation = !selectedLocation || normalizeText(job.ubicacion) === selectedLocation
      const matchesExperience = !selectedExperience ||
        normalizeText(job.data?.nivel) === selectedExperience
      const jobTechnologies = getTechnologies(job).map(normalizeText)
      const matchesTechnologies = selectedTechnologies.every(technology =>
        jobTechnologies.includes(technology)
      )
      return matchesSearch && matchesLocation && matchesExperience && matchesTechnologies
    })
  }, [jobs, search, location, experience, technologies])

  const totalPages = Math.ceil(filteredJobs.length / RESULTS_PER_PAGE)
  const currentPage = Math.min(page, Math.max(totalPages, 1))
  const visibleJobs = filteredJobs.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE,
  )

  function resetPage(setter, value) {
    setter(value)
    setPage(1)
  }

  function toggleTechnology(technology) {
    setTechnologies(current => current.includes(technology)
      ? current.filter(value => value !== technology)
      : [...current, technology])
    setPage(1)
  }

  function toggleTheme() {
    setIsDark(current => {
      document.body.classList.toggle('dark-mode', !current)
      return !current
    })
  }

  function applyToJob(jobId) {
    setAppliedIds(current => new Set(current).add(jobId))
  }

  return (
    <div className="jobs-page">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      {selectedJob ? (
        <JobDetails
          job={selectedJob}
          onApply={applyToJob}
          isApplied={appliedIds.has(selectedJob.id)}
        />
      ) : (
        <main className="jobs-main">
          <section className="jobs-hero">
            <h1>Encuentra tu próximo trabajo</h1>
            <p>Explora miles de oportunidades en el sector tecnológico.</p>
          </section>
          <section className="jobs-content" aria-labelledby="results-title">
            <form className="jobs-search" role="search" onSubmit={event => event.preventDefault()}>
              <label className="sr-only" htmlFor="job-search">Buscar empleos</label>
              <svg className="jobs-search-icon" aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="10" cy="10" r="7.5" />
                <path d="m15.5 15.5 5.5 5.5" />
              </svg>
              <input
                id="job-search"
                type="search"
                placeholder="Buscar trabajos, empresas o habilidades"
                value={search}
                onChange={event => resetPage(setSearch, event.target.value)}
              />
            </form>

            <div className="job-filters" aria-label="Filtros de empleos">
              <label className="sr-only" htmlFor="location">Ubicación</label>
              <select id="location" value={location} onChange={event => resetPage(setLocation, event.target.value)}>
                <option value="">Todas las ubicaciones</option>
                {locations.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
              <label className="sr-only" htmlFor="experience">Nivel de experiencia</label>
              <select id="experience" value={experience} onChange={event => resetPage(setExperience, event.target.value)}>
                <option value="">Todos los niveles</option>
                {experienceLevels.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
              <details className="technology-filter">
                <summary>Tecnologías{technologies.length > 0 && <span> {technologies.length}</span>}</summary>
                <fieldset aria-label="Filtrar por tecnologías">
                  {allTechnologies.map(technology => (
                    <label key={technology}>
                      <input
                        type="checkbox"
                        checked={technologies.includes(technology)}
                        onChange={() => toggleTechnology(technology)}
                      />
                      {technology}
                    </label>
                  ))}
                </fieldset>
              </details>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {filteredJobs.length} ofertas encontradas.
            </p>
            <h2 id="results-title">Resultados de búsqueda</h2>
            {visibleJobs.length > 0 ? (
              <div className="job-list" aria-live="polite">
                {visibleJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onApply={applyToJob}
                    isApplied={appliedIds.has(job.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="search-no-results" role="status">
                No se encontraron empleos con los filtros seleccionados.
              </p>
            )}
            {totalPages > 1 && (
              <nav className="pagination" aria-label="Paginación de resultados">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(pageNumber => (
                  <button
                    key={pageNumber}
                    type="button"
                    className={pageNumber === currentPage ? 'active' : ''}
                    aria-label={`Página ${pageNumber}`}
                    aria-current={pageNumber === currentPage ? 'page' : undefined}
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                ))}
              </nav>
            )}
          </section>
        </main>
      )}
      <footer>
        <p>&copy; 2026 DevJobs. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default App
