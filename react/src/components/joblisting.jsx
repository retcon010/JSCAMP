// Presenta la página actual de resultados o un mensaje cuando no hay coincidencias.
function JobListing({ jobs, appliedIds, onApply }) {
  if (jobs.length === 0) {
    return (
      <p className="search-no-results" role="status">
        No se encontraron empleos con los filtros seleccionados.
      </p>
    )
  }

  return (
    <div className="job-list" aria-live="polite">
      {jobs.map(job => {
        const isApplied = appliedIds.has(job.id)

        return (
          <article className="job-card" key={job.id}>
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
      })}
    </div>
  )
}

export default JobListing
