import { renderJob, showDetailsError } from './job-details-view.js'

const mainContainer = document.querySelector('main')
const jobId = Number(new URLSearchParams(window.location.search).get('id'))

// Cada URL usa el ID de la oferta para encontrar su registro en el catálogo compartido.
fetch('./jobList.json?v=2')
	.then(response => {
		if (!response.ok) {
			throw new Error(`No se pudo cargar la lista de empleos (${response.status}).`)
		}

		return response.json()
	})
	.then(data => {
		const job = Array.isArray(data) ? data.find(item => item.id === jobId) : null

		if (!job) {
			showDetailsError(mainContainer, 'Oferta no encontrada.')
			return
		}

		document.title = `DevJobs - ${job.titulo}`
		renderJob(job, mainContainer)
	})
	.catch(error => {
		console.error('Error cargando detalles:', error)
		showDetailsError(mainContainer, 'No se pudo cargar la oferta. Inténtalo de nuevo más tarde.')
	})
