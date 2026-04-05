import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag, Calendar, ToggleLeft, ToggleRight } from 'lucide-react';
import { offers as initialOffers } from '../../data/admin/index.js';
import { StatusBadge, SectionHeader, ConfirmModal } from '../../components/admin/ui/index.jsx';

export default function Offers() {
  const [offers, setOffers] = useState(initialOffers);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ title:'', description:'', discount:'', category:'All', startDate:'', endDate:'', status:'Scheduled' });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    if (editId) {
      setOffers(prev => prev.map(o => o.id === editId ? { ...o, ...form } : o));
      showToast('Offer updated!');
    } else {
      setOffers(prev => [...prev, { ...form, id:`O00${prev.length+1}`, image:'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=300&h=160&fit=crop', color:'from-brand-500 to-brand-400' }]);
      showToast('Offer created!');
    }
    setShowForm(false); setEditId(null);
    setForm({ title:'', description:'', discount:'', category:'All', startDate:'', endDate:'', status:'Scheduled' });
  };

  const openEdit = (o) => {
    setForm({ title:o.title, description:o.description, discount:o.discount, category:o.category, startDate:o.startDate, endDate:o.endDate, status:o.status });
    setEditId(o.id); setShowForm(true);
  };

  const toggleStatus = (id) => {
    setOffers(prev => prev.map(o => o.id === id
      ? { ...o, status: o.status === 'Active' ? 'Scheduled' : o.status === 'Scheduled' ? 'Active' : o.status }
      : o
    ));
    showToast('Status updated');
  };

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
        onConfirm={() => { setOffers(p => p.filter(o => o.id !== deleteId)); showToast('Offer deleted'); }}
        title="Delete Offer?"
        description="This promotional offer will be permanently removed."
      />

      <SectionHeader
        title="Offers & Banners"
        subtitle={`${offers.length} promotions`}
        action={
          <button className="btn-primary" onClick={() => { setShowForm(true); setEditId(null); }}>
            <Plus size={16}/> New Offer
          </button>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label:'Active', count: offers.filter(o=>o.status==='Active').length, color:'text-emerald-600 bg-emerald-50' },
          { label:'Scheduled', count: offers.filter(o=>o.status==='Scheduled').length, color:'text-blue-600 bg-blue-50' },
          { label:'Expired', count: offers.filter(o=>o.status==='Expired').length, color:'text-gray-500 bg-gray-50' },
        ].map(s => (
          <div key={s.label} className={`card p-4 text-center ${s.color}`}>
            <p className="text-2xl font-bold">{s.count}</p>
            <p className="text-xs font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="card p-5 mb-6 border-2 border-brand-200 animate-slide-up">
          <h3 className="font-semibold text-gray-800 mb-4">{editId ? 'Edit Offer' : 'New Offer'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Offer Title *</label>
              <input className="input" placeholder="e.g. Summer Sale" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/>
            </div>
            <div>
              <label className="label">Discount</label>
              <input className="input" placeholder="e.g. 30% OFF" value={form.discount} onChange={e=>setForm(f=>({...f,discount:e.target.value}))}/>
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea className="input resize-none" rows={2} placeholder="Offer description" value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
                {['All','Soft Toys','Educational Toys','Electronic Toys'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                {['Active','Scheduled','Expired'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Start Date</label>
              <input type="date" className="input" value={form.startDate} onChange={e=>setForm(f=>({...f,startDate:e.target.value}))}/>
            </div>
            <div>
              <label className="label">End Date</label>
              <input type="date" className="input" value={form.endDate} onChange={e=>setForm(f=>({...f,endDate:e.target.value}))}/>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="btn-primary" onClick={handleSubmit}>{editId ? 'Save Changes' : 'Create Offer'}</button>
            <button className="btn-outline" onClick={() => { setShowForm(false); setEditId(null); }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Offer Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {offers.map(o => (
          <div key={o.id} className="card overflow-hidden card-hover">
            {/* Banner image */}
            <div className={`relative h-36 bg-gradient-to-r ${o.color} overflow-hidden`}>
              <img src={o.image} alt={o.title} className="w-full h-full object-cover opacity-30 mix-blend-multiply"/>
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <StatusBadge status={o.status}/>
                  <div className="flex gap-1">
                    <button
                      className="w-7 h-7 bg-white/20 hover:bg-white/40 rounded-lg flex items-center justify-center transition-all"
                      onClick={() => openEdit(o)}
                    >
                      <Edit2 size={12} className="text-white"/>
                    </button>
                    <button
                      className="w-7 h-7 bg-white/20 hover:bg-red-500/60 rounded-lg flex items-center justify-center transition-all"
                      onClick={() => setDeleteId(o.id)}
                    >
                      <Trash2 size={12} className="text-white"/>
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-tight">{o.title}</p>
                  <span className="inline-block mt-1 bg-white/20 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {o.discount}
                  </span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <p className="text-sm text-gray-500 mb-3 leading-relaxed">{o.description}</p>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Tag size={11}/>{o.category}</span>
                  <span className="flex items-center gap-1"><Calendar size={11}/>{o.startDate} → {o.endDate}</span>
                </div>
                {o.status !== 'Expired' && (
                  <button
                    onClick={() => toggleStatus(o.id)}
                    className="flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-brand-600 transition-colors"
                  >
                    {o.status === 'Active'
                      ? <ToggleRight size={18} className="text-brand-500"/>
                      : <ToggleLeft size={18}/>
                    }
                    {o.status === 'Active' ? 'Deactivate' : 'Activate'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
