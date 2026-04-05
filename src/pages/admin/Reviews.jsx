import React, { useState } from 'react';
import { CheckCircle, Trash2, AlertCircle } from 'lucide-react';
import { reviews as initialReviews } from '../../data/admin/index.js';
import { StatusBadge, StarRating, Avatar, SearchBar, SectionHeader, ConfirmModal } from '../../components/admin/ui/index.jsx';

export default function Reviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const approve = (id) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    showToast('Review approved ✓');
  };

  const reject = (id) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    showToast('Review rejected');
  };

  const handleDelete = () => {
    setReviews(prev => prev.filter(r => r.id !== deleteId));
    showToast('Review deleted');
  };

  const filtered = reviews.filter(r => {
    const q = search.toLowerCase();
    const matchQ = r.customer.toLowerCase().includes(q) || r.product.toLowerCase().includes(q) || r.text.toLowerCase().includes(q);
    const matchF = filter === 'All' || r.status === filter;
    return matchQ && matchF;
  });

  const counts = { All: reviews.length, Approved: reviews.filter(r=>r.status==='Approved').length, Pending: reviews.filter(r=>r.status==='Pending').length, Rejected: reviews.filter(r=>r.status==='Rejected').length };
  const avgRating = (reviews.reduce((s,r) => s+r.rating, 0)/reviews.length).toFixed(1);

  return (
    <div className="p-4 sm:p-6 page-enter">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-2xl shadow-xl animate-slide-up">
          {toast}
        </div>
      )}
      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Review?"
        description="This review will be permanently removed from the platform."
      />

      <SectionHeader
        title="Reviews"
        subtitle={`${filtered.length} reviews`}
        action={
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
            <span className="text-2xl font-bold text-amber-600">{avgRating}</span>
            <div>
              <StarRating rating={parseFloat(avgRating)} size={13}/>
              <p className="text-xs text-gray-400 mt-0.5">Average rating</p>
            </div>
          </div>
        }
      />

      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search reviews…"/>
        <div className="flex gap-2">
          {['All','Pending','Approved','Rejected'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                filter === s
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300'
              }`}
            >
              {s} <span className="text-xs opacity-70">({counts[s]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map(r => (
          <div key={r.id} className="card p-5 flex flex-col sm:flex-row gap-4">
            {/* Product image */}
            <img
              src={r.productImg}
              alt={r.product}
              className="w-16 h-16 rounded-2xl object-cover bg-orange-50 flex-none"
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start gap-2 justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{r.product}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Avatar initials={r.avatar} size="sm"/>
                    <span className="text-sm text-gray-600">{r.customer}</span>
                    <span className="text-xs text-gray-400">• {r.date}</span>
                  </div>
                </div>
                <StatusBadge status={r.status}/>
              </div>

              <StarRating rating={r.rating} size={14}/>

              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{r.text}</p>
            </div>

            {/* Actions */}
            <div className="flex sm:flex-col gap-2 flex-none">
              {r.status === 'Pending' && (
                <>
                  <button
                    className="btn bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs px-3 py-2"
                    onClick={() => approve(r.id)}
                  >
                    <CheckCircle size={13}/> Approve
                  </button>
                  <button
                    className="btn-danger text-xs px-3 py-2"
                    onClick={() => reject(r.id)}
                  >
                    <AlertCircle size={13}/> Reject
                  </button>
                </>
              )}
              {r.status === 'Rejected' && (
                <button
                  className="btn bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs px-3 py-2"
                  onClick={() => approve(r.id)}
                >
                  <CheckCircle size={13}/> Approve
                </button>
              )}
              <button
                className="btn-danger text-xs px-3 py-2"
                onClick={() => setDeleteId(r.id)}
              >
                <Trash2 size={13}/> Delete
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-4xl mb-3">⭐</p>
            <p className="text-gray-500">No reviews found</p>
          </div>
        )}
      </div>
    </div>
  );
}
