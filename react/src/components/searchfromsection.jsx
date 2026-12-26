// Controles de búsqueda y filtros: los valores y cambios pertenecen al estado de la página.
function SearchFormSection({
  search,
  onSearchChange,
  location,
  onLocationChange,
  locations,
  experience,
  onExperienceChange,
  experienceLevels,
  technologies,
  selectedTechnologies,
  onTechnologyToggle,
  resultsCount,
}) {
  return (
    <>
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
          onChange={event => onSearchChange(event.target.value)}
        />
      </form>

      <div className="job-filters" aria-label="Filtros de empleos">
        <label className="sr-only" htmlFor="location">Ubicación</label>
        <select id="location" value={location} onChange={event => onLocationChange(event.target.value)}>
          <option value="">Todas las ubicaciones</option>
          {locations.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
        <label className="sr-only" htmlFor="experience">Nivel de experiencia</label>
        <select id="experience" value={experience} onChange={event => onExperienceChange(event.target.value)}>
          <option value="">Todos los niveles</option>
          {experienceLevels.map(value => <option key={value} value={value}>{value}</option>)}
        </select>
        <details className="technology-filter">
          <summary>Tecnologías{selectedTechnologies.length > 0 && <span> {selectedTechnologies.length}</span>}</summary>
          <fieldset aria-label="Filtrar por tecnologías">
            {technologies.map(technology => (
              <label key={technology}>
                <input
                  type="checkbox"
                  checked={selectedTechnologies.includes(technology)}
                  onChange={() => onTechnologyToggle(technology)}
                />
                {technology}
              </label>
            ))}
          </fieldset>
        </details>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {resultsCount} ofertas encontradas.
      </p>
    </>
  )
}

export default SearchFormSection
