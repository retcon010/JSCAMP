import Footer from './components/footer.jsx'
import Header from './components/header.jsx'
import JobListing from './components/joblisting.jsx'
import Pagination from './components/pagination.jsx'
import SearchFormSection from './components/searchfromsection.jsx'
import useJobSearch from './hooks/useJobSearch.js'
import useTheme from './hooks/useTheme.js'

// Muestra el contenido completo de una oferta seleccionada por su ID.
function JobDetails({ job, isApplied, onApply }) {
  const detailLists = [
    ['Responsabilidades', job.responsabilidades],
    ['Requisitos', job.requisitos],
  ]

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
            <p className="job-detail-meta">
              {job.empresa || 'Empresa'} · {job.ubicacion || 'Ubicación no especificada'}
            </p>
          </div>
          <button className="btn-apply" type="button" disabled={isApplied} onClick={() => onApply(job.id)}>
            {isApplied ? '✓ Aplicado' : 'Aplicar ahora'}
          </button>
        </header>
        <section className="job-detail-section">
          <h2>Descripción del puesto</h2>
          <p>{job.descripcion || 'No hay una descripción disponible para esta oferta.'}</p>
        </section>
        {detailLists.map(([title, items]) => Array.isArray(items) && items.length > 0 && (
          <section className="job-detail-section" key={title}>
            <h2>{title}</h2>
            <ul className="job-detail-list">
              {items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
            </ul>
          </section>
        ))}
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

// Ensambla los controles, resultados y paginación de la vista de empleos.
function JobsResults({ jobs }) {
  return (
    <main className="jobs-main">
      <section className="jobs-hero">
        <h1>Encuentra tu próximo trabajo</h1>
        <p>Explora miles de oportunidades en el sector tecnológico.</p>
      </section>
      <section className="jobs-content" aria-labelledby="results-title">
        <SearchFormSection
          search={jobs.search}
          onSearchChange={jobs.onSearchChange}
          location={jobs.location}
          onLocationChange={jobs.onLocationChange}
          locations={jobs.locations}
          experience={jobs.experience}
          onExperienceChange={jobs.onExperienceChange}
          experienceLevels={jobs.experienceLevels}
          technologies={jobs.technologies}
          selectedTechnologies={jobs.selectedTechnologies}
          onTechnologyToggle={jobs.onTechnologyToggle}
          resultsCount={jobs.resultsCount}
        />
        <h2 id="results-title">Resultados de búsqueda</h2>
        <JobListing jobs={jobs.visibleJobs} appliedIds={jobs.appliedIds} onApply={jobs.onApply} />
        <Pagination
          totalPages={jobs.totalPages}
          currentPage={jobs.currentPage}
          onPageChange={jobs.onPageChange}
        />
      </section>
    </main>
  )
}

// App coordina la navegación entre listado y detalles y comparte cabecera y pie.
function App() {
  const jobs = useJobSearch()
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="jobs-page">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      {jobs.selectedJob
        ? <JobDetails job={jobs.selectedJob} isApplied={jobs.isSelectedJobApplied} onApply={jobs.onApply} />
        : <JobsResults jobs={jobs} />}
      <Footer />
    </div>
  )
}

export default App
