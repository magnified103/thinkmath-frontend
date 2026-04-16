import React from 'react';
import { useIntl } from "react-intl";

type PaginationProps = {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
};

function Pagination({ currentPage, setCurrentPage, totalPages }: PaginationProps) {
  const intl = useIntl();

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setCurrentPage(page);
    }
  };

  return totalPages > 1 && (
    <div className="flex items-center gap-2 rounded-3xl border border-b-white bg-[#2EC5FE] px-5 py-1.5 font-bold text-white shadow-md">
      {currentPage > 1 && (
        <button
          type="button"
          className="rounded-full p-1 text-white hover:opacity-70"
          onClick={() => handlePageChange(currentPage - 1)}
        >
          {'<'}
        </button>
      )}
      <span>
        {`${intl.formatMessage({ id: 'common.text.page' })} ${currentPage}/${totalPages}`}
      </span>

      {currentPage < totalPages && (
        <button
          type="button"
          className="rounded-full p-1 text-white hover:opacity-70"
          onClick={() => handlePageChange(currentPage + 1)}
        >
          {'>'}
        </button>
      )}
    </div>
  );
}

export { Pagination };
