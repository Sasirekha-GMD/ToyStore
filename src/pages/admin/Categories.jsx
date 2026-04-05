import React, { useState, useRef, useEffect } from 'react';
import { Plus, Edit2, Trash2, Package, ChevronDown } from 'lucide-react';
import { categories as initialCats } from '../../data/admin/products.js';
import { StatusBadge, SectionHeader, ConfirmModal } from '../../components/admin/ui/index.jsx';

function FilterDropdown({ value, options, onChange, width = 'w-full' }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className={`relative ${width}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm bg-white transition-all
        ${
          open
            ? 'border-orange-400 ring-2 ring-orange-100 text-orange-600'
            : 'border-gray-200 text-gray-600 hover:border-orange-300'
        }`}
      >
        <span>{value}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? 'rotate-180 text-orange-500' : 'text-gray-400'
          }`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-full overflow-hidden rounded-xl border border-orange-100 bg-white shadow-lg z-50">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`w-full px-4 py-2.5 text-left text-sm transition-all ${
                value === option
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Categories() {
  const [cats, setCats] = useState(initialCats);
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    icon: '',
    description: '',
    ageRange: '',
    active: true
  });
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSubmit = () => {
    if (!form.name.trim()) return;

    if (editId) {
      setCats((prev) => prev.map((c) => (c.id === editId ? { ...c, ...form } : c)));
      showToast('Category updated!');
    } else {
      setCats((prev) => [
        ...prev,
        { ...form, id: `C00${prev.length + 1}`, products: 0 }
      ]);
      showToast('Category added!');
    }

    setShowAdd(false);
    setEditId(null);
    setForm({
      name: '',
      icon: '',
      description: '',
      ageRange: '',
      active: true
    });
  };

  const openEdit = (c) => {
    setForm({
      name: c.name,
      icon: c.icon,
      description: c.description,
      ageRange: c.ageRange,
      active: c.active
    });
    setEditId(c.id);
    setShowAdd(true);
  };

  return (
    <div className="p-4 sm:p-6 page-enter">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-xl animate-slide-up">
          {toast}
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          setCats((p) => p.filter((c) => c.id !== deleteId));
          setDeleteId(null);
          showToast('Category deleted');
        }}
        title="Delete Category?"
        description="All products in this category will need to be reassigned."
      />

      <SectionHeader
        title="Categories"
        subtitle={`${cats.length} categories configured`}
        action={
          <button
            className="btn-primary"
            onClick={() => {
              setShowAdd(true);
              setEditId(null);
              setForm({
                name: '',
                icon: '',
                description: '',
                ageRange: '',
                active: true
              });
            }}
          >
            <Plus size={16} /> Add Category
          </button>
        }
      />

      {showAdd && (
        <div className="card p-5 mb-6 border-2 border-brand-200 animate-slide-up">
          <h3 className="font-semibold text-gray-800 mb-4">
            {editId ? 'Edit Category' : 'New Category'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Category Name *</label>
              <input
                className="input"
                placeholder="e.g. Outdoor Toys"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>

            <div>
              <label className="label">Emoji Icon</label>
              <input
                className="input"
                placeholder="e.g. 🏕️"
                value={form.icon}
                onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <input
                className="input"
                placeholder="Brief description"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>

            <div>
              <label className="label">Age Range</label>
              <input
                className="input"
                placeholder="e.g. 5–12 yrs"
                value={form.ageRange}
                onChange={(e) => setForm((f) => ({ ...f, ageRange: e.target.value }))}
              />
            </div>

            <div>
              <label className="label">Status</label>
              <FilterDropdown
                value={form.active ? 'Active' : 'Inactive'}
                options={['Active', 'Inactive']}
                onChange={(value) =>
                  setForm((f) => ({
                    ...f,
                    active: value === 'Active'
                  }))
                }
                width="w-full"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button className="btn-primary" onClick={handleSubmit}>
              {editId ? 'Save Changes' : 'Add Category'}
            </button>
            <button
              className="btn-outline"
              onClick={() => {
                setShowAdd(false);
                setEditId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cats.map((c) => (
          <div key={c.id} className="card-hover p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-brand-100">
                  {c.icon}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{c.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{c.ageRange}</p>
                </div>
              </div>
              <StatusBadge status={c.active ? 'Active' : 'Inactive'} />
            </div>

            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              {c.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Package size={14} className="text-brand-400" />
                <span>{c.products} products</span>
              </div>

              <div className="flex gap-1.5">
                <button className="btn-ghost p-2 rounded-lg" onClick={() => openEdit(c)}>
                  <Edit2 size={14} className="text-blue-500" />
                </button>
                <button className="btn-danger p-2 rounded-lg" onClick={() => setDeleteId(c.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}