import { useState } from 'react';
import { KnowledgeBase, CreateKnowledgeBaseFormData } from '../types';
import { knowledgeBases as initialData } from '../data/mockData';

const ROWS_PER_PAGE_OPTIONS = [5, 10, 20, 50];

export function useKnowledgeBase() {
  const [items, setItems] = useState<KnowledgeBase[]>(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginatedItems = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleCreate = (data: CreateKnowledgeBaseFormData) => {
    const newItem: KnowledgeBase = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      createdOn: new Date().toLocaleDateString('en-GB'),
    };
    setItems((prev) => [newItem, ...prev]);
    setIsModalOpen(false);
    setCurrentPage(1);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRowsPerPageChange = (rows: number) => {
    setRowsPerPage(rows);
    setCurrentPage(1);
  };

  return {
    items: paginatedItems,
    totalItems: filtered.length,
    searchQuery,
    currentPage,
    totalPages,
    rowsPerPage,
    rowsPerPageOptions: ROWS_PER_PAGE_OPTIONS,
    isModalOpen,
    setIsModalOpen,
    handleCreate,
    handleDelete,
    handleSearch,
    handlePageChange,
    handleRowsPerPageChange,
  };
}
