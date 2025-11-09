'use client';

import { useEffect, useMemo, useState, useDeferredValue } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiImage, FiDollarSign } from 'react-icons/fi';
import { Example } from '@/lib/types';
import Image from 'next/image';
import { Skeleton } from '@/components/Skeleton';
import { Modal } from '@/components/Modal';
import { useToast } from '@/components/Toast';

export default function ExamplesPage() {
  const [examples, setExamples] = useState<Example[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedExample, setSelectedExample] = useState<Example | null>(null);
  const deferredSearch = useDeferredValue(searchTerm);
  const router = useRouter();
  const { showToast } = useToast();

  useEffect(() => {
    fetchExamples();
  }, []);

  const fetchExamples = async () => {
    try {
      const response = await axios.get('/api/examples');
      setExamples(response.data.examples || []);
    } catch (error) {
      console.error('Error fetching examples:', error);
      showToast('Failed to load examples', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (example: Example) => {
    setSelectedExample(example);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedExample) return;

    try {
      await axios.delete(`/api/examples/${selectedExample.id}`);
      setExamples(examples.filter((ex) => ex.id !== selectedExample.id));
      showToast('Example deleted successfully', 'success');
      setDeleteModalOpen(false);
      setSelectedExample(null);
    } catch (error) {
      console.error('Error deleting example:', error);
      showToast('Failed to delete example', 'error');
    }
  };

  const filteredExamples = useMemo(() => {
    const q = deferredSearch.toLowerCase();
    const list = q
      ? examples.filter((example) => example.title.toLowerCase().includes(q) || example.slug.toLowerCase().includes(q))
      : examples;
    return list.slice(0, 24);
  }, [examples, deferredSearch]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <Skeleton className="h-48 w-full" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Examples</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your marketing examples • Total: <span className="font-semibold text-slate-900 dark:text-slate-100">{examples.length}</span> examples
          </p>
        </div>
        <button
          onClick={() => router.push('/dashboard/examples/new')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus size={20} />
          <span>New Example</span>
        </button>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-500" size={20} />
          <input
            type="text"
            placeholder="Search examples..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 pr-4"
          />
        </div>
      </div>

      {/* Examples Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExamples.length === 0 ? (
          <div className="col-span-full card p-12 text-center">
            <FiImage className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
            <p className="text-slate-500 dark:text-slate-400">No examples found. Create your first example!</p>
          </div>
        ) : (
          filteredExamples.map((example) => (
            <div key={example.id} className="card card-hover overflow-hidden group">
              <div className="h-48 bg-slate-100 dark:bg-slate-700 overflow-hidden relative">
                <Image
                  src={example.imageUrl || 'https://via.placeholder.com/800x600?text=No+Image'}
                  alt={example.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {example.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{example.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                    <FiDollarSign size={16} />
                    <span className="text-sm font-semibold">{example.monthlyRevenue.toLocaleString()}/mo</span>
                  </div>
                </div>
                {example.categories && example.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {example.categories.map((category) => (
                      <span
                        key={category.id}
                        className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs rounded-full border border-slate-200 dark:border-slate-600"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/dashboard/examples/${example.id}`);
                    }}
                    className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <FiEdit size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(example);
                    }}
                    className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => router.push('/dashboard/examples/new')}
        className="fixed bottom-8 right-8 h-14 w-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transform transition-all duration-200 z-40 lg:hidden"
        title="Add New Example"
      >
        <FiPlus size={24} />
      </button>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedExample(null);
        }}
        title="Delete Example"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400">
            Are you sure you want to delete <strong>{selectedExample?.title}</strong>? This action cannot be undone.
          </p>
          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={() => {
                setDeleteModalOpen(false);
                setSelectedExample(null);
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button onClick={confirmDelete} className="btn-primary bg-red-600 hover:bg-red-700 from-red-600 to-red-700">
              Delete Example
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
