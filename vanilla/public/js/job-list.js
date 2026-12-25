export function initJobList() {
	const jobListSection = document.querySelector('.job-list')

	// Un solo listener en la lista gestiona los clics de todas sus tarjetas.
	jobListSection?.addEventListener('click', event => {
		const element = event.target

		// Aplicar no debe activar también la navegación de la tarjeta.
		if (element.classList.contains('apply-job')) {
			element.textContent = 'aplicado!'
			element.classList.add('is-applied')
			element.disabled = true
			return
		}

		const jobCard = element.closest('.job-card')
		if (jobCard) {
			window.location.href = `detalles.html?id=${jobCard.dataset.id}`
		}
	})
}
