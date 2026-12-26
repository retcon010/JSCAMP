// Mantiene el catálogo, los filtros combinables y el estado de paginación de empleos.
import { useMemo, useState } from 'react'
import jobsCatalog from '../data/jobs.json'

const RESULTS_PER_PAGE = 4

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/gi, ' ')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

function shuffle(items) {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
  }
  return shuffled
}

function getTechnologies(job) {
  const technologies = job.data?.technology || []
  const values = Array.isArray(technologies) ? technologies : String(technologies).split(',')
  return values.map(value => String(value).trim()).filter(Boolean)
}

function getUniqueValues(values) {
  const unique = new Map()
  values.filter(Boolean).forEach(value => {
    const label = String(value).trim()
    const key = normalizeText(label)
    if (!unique.has(key)) unique.set(key, label)
  })
  return [...unique.values()].sort((first, second) => first.localeCompare(second, 'es'))
}

function getSearchableText(job) {
  return normalizeText([
    job.titulo,
    job.empresa,
    job.ubicacion,
    job.descripcion,
    job.data?.nivel,
    ...getTechnologies(job),
    ...(job.responsabilidades || []),
    ...(job.requisitos || []),
  ].join(' '))
}

function useJobSearch() {
  const [jobs] = useState(() => shuffle(jobsCatalog))
  const [search, setSearch] = useState(() => new URLSearchParams(window.location.search).get('q') || '')
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('')
  const [technologies, setTechnologies] = useState([])
  const [page, setPage] = useState(1)
  const [appliedIds, setAppliedIds] = useState(() => new Set())

  const locations = useMemo(() => getUniqueValues(jobs.map(job => job.ubicacion)), [jobs])
  const experienceLevels = useMemo(() => getUniqueValues(jobs.map(job => job.data?.nivel)), [jobs])
  const allTechnologies = useMemo(
    () => getUniqueValues(jobs.flatMap(getTechnologies)),
    [jobs],
  )
  const selectedJobId = Number(new URLSearchParams(window.location.search).get('id'))
  const selectedJob = jobsCatalog.find(job => job.id === selectedJobId)

  const filteredJobs = useMemo(() => {
    const terms = normalizeText(search).split(/\s+/).filter(Boolean)
    const selectedLocation = normalizeText(location)
    const selectedExperience = normalizeText(experience)
    const selectedTechnologies = technologies.map(normalizeText)

    return jobs.filter(job => {
      const searchableText = getSearchableText(job)
      const matchesSearch = terms.every(term =>
        searchableText.split(' ').some(word => word.startsWith(term))
      )
      const matchesLocation = !selectedLocation || normalizeText(job.ubicacion) === selectedLocation
      const matchesExperience = !selectedExperience ||
        normalizeText(job.data?.nivel) === selectedExperience
      const jobTechnologies = getTechnologies(job).map(normalizeText)
      // Varias tecnologías seleccionadas requieren que la oferta tenga todas.
      const matchesTechnologies = selectedTechnologies.every(technology =>
        jobTechnologies.includes(technology)
      )
      return matchesSearch && matchesLocation && matchesExperience && matchesTechnologies
    })
  }, [jobs, search, location, experience, technologies])

  const totalPages = Math.ceil(filteredJobs.length / RESULTS_PER_PAGE)
  const currentPage = Math.min(page, Math.max(totalPages, 1))
  const visibleJobs = filteredJobs.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE,
  )

  function updateFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function toggleTechnology(technology) {
    setTechnologies(current => current.includes(technology)
      ? current.filter(value => value !== technology)
      : [...current, technology])
    setPage(1)
  }

  function applyToJob(jobId) {
    setAppliedIds(current => new Set(current).add(jobId))
  }

  return {
    search,
    onSearchChange: value => updateFilter(setSearch, value),
    location,
    onLocationChange: value => updateFilter(setLocation, value),
    locations,
    experience,
    onExperienceChange: value => updateFilter(setExperience, value),
    experienceLevels,
    technologies: allTechnologies,
    selectedTechnologies: technologies,
    onTechnologyToggle: toggleTechnology,
    resultsCount: filteredJobs.length,
    visibleJobs,
    appliedIds,
    onApply: applyToJob,
    selectedJob,
    isSelectedJobApplied: selectedJob ? appliedIds.has(selectedJob.id) : false,
    totalPages,
    currentPage,
    onPageChange: setPage,
  }
}

export default useJobSearch
