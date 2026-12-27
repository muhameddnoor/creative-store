import React, { useState } from 'react';
import { Plus, Search, Eye, X } from 'lucide-react';
import { useOms } from '../context/OmsContext';
import { ORDER_STAGES, STAGE_LABELS } from '../lib/workflow';
import { OrderStage, PaymentMethod } from '../types/oms';

export const OrderManagement: React.FC = () => {
  const { orders, lang, setSelectedOrderId, createManualOrder } = useOms();
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('ALL');
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    customerName: '', phone: '', governorate: 'Cairo', area: '', street: '', building: '', apartment: '',
    itemName: 'Melting Chrome Crewneck', sku: 'CR-01', color: 'Washed Black', size: 'L', qty: 1, unitPrice: 950,
    paymentMethod: 'COD' as PaymentMethod,
  });

  const filtered = orders.filter((o) => {
    const matchStage = stageFilter === 'ALL' || o.stage === stageFilter;
    const q = query.trim().toLowerCase();
    const matchQ = !q || `${o.orderNumber} ${o.customerName} ${o.phone} ${o.shippingAddress.governorate}`.toLowerCase().includes(q);
    return matchStage && matchQ;
  });

  const submitManual = async (e: React.FormEvent) => {
    e.preventDefault();
    await createManualOrder(form);
    setShowAdd(false);
    setForm({ ...form, customerName: '', phone: '', area: '', street: '', building: '', apartment: '' });
  };

  return (
    <div className="space-y-4">
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'بحث برقم الطلب أو الاسم أو الموبايل...' : 'Search order #, name, phone...'}
            className="oms-input ps-9"
          />
        </div>
        <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} className="oms-input w-auto min-w-[200px]">
          <option value="ALL">{isAr ? 'كل المراحل (12)' : 'All Stages (12)'}</option>
          {ORDER_STAGES.map((st: OrderStage) => (
            <option key={st} value={st}>{isAr ? STAGE_LABELS[st].ar : STAGE_LABELS[st].en}</option>
          ))}
        </select>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7C3AED]">
          <Plus className="h-4 w-4" /> {isAr ? 'إضافة طلب يدوي' : 'New Manual Order'}
        </button>
      </div>

      <div className="glass-card overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[820px] text-start text-sm">
          <thead>
            <tr className="border-b border-white/8 text-start text-xs text-zinc-400">
              <th className="px-4 py-3 text-start">{isAr ? 'الطلب' : 'Order'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'العميل' : 'Customer'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'المحافظة' : 'Governorate'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'المرحلة' : 'Stage'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'الدفع' : 'Payment'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'الإجمالي' : 'Total'}</th>
              <th className="px-4 py-3 text-start">{isAr ? 'عرض' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => {
              const meta = STAGE_LABELS[o.stage];
              return (
                <tr key={o.id} onClick={() => setSelectedOrderId(o.id)} className="cursor-pointer border-b border-white/5 transition hover:bg-white/[0.03] last:border-none">
                  <td className="px-4 py-3 font-mono font-semibold text-white">
                    {o.orderNumber}
                    {o.isDemo && <span className="ms-1.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] text-amber-200">DEMO</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{o.customerName}</div>
                    <div className="font-mono text-[11px] text-zinc-500">{o.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">{o.shippingAddress.governorate}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] whitespace-nowrap ${meta.color}`}>
                      {isAr ? meta.ar : meta.en}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-300">
                    {o.paymentMethod}
                    <div className="text-[10px] text-zinc-500">COD: LE {o.codAmount}</div>
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-white whitespace-nowrap">LE {o.total.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedOrderId(o.id); }} className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 hover:border-[#8B5CF6]/50">
                      <Eye className="h-3.5 w-3.5" /> {isAr ? 'التفاصيل' : 'Open'}
                    </button>
                  </td>
                </tr>
              );
            })}
            {!filtered.length && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500">{isAr ? 'لا توجد طلبات مطابقة.' : 'No matching orders.'}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <form onSubmit={submitManual} className="glass-card w-full max-w-xl space-y-3 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">{isAr ? 'إضافة طلب يدوي جديد' : 'Create Manual Order'}</h3>
              <button type="button" onClick={() => setShowAdd(false)} className="text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required className="oms-input" placeholder={isAr ? 'اسم العميل' : 'Customer Name'} value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
              <input required className="oms-input" placeholder={isAr ? 'رقم الهاتف' : 'Phone'} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input className="oms-input" placeholder={isAr ? 'المحافظة' : 'Governorate'} value={form.governorate} onChange={(e) => setForm({ ...form, governorate: e.target.value })} />
              <input className="oms-input" placeholder={isAr ? 'المنطقة' : 'Area'} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
              <input className="oms-input" placeholder={isAr ? 'الشارع' : 'Street'} value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <input className="oms-input" placeholder={isAr ? 'عمارة' : 'Bldg'} value={form.building} onChange={(e) => setForm({ ...form, building: e.target.value })} />
                <input className="oms-input" placeholder={isAr ? 'شقة' : 'Apt'} value={form.apartment} onChange={(e) => setForm({ ...form, apartment: e.target.value })} />
              </div>
              <input required className="oms-input" placeholder="Product Name" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <select className="oms-input" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}>
                  {['S', 'M', 'L', 'XL', 'XXL'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select className="oms-input" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as PaymentMethod })}>
                  <option value="COD">COD</option>
                  <option value="INSTAPAY">InstaPay</option>
                  <option value="VODAFONE_CASH">VF Cash</option>
                  <option value="ONLINE">Online</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full rounded-xl bg-[#8B5CF6] py-2.5 text-sm font-semibold text-white hover:bg-[#7C3AED]">
              {isAr ? 'حفظ الطلب وإضافته للطابور' : 'Save Manual Order'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
