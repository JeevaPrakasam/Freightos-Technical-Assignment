import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="pagination">
      <button
        className="page-btn"
        disabled={page === 1}
        onClick={() => setPage((prev) => prev - 1)}
      >
        <FaArrowLeft />
      </button>

      <span className="page-info">
        Page {page} of {totalPages}
      </span>

      <button
        className="page-btn"
        disabled={page === totalPages}
        onClick={() => setPage((prev) => prev + 1)}
      >
        <FaArrowRight />
      </button>
    </div>
  );
}