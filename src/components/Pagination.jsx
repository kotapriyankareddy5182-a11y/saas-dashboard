function Pagination({ total, current, setPage }) {
  if (total <= 1) return null;

  const pages = [];

  for (let i = 1; i <= total; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((page) => (
        <button
          key={page}
          className={current === page ? "active" : ""}
          onClick={() => setPage(page)}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
