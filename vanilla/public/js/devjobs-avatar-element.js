// Avatar encapsulado: valida la URL de imagen y muestra iniciales si no carga.
class DevJobsAvatarElement extends HTMLElement {
	static get observedAttributes() {
		return ['src', 'alt']
	}

	constructor() {
		super()
		this.attachShadow({ mode: 'open' })
		this.hasRendered = false
	}

	connectedCallback() {
		if (!this.hasRendered) {
			this.render()
		}
	}

	attributeChangedCallback() {
		if (this.hasRendered) {
			this.render()
		}
	}

	render() {
		const style = document.createElement('style')
		style.textContent = `
			:host {
				display: inline-flex;
				width: 36px;
				height: 36px;
				flex: 0 0 36px;
				vertical-align: middle;
			}

			img,
			.fallback {
				width: 100%;
				height: 100%;
				border: 1px solid var(--jobs-border, var(--btn-secondary, #F0F4F9));
				border-radius: 50%;
				box-sizing: border-box;
			}

			img {
				object-fit: cover;
			}

			.fallback {
				display: grid;
				place-items: center;
				background: var(--color-primary, #059669);
				color: #FFFFFF;
				font: 600 0.8rem/1 sans-serif;
			}

			.fallback[hidden] {
				display: none;
			}
		`

		const image = document.createElement('img')
		image.alt = this.getAttribute('alt') || 'Avatar de usuario'
		image.loading = 'lazy'
		image.decoding = 'async'
		image.referrerPolicy = 'no-referrer'

		// El texto alternativo también sirve para crear una insignia de iniciales.
		const fallback = document.createElement('span')
		fallback.className = 'fallback'
		fallback.setAttribute('aria-hidden', 'true')
		fallback.textContent = image.alt
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map(word => word.charAt(0))
			.join('')
			.toUpperCase() || '?'
		fallback.hidden = true

		const source = this.getAttribute('src')
		let hasValidSource = false
		if (source) {
			try {
				const url = new URL(source, document.baseURI)
				if (url.protocol === 'https:' || url.protocol === 'http:') {
					image.src = url.href
					hasValidSource = true
				} else {
					console.warn('La URL del avatar debe usar HTTP o HTTPS.')
				}
			} catch (error) {
				if (!(error instanceof TypeError)) {
					throw error
				}
				console.warn('La URL del avatar no es válida.', error)
			}
		}

		if (!hasValidSource) {
			fallback.hidden = false
		}

		image.addEventListener('error', () => {
			image.hidden = true
			fallback.hidden = false
		})

		this.shadowRoot.replaceChildren(style, image, fallback)
		this.hasRendered = true
	}
}

if (!customElements.get('devjobs-avatar')) {
	customElements.define('devjobs-avatar', DevJobsAvatarElement)
}
