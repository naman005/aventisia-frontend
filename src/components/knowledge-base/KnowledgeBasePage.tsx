import React from 'react';
import { Search, Plus } from 'lucide-react';
import { useKnowledgeBase } from '../../hooks/useKnowledgeBase';
import KnowledgeBaseGrid from './KnowledgeBaseGrid';
import CreateKnowledgeBaseModal from './CreateKnowledgeBaseModal';
import Pagination from '../ui/Pagination';

const KnowledgeBasePage: React.FC = () => {
  const {
    items,
    totalItems,
    searchQuery,
    currentPage,
    totalPages,
    rowsPerPage,
    rowsPerPageOptions,
    isModalOpen,
    setIsModalOpen,
    handleCreate,
    handleDelete,
    handleSearch,
    handlePageChange,
    handleRowsPerPageChange,
  } = useKnowledgeBase();

  return (
    <>
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Page header — stacks on mobile */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-5 flex-shrink-0">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
            Knowledge Base
          </h1>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search input */}
            <div className="relative flex-1 sm:flex-none">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full sm:w-44 lg:w-52 pl-8 pr-3 py-2 border border-gray-200 rounded-md text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
              />
            </div>

            {/* Create New button — full label on sm+, icon-only on xs */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium px-3 sm:px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2 flex-shrink-0"
              aria-label="Create New"
            >
              <Plus size={15} />
              <span className="hidden xs:inline sm:inline">Create New</span>
            </button>
          </div>
        </div>

        {/* Cards area — scrollable */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-2">
          <KnowledgeBaseGrid items={items} onDelete={handleDelete} />
        </div>

        {/* Pagination — pinned to bottom */}
        <div className="px-4 sm:px-6 flex-shrink-0">
          <Pagination
            totalItems={totalItems}
            currentPage={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={rowsPerPageOptions}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </div>
      </div>

      {/* Modal / Drawer */}
      <CreateKnowledgeBaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
};

export default KnowledgeBasePage;
