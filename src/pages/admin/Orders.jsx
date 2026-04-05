import React, { useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { orders as initialOrders } from '../../data/admin/orders.js';
import { StatusBadge, Avatar, SearchBar, SectionHeader } from '../../components/admin/ui/index.jsx';

const STATUSES = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function Orders() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const filtered = initialOrders.filter(o => {
    const q = search.toLowerCase();
    const matchQ = o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q);
    const matchS = status === 'All' || o.status === status;
    return matchQ && matchS;
  });

  const counts = STATUSES.slice(1).map(s => ({ s, n: initialOrders.filter(o => o.status === s).length }));

  return (
    <div className="p-4 sm:p-6 page-enter">
      <SectionHeader
        title="Orders"
        subtitle={`${filtered.length} orders`}
        action={
          <button className="btn-outline" onClick={() => alert('Export coming soon')}>
            <Download size={15} /> Export
          </button>
        }
      />

      {/* Status tabs */}
      <div className="flex gap-2 flex-wrap mb-5">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${status === s
                ? 'bg-brand-500 text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300 hover:text-brand-600'
              }`}
          >
            {s}
            {s !== 'All' && (
              <span className={`ml-1.5 text-xs ${status === s ? 'opacity-70' : 'text-gray-400'}`}>
                ({counts.find(c => c.s === s)?.n || 0})
              </span>
            )}
          </button>
        ))}
        <div className="ml-auto">
          <SearchBar value={search} onChange={setSearch} placeholder="Search orders…" />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/70">
              <tr>
                {['Order ID', 'Customer', 'Product', 'Amount', 'Date', 'Status', 'Action'].map(h => (
                  <th key={h} className="table-th whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(o => (
                <tr key={o.id} className="table-row">
                  <td className="table-td">
                    <span className="font-semibold text-brand-600 font-mono text-xs">{o.id}</span>
                  </td>
                  <td className="table-td">
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={o.customer.split(' ').map(n => n[0]).join('')} size="sm" />
                      <div>
                        <p className="font-medium text-gray-800 whitespace-nowrap">{o.customer}</p>
                        <p className="text-xs text-gray-400">{o.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-td text-gray-500 max-w-[200px]">
                    <p className="truncate">{o.product}</p>
                    <p className="text-xs text-gray-400">{o.items} item{o.items > 1 ? 's' : ''}</p>
                  </td>
                  <td className="table-td">
                    <span className="font-semibold text-gray-900">
                      ₹{o.amount.toLocaleString('en-IN')}
                    </span>                  </td>
                  <td className="table-td text-gray-400 whitespace-nowrap text-xs">{o.date}</td>
                  <td className="table-td"><StatusBadge status={o.status} /></td>
                  <td className="table-td">
                    <button className="btn-ghost p-1.5 rounded-lg" title="View details">
                      <Eye size={15} className="text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-4xl mb-3">🛒</p>
              <p className="text-gray-500">No orders found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-400">
          <span>Showing {filtered.length} of {initialOrders.length} orders</span>
          <div className="flex gap-1">
            {[1, 2, 3].map(n => (
              <button key={n} className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${n === 1 ? 'bg-brand-500 text-white' : 'hover:bg-gray-100 text-gray-600'}`}>{n}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
