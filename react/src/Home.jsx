import { useState } from 'react'
import { Header } from './App.jsx'

function Home() {
  const [search, setSearch] = useState('')
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark-mode'))

  function toggleTheme() {
    setIsDark(current => {
      document.body.classList.toggle('dark-mode', !current)
      return !current
    })
  }

  function submitSearch(event) {
    event.preventDefault()
    const query = new URLSearchParams({ q: search.trim() })
    window.location.href = `./empleos.html?${query.toString()}`
  }

  return (
    <div className="home-page">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Encuentra el trabajo de tus sueños</h1>
            <p>Únete a la comunidad más grande de desarrolladores y encuentra tu próxima oportunidad.</p>
            <form className="search-form" role="search" aria-label="Buscar empleos" onSubmit={submitSearch}>
              <div className="input-wrapper">
                <svg
                  className="search-icon"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="m15.5 15.5 5.5 5.5" />
                </svg>
                <label className="sr-only" htmlFor="home-search">Título, habilidad o empresa</label>
                <input
                  id="home-search"
                  className="search-input"
                  type="search"
                  placeholder="Buscar empleos por título, habilidad o empresa"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
              </div>
              <button type="submit" className="search-button">
                <span>Buscar empleos</span>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </section>

        <section className="benefits" id="companies">
          <h2>¿Por qué DevJobs?</h2>
          <p className="benefits-intro">
            DevJobs es la principal bolsa de trabajo para desarrolladores. Conectamos a los desarrolladores con las mejores empresas del mundo.
          </p>
          <div className="benefits-grid">
            <article className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">▣</div>
              <h3>Encuentra el trabajo de tus sueños</h3>
              <p>Busca empleos de las mejores empresas del mundo.</p>
            </article>
            <article className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">♧</div>
              <h3>Conecta con las mejores empresas</h3>
              <p>Conecta con empresas que contratan según tus habilidades.</p>
            </article>
            <article className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">▥</div>
              <h3>Obtén el salario que mereces</h3>
              <p>Encuentra oportunidades que se ajusten a tus objetivos.</p>
            </article>
          </div>
        </section>
      </main>
      <footer>
        <p>&copy; 2026 DevJobs. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default Home
