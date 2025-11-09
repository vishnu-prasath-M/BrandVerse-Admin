'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiTag, FiFileText } from 'react-icons/fi';
import { Category } from '@/lib/types';
import { SkeletonTable, Skeleton } from '@/components/Skeleton';
import { Modal } from '@/components/Modal';
import { useToast } from '@/components/Toast';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const router = useRouter();
  const { showToast } = useToast();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/categories');
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      showToast('Failed to load categories', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (category: Category) => {
    setSelectedCategory(category);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedCategory) return;

    try {
      await axios.delete(`/api/categories/${selectedCategory.id}`);
      setCategories(categories.filter((c) => c.id !== selectedCategory.id));
      showToast('Category deleted successfully', 'success');
      setDeleteModalOpen(false);
      setSelectedCategory(null);
    } catch (error) {
      console.error('Error deleting category:', error);
      showToast('Failed to delete category', 'error');
    }
  };

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (index: number) => {
    const colors = [
      'from-blue-500 to-indigo-600',
      'from-purple-500 to-pink-600',
      'from-emerald-500 to-teal-600',
      'from-amber-500 to-orange-600',
      'from-red-500 to-rose-600',
      'from-cyan-500 to-blue-600',
    ];
    return colors[index % colors.length];
  };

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
        <SkeletonTable />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Categories</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your content categories • Total: <span className="font-semibold text-slate-900 dark:text-slate-100">{categories.length}</span> categories
          </p>
        </div>
        <button
          onClick={() => router.push('/dashboard/categories/new')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus size={20} />
          <span>New Category</span>
        </button>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-500" size={20} />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 pr-4"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.length === 0 ? (
          <div className="col-span-full card p-12 text-center">
            <FiTag className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
            <p className="text-slate-500 dark:text-slate-400">No categories found. Create your first category!</p>
          </div>
        ) : (
          filteredCategories.map((category, index) => (
            <div
              key={category.id}
              className="card card-hover p-6 group cursor-pointer"
              onClick={() => router.push(`/dashboard/categories/${category.id}`)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${getCategoryColor(index)} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <FiTag className="text-white" size={24} />
                </div>
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                  {category._count?.examples || 0} examples
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">/{category.slug}</p>
              <div
                className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-200 dark:border-slate-700"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => router.push(`/dashboard/categories/${category.id}`)}
                  className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                  title="Edit"
                >
                  <FiEdit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(category)}
                  className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title="Delete"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedCategory(null);
        }}
        title="Delete Category"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400">
            Are you sure you want to delete <strong>{selectedCategory?.name}</strong>? This action cannot be undone.
          </p>
          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={() => {
                setDeleteModalOpen(false);
                setSelectedCategory(null);
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button onClick={confirmDelete} className="btn-primary bg-red-600 hover:bg-red-700 from-red-600 to-red-700">
              Delete Category
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
