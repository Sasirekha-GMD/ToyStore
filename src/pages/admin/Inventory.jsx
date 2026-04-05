import React, { useState } from 'react';
import { Plus, Minus, Edit3, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { products as initialProducts } from '../../data/admin/products.js';
import { SectionHeader } from '../../components/admin/ui/index.jsx';

export default function Inventory() {
  const [inventory, setInventory] = useState(initialProducts.map((p) => ({ ...p })));
  const [toast, setToast] = useState('');
  const [pendingRestock, setPendingRestock] = useState({});

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handlePendingQty = (id, delta) => {
    setPendingRestock((prev) => {
      const currentValue = Number(prev[id] || 0);
      const newValue = Math.max(0, currentValue + delta);

      return {
        ...prev,
        [id]: newValue,
      };
    });
  };

  const applyRestock = (id) => {
    const qty = Number(pendingRestock[id] || 0);

    if (qty <= 0) {
      showToast('First click plus button');
      return;
    }

    let updatedProductName = 'Item';

    setInventory((prev) => {
      const updatedList = prev.map((p) => {
        if (p.id !== id) return p;

        const newStock = p.stock + qty;
        const newStatus = newStock === 0 ? 'Out of Stock' : 'Active';
        updatedProductName = p.name;

        return { ...p, stock: newStock, status: newStatus };
      });

      const productIndex = updatedList.findIndex((p) => p.id === id);
      if (productIndex === -1) return updatedList;

      const updatedProduct = updatedList[productIndex];
      const remainingProducts = updatedList.filter((p) => p.id !== id);

      return [...remainingProducts, updatedProduct];
    });

    showToast(`${updatedProductName} restocked (+${qty})`);

    setPendingRestock((prev) => ({
      ...prev,
      [id]: 0,
    }));
  };

  const inStock = inventory.filter((p) => p.stock > 8);
  const lowStock = inventory.filter((p) => p.stock > 0 && p.stock <= 8);
  const outOfStock = inventory.filter((p) => p.stock === 0);

  const Section = ({ icon, title, color, items, bgColor }) => (
    <div className="card overflow-hidden">
      <div className={`flex items-center gap-3 px-5 py-4 border-b border-gray-100 ${bgColor}`}>
        <span className={color}>{icon}</span>
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <span
          className="ml-auto badge"
          style={{ background: 'rgba(255,255,255,0.7)' }}
        >
          {items.length} items
        </span>
      </div>

      <div className="divide-y divide-gray-50">
        {items.map((p) => (
          <div
            key={p.id}
            className="flex flex-col lg:flex-row lg:items-center gap-3 px-5 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <img
                src={p.image}
                alt={p.name}
                className="w-11 h-11 rounded-xl object-cover bg-orange-50 flex-none"
              />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{p.name}</p>
                <p className="text-xs text-gray-400">
                  {p.category} · {p.id}
                </p>
              </div>
            </div>

            {/* Actual stock */}
            <div className="flex items-center gap-2 w-full sm:w-40">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${p.stock === 0
                      ? 'bg-red-400'
                      : p.stock <= 8
                        ? 'bg-orange-400'
                        : 'bg-emerald-400'
                    }`}
                  style={{ width: `${Math.min(100, (p.stock / 150) * 100)}%` }}
                />
              </div>

              <span
                className={`text-xs font-bold w-8 text-right ${p.stock === 0
                    ? 'text-red-500'
                    : p.stock <= 8
                      ? 'text-orange-500'
                      : 'text-emerald-600'
                  }`}
              >
                {p.stock}
              </span>
            </div>

            {/* Pending restock controls */}
            <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => handlePendingQty(p.id, -1)}
                disabled={(pendingRestock[p.id] || 0) === 0}
                className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-red-50 hover:text-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Minus size={13} />
              </button>

              <span className="w-8 text-center text-sm font-bold text-gray-800">
                {pendingRestock[p.id] || 0}
              </span>

              <button
                onClick={() => handlePendingQty(p.id, 1)}
                className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-all"
              >
                <Plus size={13} />
              </button>
            </div>

            {/* Restock button */}
            <button
              onClick={() => applyRestock(p.id)}
              disabled={(pendingRestock[p.id] || 0) === 0}
              className={`px-3 py-2 rounded-xl text-white text-sm font-medium flex items-center gap-1 transition-all ${(pendingRestock[p.id] || 0) > 0
                  ? 'bg-orange-500 hover:bg-orange-600'
                  : 'bg-gray-300 cursor-not-allowed'
                }`}
            >
              <Edit3 size={14} />
              Restock
            </button>
          </div>
        ))}

        {items.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">
            No items in this category
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 page-enter">
      <SectionHeader
        title="Inventory Management"
        subtitle="Track and update product stock levels manually"
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-orange-500 text-white text-sm px-5 py-3 rounded-2xl shadow-xl animate-slide-up">          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-none">
            <CheckCircle size={20} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{inStock.length}</p>
            <p className="text-xs text-gray-400">In Stock</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center flex-none">
            <AlertTriangle size={20} className="text-orange-500" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{lowStock.length}</p>
            <p className="text-xs text-gray-400">Low Stock</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-none">
            <XCircle size={20} className="text-red-500" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{outOfStock.length}</p>
            <p className="text-xs text-gray-400">Out of Stock</p>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {outOfStock.length > 0 && (
          <Section
            icon={<XCircle size={18} />}
            title="Out of Stock"
            color="text-red-500"
            bgColor="bg-red-50/50"
            items={outOfStock}
          />
        )}

        {lowStock.length > 0 && (
          <Section
            icon={<AlertTriangle size={18} />}
            title="Low Stock — Restock Needed"
            color="text-orange-500"
            bgColor="bg-orange-50/50"
            items={lowStock}
          />
        )}

        <Section
          icon={<CheckCircle size={18} />}
          title="In Stock"
          color="text-emerald-600"
          bgColor="bg-emerald-50/30"
          items={inStock}
        />
      </div>
    </div>
  );
}