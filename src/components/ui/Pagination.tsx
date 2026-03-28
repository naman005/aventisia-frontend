import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronDown } from 'lucide-react';

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  totalPages: number;
  rowsPerPage: number;
  rowsPerPageOptions: number[];
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rows: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  currentPage,
  totalPages,
  rowsPerPage,
  rowsPerPageOptions,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const iconBtnClass =
    'w-7 h-7 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 px-1 py-3 border-t border-gray-200 bg-white mt-auto">
      {/* Left: Row count */}
      <span className="text-sm text-gray-600 font-medium">
        {totalItems} rows
      </span>

      {/* Right: Controls */}
      <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
        {/* Rows per page */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-xs sm:text-sm text-gray-500 hidden sm:inline">Rows per page</span>
          <span className="text-xs text-gray-500 sm:hidden">Rows:</span>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((v) => !v)}
              className="flex items-center gap-1 sm:gap-1.5 border border-gray-200 rounded px-2 sm:px-2.5 py-1 text-sm text-gray-700 bg-white hover:bg-gray-50 transition-colors min-w-[44px] sm:min-w-[52px] justify-between"
            >
              <span>{rowsPerPage}</span>
              <ChevronDown size={12} className="text-gray-400" />
            </button>
            {dropdownOpen && (
              <div className="absolute bottom-full mb-1 right-0 bg-white border border-gray-200 rounded shadow-lg z-20 overflow-hidden">
                {rowsPerPageOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      onRowsPerPageChange(opt);
                      setDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 text-sm text-left hover:bg-gray-50 transition-colors ${
                      opt === rowsPerPage ? 'text-[#4F46E5] font-semibold bg-indigo-50' : 'text-gray-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Page info */}
        <span className="text-xs sm:text-sm text-gray-600">
          page {currentPage} of {totalPages}
        </span>

        {/* Navigation buttons */}
        <div className="flex items-center gap-1">
          <button
            className={iconBtnClass}
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
            aria-label="First page"
          >
            <ChevronsLeft size={13} />
          </button>
          <button
            className={iconBtnClass}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={13} />
          </button>
          <button
            className={iconBtnClass}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={13} />
          </button>
          <button
            className={iconBtnClass}
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages}
            aria-label="Last page"
          >
            <ChevronsRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
