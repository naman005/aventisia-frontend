import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { CreateKnowledgeBaseFormData } from '../../types';
import { vectorStoreOptions, llmEmbeddingModelOptions } from '../../data/mockData';

interface CreateKnowledgeBaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: CreateKnowledgeBaseFormData) => void;
}

interface SelectFieldProps {
  label: string;
  required?: boolean;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}

const SelectField: React.FC<SelectFieldProps> = ({ label, required, value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div className="relative" ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:border-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5] transition-colors"
        >
          <span className={value ? 'text-gray-800' : 'text-gray-400'}>{value || 'Select...'}</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>
        {open && (
          <div className="absolute top-full mt-1 left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => { onChange(opt); setOpen(false); }}
                className={`w-full px-3 py-2 text-sm text-left hover:bg-indigo-50 transition-colors ${
                  opt === value ? 'text-[#4F46E5] font-medium bg-indigo-50' : 'text-gray-700'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const CreateKnowledgeBaseModal: React.FC<CreateKnowledgeBaseModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [formData, setFormData] = useState<CreateKnowledgeBaseFormData>({
    name: '',
    description: '',
    vectorStore: vectorStoreOptions[0],
    llmEmbeddingModel: llmEmbeddingModelOptions[0],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CreateKnowledgeBaseFormData, string>>>({});

  // Reset form when closed
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: '',
        description: '',
        vectorStore: vectorStoreOptions[0],
        llmEmbeddingModel: llmEmbeddingModelOptions[0],
      });
      setErrors({});
    }
  }, [isOpen]);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.vectorStore) newErrors.vectorStore = 'Vector Store is required';
    if (!formData.llmEmbeddingModel) newErrors.llmEmbeddingModel = 'LLM Embedding Model is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onCreate(formData);
    }
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer panel — full screen on mobile, right-side drawer on sm+ */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:max-w-md bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Create New Knowledge Base</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 rounded mt-0.5"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Body */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-y-auto">
          <div className="flex flex-col gap-5 p-6">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                Name (Cannot be edited later)
                <span className="text-red-500 ml-0.5">*</span>
              </label>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className={`border rounded-md px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 transition-colors ${
                  errors.name
                    ? 'border-red-400 focus:ring-red-400 focus:border-red-400'
                    : 'border-gray-300 focus:ring-[#4F46E5] focus:border-[#4F46E5]'
                }`}
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                placeholder="Description"
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors resize-none"
              />
            </div>

            {/* Vector Store */}
            <SelectField
              label="Vector Store"
              required
              value={formData.vectorStore}
              options={vectorStoreOptions}
              onChange={(val) => setFormData((prev) => ({ ...prev, vectorStore: val }))}
            />
            {errors.vectorStore && (
              <p className="text-xs text-red-500 -mt-4">{errors.vectorStore}</p>
            )}

            {/* LLM Embedding Model */}
            <SelectField
              label="LLM Embedding Model"
              required
              value={formData.llmEmbeddingModel}
              options={llmEmbeddingModelOptions}
              onChange={(val) => setFormData((prev) => ({ ...prev, llmEmbeddingModel: val }))}
            />
            {errors.llmEmbeddingModel && (
              <p className="text-xs text-red-500 -mt-4">{errors.llmEmbeddingModel}</p>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="mt-auto p-6 border-t border-gray-100">
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium px-6 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2"
              >
                Create
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateKnowledgeBaseModal;
