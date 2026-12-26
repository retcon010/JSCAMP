// Construye la ficha de empleo con nodos y textContent para no interpretar datos como HTML.
function createElement(tagName, text, className) {
	const element = document.createElement(tagName)
	if (className) {
		element.className = className
	}
	if (text !== undefined) {
		element.textContent = text
	}
	return element
}

function createCheckIcon() {
	const svgNamespace = 'http://www.w3.org/2000/svg'
	const svg = document.createElementNS(svgNamespace, 'svg')
	svg.setAttribute('viewBox', '0 0 24 24')
	svg.setAttribute('fill', 'none')
	svg.setAttribute('stroke', 'currentColor')
	svg.setAttribute('stroke-width', '2')
	svg.setAttribute('stroke-linecap', 'round')
	svg.setAttribute('stroke-linejoin', 'round')
	svg.setAttribute('aria-hidden', 'true')

	const circle = document.createElementNS(svgNamespace, 'circle')
	circle.setAttribute('cx', '12')
	circle.setAttribute('cy', '12')
	circle.setAttribute('r', '10')

	const path = document.createElementNS(svgNamespace, 'path')
	path.setAttribute('d', 'm9 12 2 2 4-4')

	svg.append(circle, path)
	return svg
}

function renderListSection(title, items) {
	if (!Array.isArray(items) || items.length === 0) {
		return null
	}

	const section = createElement('section', undefined, 'job-detail-section')
	section.append(createElement('h2', title))

	const list = createElement('ul', undefined, 'job-detail-list')
	items.forEach(item => {
		const listItem = createElement('li')
		listItem.append(createCheckIcon(), createElement('span', item))
		list.append(listItem)
	})

	section.append(list)
	return section
}

function createApplyButton(title) {
	const button = createElement('button', 'Aplicar ahora', 'btn-apply apply-job')
	button.type = 'button'
	button.setAttribute('aria-label', `Aplicar al puesto: ${title}`)
	return button
}

export function showDetailsError(mainContainer, message) {
	mainContainer.setAttribute('aria-busy', 'false')

	const paragraph = createElement('p', undefined, 'job-detail-message')
	paragraph.setAttribute('role', 'alert')
	paragraph.append(document.createTextNode(`${message} `))

	const link = createElement('a', 'Volver a empleos')
	link.href = './empleos.html'
	paragraph.append(link)
	mainContainer.replaceChildren(paragraph)
}

export function renderJob(job, mainContainer) {
	const title = job.titulo
	const article = createElement('article', undefined, 'job-detail-container')

	const breadcrumb = createElement('nav', undefined, 'breadcrumb')
	breadcrumb.setAttribute('aria-label', 'Ruta de navegación')
	const jobsLink = createElement('a', 'Empleos')
	jobsLink.href = './empleos.html'
	const separator = createElement('span', '/')
	separator.setAttribute('aria-hidden', 'true')
	const currentPage = createElement('span', title)
	currentPage.setAttribute('aria-current', 'page')
	breadcrumb.append(jobsLink, separator, currentPage)
	article.append(breadcrumb)

	const header = createElement('header', undefined, 'job-detail-header')
	const headingContent = createElement('div')
	headingContent.append(createElement('h1', title))

	const company = job.empresa || 'Empresa'
	const location = job.ubicacion || 'Ubicación no especificada'
	const metadata = createElement('p', `${company} · ${location}`, 'job-detail-meta')
	headingContent.append(metadata)
	header.append(headingContent, createApplyButton(title))
	article.append(header)

	const description = createElement('section', undefined, 'job-detail-section')
	description.append(
		createElement('h2', 'Descripción del puesto'),
		createElement('p', job.descripcion || 'No hay una descripción disponible para esta oferta.')
	)
	article.append(description)

	const responsibilities = renderListSection('Responsabilidades', job.responsabilidades)
	if (responsibilities) {
		article.append(responsibilities)
	}

	const requirements = renderListSection('Requisitos', job.requisitos)
	if (requirements) {
		article.append(requirements)
	}

	if (job.acercaEmpresa) {
		const aboutCompany = createElement('section', undefined, 'job-detail-section')
		aboutCompany.append(
			createElement('h2', 'Acerca de la empresa'),
			createElement('p', job.acercaEmpresa)
		)
		article.append(aboutCompany)
	}

	const footer = createElement('footer', undefined, 'job-detail-footer')
	footer.append(createApplyButton(title))
	article.append(footer)

	mainContainer.setAttribute('aria-busy', 'false')
	mainContainer.replaceChildren(article)

	const applyButtons = mainContainer.querySelectorAll('.apply-job')
	applyButtons.forEach(button => {
		button.addEventListener('click', () => {
			applyButtons.forEach(applyButton => {
				applyButton.textContent = '✓ Aplicado'
				applyButton.disabled = true
				applyButton.classList.add('is-applied')
			})
		})
	})
}
