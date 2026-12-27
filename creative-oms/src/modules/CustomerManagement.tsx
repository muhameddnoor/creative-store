import React, { useState } from 'react';
import { Search, Users } from 'lucide-react';
import { useOms } from '../context/OmsContext';

export const CustomerManagement: React.FC = () => {
  const { customers, lang } = useOms();
  const isAr = lang === 'ar';
  const [q, setQ] = useState('');

  const list = customers.filter((c) => !q || `${c.name} ${c.phone} ${c.governorate}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#8B5CF6]" />
          <h3 className="text-sm font-semibold text-white">{isAr ? 'إدارة العملاء (CRM)' : 'Customer CRM'} ({list.length})</h3>
        </div>
        <div className="relative w-64">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={isAr ? 'بحث بالاسم أو الهاتف...' : 'Search customer...'} className="oms-input py-1.5 ps-9" />
        </div>
      </div>

      <div className="glass-card overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[780px] text-start text-sm">
          <thead>
            <tr className="border-b border-white/8 text-xs text-zinc-400">
              <th className="px-4 py-3 text-start">{isAr ? 'العميل' : 'Customer'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'المحافظة' : 'Governorate'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'الطلبات' : 'Orders'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'المسلّمة' : 'Delivered'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'المرتجعات' : 'Returns'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'إجمالي الإنفاق' : 'Total Spent'}</th>
              <th className="px-4 py-3 text-start">AOV</th>
              <th className="px-4 py-3 text-start">Tags</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id} className="border-b border-white/5 last:border-none">
                <td className="px-4 py-3">
                  <div className="font-medium text-white">{c.name}</div>
                  <div className="font-mono text-[11px] text-zinc-500">{c.phone}</div>
                </td>
                <td className="px-4 py-3 text-zinc-300">{c.governorate}</td>
                <td className="px-4 py-3 font-mono text-white">{c.totalOrders}</td>
                <td className="px-4 py-3 font-mono text-emerald-300">{c.deliveredCount}</td>
                <td className="px-4 py-3 font-mono text-rose-300">{c.returnedCount}</td>
                <td className="px-4 py-3 font-mono font-semibold text-white">LE {c.totalSpent.toLocaleString()}</td>
                <td className="px-4 py-3 font-mono text-zinc-300">LE {c.avgOrderValue}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 px-2 py-0.5 text-[10px] text-violet-200">{t}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
