// Navegación común; el estado del tema se controla desde la página que lo monta.
function Header({ isDark, onToggleTheme }) {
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

export default Header
