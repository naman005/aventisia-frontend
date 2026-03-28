import React from 'react';
import { BookOpen } from 'lucide-react';
import { KnowledgeBase } from '../../types';
import KnowledgeBaseCard from './KnowledgeBaseCard';

interface KnowledgeBaseGridProps {
  items: KnowledgeBase[];
  onDelete: (id: string) => void;
}

const EmptyState: React.FC = () => (
  <div className="flex flex-col items-center justify-center flex-1 py-24 text-center">
    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <BookOpen size={36} className="text-gray-300" />
    </div>
    <p className="text-gray-400 text-sm">No Knowledge Bases Found</p>
  </div>
);

const KnowledgeBaseGrid: React.FC<KnowledgeBaseGridProps> = ({ items, onDelete }) => {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
      {items.map((item) => (
        <KnowledgeBaseCard key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default KnowledgeBaseGrid;
