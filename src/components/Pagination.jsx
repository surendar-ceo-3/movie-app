export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= Math.min(5, totalPages); i++) {
      pages.push(i);
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-white rounded-lg shadow hover:bg-purple-600 hover:text-white transition disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-gray-700"
      >
        ← Prev
      </button>
      
      {getPageNumbers().map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg transition ${
            currentPage === page
              ? 'bg-purple-600 text-white shadow-lg'
              : 'bg-white shadow hover:bg-purple-600 hover:text-white'
          }`}
        >
          {page}
        </button>
      ))}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-white rounded-lg shadow hover:bg-purple-600 hover:text-white transition disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-gray-700"
      >
        Next →
      </button>
    </div>
  );
}