export default function Pagination({
  totalPages,
  currentPage,
  setCurrentPage,
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <div className="p-2">
      <div className="max-w-lg mx-auto p-4 flex flex-wrap gap-3 items-center justify-between ">
        <button
          disabled={currentPage == 1}
          className="bg-blue-700 text-white rounded-lg px-2 py-1 cursor-pointer disabled:opacity-40"
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Prev
        </button>
        {pages.map((page) => (
          <button
            key={page}
            className={`cursor-pointer ${currentPage == page ? "text-blue-700 font-semibold text-lg" : ""}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
        <button
          disabled={currentPage == totalPages}
          className={`bg-blue-700 text-white rounded-lg px-2 py-1 cursor-pointer disabled:opacity-40`}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          next
        </button>
      </div>
    </div>
  );
}
