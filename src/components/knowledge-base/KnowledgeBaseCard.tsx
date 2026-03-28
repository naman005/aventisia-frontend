import React, { useState } from 'react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { KnowledgeBase } from '../../types';

interface KnowledgeBaseCardProps {
  item: KnowledgeBase;
  onDelete: (id: string) => void;
}

const KnowledgeBaseCard: React.FC<KnowledgeBaseCardProps> = ({ item, onDelete }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between min-h-[180px] hover:shadow-sm transition-shadow relative">
      {/* Card Header */}
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-gray-400 hover:text-gray-600 p-0.5 rounded transition-colors"
            aria-label="Options"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setMenuOpen(false)}
              />
              {/* Dropdown */}
              <div className="absolute right-0 top-6 z-20 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-36 overflow-hidden">
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  <Pencil size={14} className="text-gray-400" />
                  Edit
                </button>
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(item.id);
                  }}
                >
                  <Trash2 size={14} className="text-red-400" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 mt-2 leading-relaxed line-clamp-3 flex-1">
        {item.description}
      </p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Created On: <span className="font-semibold text-gray-600">{item.createdOn}</span>
        </p>
      </div>
    </div>
  );
};

export default KnowledgeBaseCard;
