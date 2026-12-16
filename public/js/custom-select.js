export function initCustomSelects() {
	const customSelects = [...document.querySelectorAll('.custom-select')]

	if (customSelects.length === 0) {
		return
	}

	function closeCustomSelect(customSelect) {
		const trigger = customSelect.querySelector('.custom-select-trigger')
		customSelect.classList.remove('is-open')
		trigger.setAttribute('aria-expanded', 'false')
	}

	customSelects.forEach(customSelect => {
		const trigger = customSelect.querySelector('.custom-select-trigger')
		const value = customSelect.querySelector('.custom-select-value')
		const nativeSelect = customSelect.querySelector('select')
		const menu = customSelect.querySelector('[role="listbox"]')
		const selectedNativeOption = nativeSelect.selectedOptions[0]

		// El select oculto es la fuente de opciones; así no se mantienen dos listas en el HTML.
		value.textContent = selectedNativeOption?.textContent || ''
		nativeSelect.querySelectorAll('option').forEach(nativeOption => {
			const option = document.createElement('li')
			option.setAttribute('role', 'option')
			option.setAttribute('aria-selected', String(nativeOption.selected))
			option.dataset.value = nativeOption.value
			option.textContent = nativeOption.textContent
			menu.append(option)
		})

		const options = [...menu.querySelectorAll('[role="option"]')]
		// El foco de las opciones se controla con las flechas, no con Tab.
		options.forEach(option => option.setAttribute('tabindex', '-1'))

		trigger.addEventListener('click', () => {
			const willOpen = !customSelect.classList.contains('is-open')

			// Mantiene abierto como máximo un menú y enfoca la opción seleccionada.
			customSelects.forEach(closeCustomSelect)
			if (willOpen) {
				customSelect.classList.add('is-open')
				trigger.setAttribute('aria-expanded', 'true')
				const selectedOption = customSelect.querySelector('[aria-selected="true"]')
				selectedOption?.focus()
			}
		})

		options.forEach(option => {
			option.addEventListener('click', () => {
				options.forEach(item => item.setAttribute('aria-selected', 'false'))
				option.setAttribute('aria-selected', 'true')
				value.textContent = option.textContent
				nativeSelect.value = option.dataset.value
				// Notifica al filtro de ubicación como si hubiera cambiado el select nativo.
				nativeSelect.dispatchEvent(new Event('change', { bubbles: true }))
				closeCustomSelect(customSelect)
				trigger.focus()
			})

			// Permite recorrer las opciones y seleccionar/cerrar el menú con el teclado.
			option.addEventListener('keydown', event => {
				const currentIndex = options.indexOf(option)
				let nextIndex

				if (event.key === 'ArrowDown') {
					nextIndex = (currentIndex + 1) % options.length
				} else if (event.key === 'ArrowUp') {
					nextIndex = (currentIndex - 1 + options.length) % options.length
				} else if (event.key === 'Home') {
					nextIndex = 0
				} else if (event.key === 'End') {
					nextIndex = options.length - 1
				} else if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault()
					option.click()
					return
				} else if (event.key === 'Escape') {
					closeCustomSelect(customSelect)
					trigger.focus()
					return
				} else {
					return
				}

				event.preventDefault()
				options[nextIndex].focus()
			})
		})

		trigger.addEventListener('keydown', event => {
			if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
				event.preventDefault()
				trigger.click()
				const selectedOption = customSelect.querySelector('[aria-selected="true"]')
				selectedOption?.focus()
			} else if (event.key === 'Escape') {
				closeCustomSelect(customSelect)
			}
		})
	})

	document.addEventListener('click', event => {
		if (!event.target.closest('.custom-select')) {
			// Cierra los desplegables al hacer clic fuera de cualquiera de ellos.
			customSelects.forEach(closeCustomSelect)
		}
	})
}
