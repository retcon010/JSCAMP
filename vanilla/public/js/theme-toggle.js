// Restaura la preferencia guardada y mantiene accesible el estado del botón de tema.
export function initThemeToggle() {
	const themeToggle = document.querySelector('.theme-toggle')
	if (!themeToggle) {
		return
	}

	const savedTheme = localStorage.getItem('devjobs-theme')

	function updateTheme(isDark) {
		document.body.classList.toggle('dark-mode', isDark)
		themeToggle.setAttribute('aria-pressed', String(isDark))
		themeToggle.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro')
		themeToggle.querySelector('span').textContent = isDark ? '☀' : '☾'
	}

	updateTheme(savedTheme === 'dark')
	themeToggle.addEventListener('click', () => {
		const isDark = !document.body.classList.contains('dark-mode')
		updateTheme(isDark)
		// Guarda la selección para conservarla al cambiar de página.
		localStorage.setItem('devjobs-theme', isDark ? 'dark' : 'light')
	})
}
