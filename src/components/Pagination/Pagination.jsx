import { useApp } from '../../context/AppContext';
import './Pagination.css';

export default function Pagination({ totalPages }) {
  const { page, goToPage } = useApp();

  function getPageNumbers() {
    const delta = 2;
    const pages = [];
    for (
      let i = Math.max(1, page - delta);
      i <= Math.min(totalPages, page + delta);
      i++
    ) {
      pages.push(i);
    }
    return pages;
  }

  const pageNumbers = getPageNumbers();
  const showStartEllipsis = pageNumbers[0] > 2;
  const showEndEllipsis = pageNumbers[pageNumbers.length - 1] < totalPages - 1;

  return (
    <nav className="pagination" aria-label="Pagination navigation">
      <button
        className="page-btn page-btn--nav"
        onClick={() => goToPage(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {pageNumbers[0] > 1 && (
        <button className="page-btn" onClick={() => goToPage(1)} aria-label="Page 1">
          1
        </button>
      )}

      {showStartEllipsis && <span className="page-ellipsis" aria-hidden="true">…</span>}

      {pageNumbers.map(n => (
        <button
          key={n}
          className={`page-btn${n === page ? ' page-btn--active' : ''}`}
          onClick={() => goToPage(n)}
          aria-label={`Page ${n}`}
          aria-current={n === page ? 'page' : undefined}
        >
          {n}
        </button>
      ))}

      {showEndEllipsis && <span className="page-ellipsis" aria-hidden="true">…</span>}

      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <button className="page-btn" onClick={() => goToPage(totalPages)} aria-label={`Page ${totalPages}`}>
          {totalPages}
        </button>
      )}

      <button
        className="page-btn page-btn--nav"
        onClick={() => goToPage(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  );
}
