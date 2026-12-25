export function initLocationFilter() {
	const filter = document.querySelector('#location')
	const message = document.querySelector('#filter-selected-value')

	if (!filter || !message) {
		return
	}

	// Anuncia la ubicación seleccionada; search-job.js combina los filtros de resultados.
	function filterJobsByLocation() {
		const selectedValue = filter.value
		const selectedLabel = filter.selectedOptions[0]?.textContent || ''
		message.textContent = selectedValue ? `Ubicación seleccionada: ${selectedLabel}` : ''
	}

	filter.addEventListener('change', filterJobsByLocation)
	// Aplica también la ubicación que viene seleccionada al cargar la página.
	filterJobsByLocation()
}
