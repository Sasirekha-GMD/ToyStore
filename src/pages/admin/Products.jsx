import React, { useState, useRef, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, ChevronDown } from 'lucide-react';
import { products as initialProducts } from '../../data/admin/products.js';
import {
  StatusBadge,
  StarRating,
  SearchBar,
  SectionHeader,
  ConfirmModal
} from '../../components/admin/ui/index.jsx';

function FilterDropdown({ value, options, onChange, width = 'w-48', name, placeholder }) {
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
        className={`w-full flex items-center justify-between text-sm border rounded-xl px-4 py-2.5 bg-white transition-all
        ${open
            ? 'border-orange-400 ring-2 ring-orange-100 text-orange-600'
            : 'border-gray-200 text-gray-600 hover:border-orange-300'
          }`}
      >
        <span className={`truncate ${value ? '' : 'text-gray-400'}`}>
          {value || placeholder || 'Select'}
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? 'rotate-180 text-orange-500' : 'text-gray-400'
            }`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white border border-orange-100 rounded-xl shadow-lg z-50 overflow-hidden">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                if (name) {
                  onChange({
                    target: {
                      name,
                      value: option,
                    },
                  });
                } else {
                  onChange(option);
                }
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-all
              ${value === option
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

const emptyProduct = {
  id: '',
  name: '',
  category: 'Soft Toys',
  price: '',
  stock: '',
  rating: '',
  reviews: '',
  status: 'Active',
  image: '',
  sold: 0,
};

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [deleteId, setDeleteId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const [showEditModal, setShowEditModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState(emptyProduct);

  const toast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const statuses = ['All', 'Active', 'Out of Stock'];

  const productCategoryOptions = ['Soft Toys', 'Educational Toys', 'Electronic Toys'];
  const productStatusOptions = ['Active', 'Out of Stock'];

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'All' || p.category === filterCat;
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  const handleDelete = () => {
    setProducts((prev) => prev.filter((p) => p.id !== deleteId));
    setShowModal(false);
    setDeleteId(null);
    toast('Product deleted successfully');
  };

  const getStockBadge = (stock) => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 8) return 'Low Stock';
    return 'In Stock';
  };

  const handleEditClick = (product) => {
    setEditProduct({
      ...product,
      price: Number(product.price),
      stock: Number(product.stock),
      rating: Number(product.rating),
      reviews: Number(product.reviews),
      sold: Number(product.sold || 0),
    });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditProduct((prev) => ({
      ...prev,
      [name]:
        ['price', 'stock', 'rating', 'reviews', 'sold'].includes(name)
          ? Number(value)
          : value,
    }));
  };

  const handleEditSave = () => {
    if (!editProduct.name.trim() || !editProduct.image.trim()) {
      toast('Please fill all required fields');
      return;
    }

    setProducts((prev) =>
      prev.map((p) => (p.id === editProduct.id ? editProduct : p))
    );
    setShowEditModal(false);
    setEditProduct(null);
    toast('Product updated successfully');
  };

  const handleAddChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({
      ...prev,
      [name]:
        ['price', 'stock', 'rating', 'reviews', 'sold'].includes(name)
          ? value === '' ? '' : Number(value)
          : value,
    }));
  };

  const generateProductId = () => {
    const count = products.length + 1;
    return `P${String(count).padStart(3, '0')}`;
  };

  const handleAddProduct = () => {
    if (
      !newProduct.name.trim() ||
      !newProduct.image.trim() ||
      newProduct.price === '' ||
      newProduct.stock === '' ||
      newProduct.rating === '' ||
      newProduct.reviews === ''
    ) {
      toast('Please fill all required fields');
      return;
    }

    const productToAdd = {
      ...newProduct,
      id: generateProductId(),
      sold: Number(newProduct.sold || 0),
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      rating: Number(newProduct.rating),
      reviews: Number(newProduct.reviews),
    };

    setProducts((prev) => [productToAdd, ...prev]);
    setShowAddModal(false);
    setNewProduct(emptyProduct);
    toast('Product added successfully');
  };

  return (
    <div className="p-4 sm:p-6 page-enter">
      {showModal && (
        <ConfirmModal
          open={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={handleDelete}
          title="Delete Product?"
          description="This action cannot be undone. The product will be permanently removed."
        />
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-3xl shadow-2xl flex flex-col">            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Add Product</h2>
              <p className="text-sm text-gray-400 mt-1">
                Create a new product here
              </p>
            </div>
            <button
              onClick={() => {
                setShowAddModal(false);
                setNewProduct(emptyProduct);
              }}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
            >
              <X size={18} />
            </button>
          </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">              <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                value={newProduct.name}
                onChange={handleAddChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                placeholder="Enter product name"
              />
            </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Category
                </label>
                <FilterDropdown
                  name="category"
                  value={newProduct.category}
                  options={productCategoryOptions}
                  onChange={handleAddChange}
                  width="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  value={newProduct.price}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Enter price"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={newProduct.stock}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Enter stock"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Rating
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  name="rating"
                  value={newProduct.rating}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Enter rating"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Reviews
                </label>
                <input
                  type="number"
                  name="reviews"
                  value={newProduct.reviews}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Enter reviews count"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Status
                </label>
                <FilterDropdown
                  name="status"
                  value={newProduct.status}
                  options={productStatusOptions}
                  onChange={handleAddChange}
                  width="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Sold
                </label>
                <input
                  type="number"
                  name="sold"
                  value={newProduct.sold}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Enter sold count"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Image URL
                </label>
                <input
                  type="text"
                  name="image"
                  value={newProduct.image}
                  onChange={handleAddChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                  placeholder="Paste image URL"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewProduct(emptyProduct);
                }}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editProduct && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Edit Product</h2>
                <p className="text-sm text-gray-400 mt-1">
                  Update product details here
                </p>
              </div>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditProduct(null);
                }}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Product Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={editProduct.name}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Category
                </label>
                <FilterDropdown
                  name="category"
                  value={editProduct.category}
                  options={productCategoryOptions}
                  onChange={handleEditChange}
                  width="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  value={editProduct.price}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={editProduct.stock}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Rating
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  name="rating"
                  value={editProduct.rating}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Reviews
                </label>
                <input
                  type="number"
                  name="reviews"
                  value={editProduct.reviews}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Status
                </label>
                <FilterDropdown
                  name="status"
                  value={editProduct.status}
                  options={productStatusOptions}
                  onChange={handleEditChange}
                  width="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Image URL
                </label>
                <input
                  type="text"
                  name="image"
                  value={editProduct.image}
                  onChange={handleEditChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-orange-400"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditProduct(null);
                }}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSave}
                className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-xl animate-slide-up">
          {toastMsg}
        </div>
      )}

      <SectionHeader
        title="Products"
        subtitle={`${filtered.length} products found`}
        action={
          <button
            className="btn-primary"
            onClick={() => {
              setShowAddModal(true);
              setNewProduct(emptyProduct);
            }}
          >
            <Plus size={16} /> Add Product
          </button>
        }
      />

      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search products…"
        />

        <FilterDropdown
          value={filterCat}
          options={categories}
          onChange={setFilterCat}
          width="w-52"
        />

        <FilterDropdown
          value={filterStatus}
          options={statuses}
          onChange={setFilterStatus}
          width="w-44"
        />

        <div className="flex gap-2 ml-auto">
          <span className="badge badge-green">
            {products.filter((p) => p.status === 'Active').length} Active
          </span>
          <span className="badge badge-red">
            {products.filter((p) => p.status === 'Out of Stock').length} Out of Stock
          </span>
          <span className="badge badge-orange">
            {products.filter((p) => p.stock > 0 && p.stock <= 8).length} Low Stock
          </span>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/70">
              <tr>
                {['Product', 'Category', 'Price', 'Stock', 'Rating', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="table-th whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => (
                <tr key={p.id} className="table-row">
                  <td className="table-td">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-11 h-11 rounded-xl object-cover bg-orange-50 flex-none"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.id}</p>
                      </div>
                    </div>
                  </td>

                  <td className="table-td">
                    <span className="badge badge-orange">
                      {p.category.replace(' Toys', '')}
                    </span>
                  </td>

                  <td className="table-td font-semibold text-gray-900">
                    ₹{Number(p.price).toLocaleString('en-IN')}
                  </td>

                  <td className="table-td">
                    <div className="flex flex-col gap-1">
                      <StatusBadge status={getStockBadge(p.stock)} />
                      <span className="text-xs text-gray-400">{p.stock} units</span>
                    </div>
                  </td>

                  <td className="table-td">
                    <StarRating rating={p.rating} />
                  </td>

                  <td className="table-td">
                    <StatusBadge status={p.status} />
                  </td>

                  <td className="table-td">
                    <div className="flex gap-1.5">
                      <button
                        className="btn-ghost p-2 rounded-lg"
                        onClick={() => handleEditClick(p)}
                        title="Edit"
                      >
                        <Edit2 size={15} className="text-blue-500" />
                      </button>

                      <button
                        className="btn-danger p-2 rounded-lg"
                        onClick={() => {
                          setDeleteId(p.id);
                          setShowModal(true);
                        }}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-4xl mb-3">📦</p>
              <p className="text-gray-500">No products match your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}