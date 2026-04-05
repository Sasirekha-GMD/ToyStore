import React, { useState } from 'react';
import { Mail, Phone, Eye, UserX } from 'lucide-react';
import { customers as initialCustomers } from '../../data/admin/customers.js';
import { StatusBadge, Avatar, SearchBar, SectionHeader } from '../../components/admin/ui/index.jsx';

export default function Customers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const filtered = initialCustomers.filter(c => {
    const q = search.toLowerCase();
    const matchQ = c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q);
    const matchF = filter === 'All' || c.status === filter;
    return matchQ && matchF;
  });

  return (
    <div className="p-4 sm:p-6 page-enter">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-2xl shadow-xl animate-slide-up">
          {toast}
        </div>
      )}

      <SectionHeader
        title="Customers"
        subtitle={`${filtered.length} customers`}
        action={
          <div className="flex gap-2">
            <span className="badge badge-green">{initialCustomers.filter(c=>c.status==='Active').length} Active</span>
            <span className="badge badge-gray">{initialCustomers.filter(c=>c.status==='Inactive').length} Inactive</span>
          </div>
        }
      />

      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search customers…"/>
        <div className="flex gap-2">
          {['All','Active','Inactive'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === s
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="card-hover p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar initials={c.avatar} size="md"/>
                <div>
                  <p className="font-semibold text-gray-800">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.id}</p>
                </div>
              </div>
              <StatusBadge status={c.status}/>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={13} className="text-brand-400 flex-none"/>
                <span className="truncate">{c.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone size={13} className="text-brand-400 flex-none"/>
                <span>{c.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">{c.orders}</p>
                <p className="text-xs text-gray-400">Orders</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-brand-600">${c.spent.toFixed(0)}</p>
                <p className="text-xs text-gray-400">Total Spent</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Since</p>
                <p className="text-xs font-medium text-gray-600">{c.joined.slice(0,7)}</p>
              </div>
              <div className="flex gap-1">
                <button
                  className="btn-ghost p-2 rounded-lg"
                  onClick={() => showToast(`Viewing ${c.name}'s profile`)}
                >
                  <Eye size={14} className="text-blue-500"/>
                </button>
                <button
                  className="btn-danger p-2 rounded-lg"
                  onClick={() => showToast(`${c.name} suspended`)}
                >
                  <UserX size={14}/>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-4xl mb-3">👥</p>
          <p className="text-gray-500">No customers match your search</p>
        </div>
      )}
    </div>
  );
}
