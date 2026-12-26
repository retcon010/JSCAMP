// Solo muestra controles cuando los resultados ocupan más de una página.
function Pagination({ totalPages, currentPage, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Paginación de resultados">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(pageNumber => (
        <button
          key={pageNumber}
          type="button"
          className={pageNumber === currentPage ? 'active' : ''}
          aria-label={`Página ${pageNumber}`}
          aria-current={pageNumber === currentPage ? 'page' : undefined}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
    </nav>
  )
}

export default Pagination
