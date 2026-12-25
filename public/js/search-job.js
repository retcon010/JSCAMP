const RESULTS_PER_PAGE = 4

export class JobItem {
	#data

	constructor(data) {
		this.#data = JSON.parse(JSON.stringify(data))
	}

	get id() {
		return this.#data.id
	}

	get titulo() {
		return this.#data.titulo
	}

	get empresa() {
		return this.#data.empresa
	}

	get ubicacion() {
		return this.#data.ubicacion
	}

	get descripcion() {
		return this.#data.descripcion
	}

	get data() {
		return JSON.parse(JSON.stringify(this.#data.data || {}))
	}

	get technologies() {
		const technologies = this.#data.data?.technology || []
		const list = Array.isArray(technologies)
			? technologies
			: typeof technologies === 'string'
				? technologies.split(',')
				: []

		return list.map(technology => String(technology).trim()).filter(Boolean)
	}

	get responsabilidades() {
		return [...(this.#data.responsabilidades || [])]
	}

	get requisitos() {
		return [...(this.#data.requisitos || [])]
	}

	get acercaEmpresa() {
		return this.#data.acercaEmpresa
	}

	getData() {
		return JSON.parse(JSON.stringify(this.#data))
	}

	toSearchText() {
		return flattenText(this.#data)
	}

	matches(searchTerms) {
		const searchableWords = normalizeText(this.toSearchText()).split(/\s+/)
		return searchTerms.every(term => searchableWords.some(word => word.startsWith(term)))
	}
}

function flattenText(value) {
	if (typeof value === 'string') {
		return value
	}
	if (Array.isArray(value)) {
		return value.map(flattenText).join(' ')
	}
	if (value && typeof value === 'object') {
		return Object.values(value).map(flattenText).join(' ')
	}
	return String(value ?? '')
}

function normalizeText(value) {
	return String(value)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9\s]/gi, ' ')
		.toLowerCase()
		.trim()
		.replace(/\s+/g, ' ')
}

function shuffleJobs(jobs) {
	const shuffledJobs = [...jobs]

	// Se mezcla el orden de las tarjetas, pero cada oferta conserva su ID del catálogo.
	for (let index = shuffledJobs.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1))
		;[shuffledJobs[index], shuffledJobs[randomIndex]] =
			[shuffledJobs[randomIndex], shuffledJobs[index]]
	}

	return shuffledJobs
}

function createJobCard(job) {
	const card = document.createElement('article')
	card.className = 'job-card'
	card.dataset.id = String(job.id)

	const content = document.createElement('div')
	const title = document.createElement('h3')
	title.textContent = job.titulo

	const meta = document.createElement('p')
	meta.className = 'job-meta'
	meta.textContent = `${job.empresa} | ${job.ubicacion}`

	const description = document.createElement('p')
	description.textContent = job.descripcion
	content.append(title, meta, description)

	const applyButton = document.createElement('button')
	applyButton.className = 'apply-button apply-job'
	applyButton.type = 'button'
	applyButton.textContent = 'Aplicar'
	card.append(content, applyButton)

	return card
}

function getUniqueValues(values) {
	const valuesByNormalizedText = new Map()

	values.filter(Boolean).forEach(value => {
		const label = String(value).trim()
		const normalizedLabel = normalizeText(label)
		if (!valuesByNormalizedText.has(normalizedLabel)) {
			valuesByNormalizedText.set(normalizedLabel, label)
		}
	})

	return [...valuesByNormalizedText.values()].sort((first, second) =>
		first.localeCompare(second, 'es')
	)
}

function populateSelect(select, allLabel, values) {
	const allOption = new Option(allLabel, '')
	allOption.selected = true
	const options = [allOption]
	values.forEach(value => options.push(new Option(value, value)))
	select.replaceChildren(...options)
}

function populateFilters(jobs) {
	const locationSelect = document.querySelector('#location')
	const experienceSelect = document.querySelector('#experience')
	const technologyFieldset = document.querySelector('.technology-filter fieldset')

	populateSelect(locationSelect, 'Todas las ubicaciones', getUniqueValues(
		jobs.map(job => job.ubicacion)
	))
	populateSelect(experienceSelect, 'Todos los niveles', getUniqueValues(
		jobs.map(job => job.data.nivel)
	))

	const technologies = getUniqueValues(jobs.flatMap(job => job.technologies))
	technologyFieldset.replaceChildren()

	technologies.forEach(technology => {
		const label = document.createElement('label')
		const checkbox = document.createElement('input')
		checkbox.type = 'checkbox'
		checkbox.name = 'technology'
		checkbox.value = technology
		label.append(checkbox, document.createTextNode(` ${technology}`))
		technologyFieldset.append(label)
	})
}

export async function initSearchJob() {
	const searchInput = document.querySelector('#job-search')
	const searchForm = searchInput?.closest('form')
	const jobList = document.querySelector('.job-list')
	const paginationContainer = document.querySelector('.pagination')

	if (!searchInput || !jobList) {
		return
	}

	let currentPage = 1
	let items = []
	let cardsById = new Map()

	let noResultsMessage = document.querySelector('#search-no-results')
	if (!noResultsMessage) {
		noResultsMessage = document.createElement('p')
		noResultsMessage.id = 'search-no-results'
		noResultsMessage.className = 'search-no-results'
		noResultsMessage.setAttribute('role', 'status')
		noResultsMessage.setAttribute('aria-live', 'polite')
		noResultsMessage.hidden = true
		jobList.before(noResultsMessage)
	}

	function renderPagination(totalPages) {
		if (!paginationContainer) {
			return
		}

		paginationContainer.replaceChildren()
		paginationContainer.hidden = totalPages <= 1

		for (let page = 1; page <= totalPages; page += 1) {
			const button = document.createElement('button')
			button.type = 'button'
			button.className = 'page-button'
			button.textContent = String(page)
			button.dataset.page = String(page)
			button.setAttribute('aria-label', `Página ${page}`)

			if (page === currentPage) {
				button.classList.add('active')
				button.setAttribute('aria-current', 'page')
			}

			paginationContainer.append(button)
		}
	}

	function filterJobs(resetPage = true) {
		const searchTerms = normalizeText(searchInput.value).split(/\s+/).filter(Boolean)
		const selectedLocation = normalizeText(document.querySelector('#location')?.value || '')
		const selectedExperience = normalizeText(document.querySelector('#experience')?.value || '')
		const selectedTechnologies = [
			...(document.querySelectorAll('.technology-filter input:checked') || [])
		].map(input => normalizeText(input.value))

		const matchingItems = items.filter(item => {
			const matchesSearch = searchTerms.length === 0 || item.matches(searchTerms)
			const matchesLocation = !selectedLocation ||
				normalizeText(item.ubicacion) === selectedLocation
			const matchesExperience = !selectedExperience ||
				normalizeText(item.data.nivel || '') === selectedExperience
			const itemTechnologies = item.technologies.map(normalizeText)
			// Si se marcan varias tecnologías, la oferta debe incluirlas todas.
			const matchesTechnologies = selectedTechnologies.every(technology =>
				itemTechnologies.includes(technology)
			)

			return matchesSearch && matchesLocation && matchesExperience && matchesTechnologies
		})

		const totalPages = Math.ceil(matchingItems.length / RESULTS_PER_PAGE)
		if (resetPage) {
			currentPage = 1
		} else {
			currentPage = Math.min(currentPage, Math.max(totalPages, 1))
		}

		const startIndex = (currentPage - 1) * RESULTS_PER_PAGE
		// El orden aleatorio se conserva mientras se recorre el catálogo filtrado.
		const pageItems = matchingItems.slice(startIndex, startIndex + RESULTS_PER_PAGE)
		const visibleIds = new Set(pageItems.map(item => String(item.id)))

		items.forEach(item => {
			cardsById.get(String(item.id))?.classList.toggle(
				'is-hidden',
				!visibleIds.has(String(item.id))
			)
		})

		renderPagination(totalPages)
		noResultsMessage.hidden = matchingItems.length > 0
		noResultsMessage.textContent = matchingItems.length === 0
			? 'No se encontraron empleos con los filtros seleccionados.'
			: ''
	}

	searchForm?.addEventListener('submit', event => event.preventDefault())
	searchInput.addEventListener('input', () => filterJobs())
	document.querySelector('#location')?.addEventListener('change', () => filterJobs())
	document.querySelector('#experience')?.addEventListener('change', () => filterJobs())
	document.querySelector('.technology-filter')?.addEventListener('change', () => filterJobs())
	paginationContainer?.addEventListener('click', event => {
		const button = event.target.closest('button[data-page]')
		if (!button) {
			return
		}

		currentPage = Number(button.dataset.page)
		filterJobs(false)
	})

	try {
		const response = await fetch('../../views/layouts/jobList.json?v=2')
		if (!response.ok) {
			throw new Error(`No se pudo cargar el catálogo de empleos (${response.status}).`)
		}

		const catalog = await response.json()
		if (!Array.isArray(catalog)) {
			throw new Error('El catálogo de empleos debe ser una lista.')
		}

		// El JSON es la fuente de las tarjetas y de las opciones de filtro.
		items = shuffleJobs(catalog.map(job => new JobItem(job)))
		jobList.replaceChildren(...items.map(createJobCard))
		cardsById = new Map(
			[...jobList.querySelectorAll('.job-card')].map(card => [card.dataset.id, card])
		)
		populateFilters(items)
		filterJobs()
	} catch (error) {
		console.error('Error al cargar empleos:', error)
		noResultsMessage.hidden = false
		noResultsMessage.textContent = 'No se pudieron cargar las ofertas de empleo.'
	}
}
