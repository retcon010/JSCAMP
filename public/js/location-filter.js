export function initLocationFilter() {
	const filter = document.querySelector('#location')
	const message = document.querySelector('#filter-selected-value')
	const jobCards = document.querySelectorAll('.job-card')

	if (!filter || !message) {
		return
	}

	// Compara el valor del selector con data-modalidad y anuncia el filtro actual.
	function filterJobsByLocation() {
		const selectedValue = filter.value
		const selectedLabel = filter.selectedOptions[0]?.textContent || ''
		message.textContent = selectedLabel ? `Mostrando empleos: ${selectedLabel}` : ''

		jobCards.forEach(card => {
			const modalidad = card.getAttribute('data-modalidad')
			const isShown = !selectedValue || selectedValue === modalidad
			card.classList.toggle('is-hidden', !isShown)
		})
	}

	filter.addEventListener('change', filterJobsByLocation)
	// Aplica también la ubicación que viene seleccionada al cargar la página.
	filterJobsByLocation()
}
