import { initCustomSelects } from './custom-select.js'
import { initLocationFilter } from './location-filter.js'
import { initJobList } from './job-list.js'
import { initSearchJob } from './search-job.js?v=3'

// Registra la navegación antes de que el catálogo cree las tarjetas.
initJobList()

// Los selectores se construyen después de cargar sus opciones desde el catálogo.
initSearchJob().then(() => {
	initLocationFilter()
	initCustomSelects()
})
