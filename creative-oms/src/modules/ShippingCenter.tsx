import React from 'react';
import { Truck, PackageCheck, Send } from 'lucide-react';
import { useOms } from '../context/OmsContext';
import { STAGE_LABELS } from '../lib/workflow';

export const ShippingCenter: React.FC = () => {
  const { orders, shipments, lang, dispatchToEnjad, transitionOrderStage } = useOms();
  const isAr = lang === 'ar';

  const shipQueue = orders.filter((o) =>
    ['07_PRODUCTION_DONE', '08_READY_TO_PACK', '09_READY_TO_SHIP', '10_SENT_TO_ENJAD', '11_SHIPPED'].includes(o.stage)
  );

  return (
    <div className="space-y-5">
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="flex items-center gap-2">
          <Truck className="h-5 w-5 text-[#8B5CF6]" />
          <div>
            <h3 className="text-sm font-semibold text-white">{isAr ? 'مركز التغليف والشحن (Enjad)' : 'Packing & Shipping Center (Enjad)'}</h3>
            <p className="text-xs text-zinc-400">{isAr ? 'التكامل الخارجي لـ Enjad في حالة AWAITING_CREDENTIALS — يتم تجهيز البوليصة محلياً.' : 'Enjad API is AWAITING_CREDENTIALS — AWBs are staged locally.'}</p>
          </div>
        </div>
        <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-mono text-[10px] text-amber-200">
          ENJAD: AWAITING_CREDENTIALS
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {shipQueue.map((o) => (
          <div key={o.id} className="glass-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-mono text-white">{o.orderNumber}</strong>
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${STAGE_LABELS[o.stage].color}`}>
                {isAr ? STAGE_LABELS[o.stage].ar : STAGE_LABELS[o.stage].en}
              </span>
            </div>
            <div className="text-xs text-zinc-300">
              {o.customerName} · {o.shippingAddress.governorate}, {o.shippingAddress.area}
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#09090D]/60 px-3 py-2 font-mono text-xs">
              <span className="text-zinc-400">COD</span>
              <strong className={o.codAmount > 0 ? 'text-amber-300' : 'text-emerald-300'}>
                {o.codAmount > 0 ? `LE ${o.codAmount}` : 'PREPAID (LE 0)'}
              </strong>
            </div>
            <div className="flex flex-wrap gap-2">
              {o.stage === '07_PRODUCTION_DONE' && (
                <button onClick={() => transitionOrderStage(o.id, '08_READY_TO_PACK')} className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/10">
                  <PackageCheck className="h-3.5 w-3.5" /> {isAr ? 'جاهز للتغليف' : 'Mark Ready To Pack'}
                </button>
              )}
              {o.stage === '08_READY_TO_PACK' && (
                <button onClick={() => transitionOrderStage(o.id, '09_READY_TO_SHIP')} className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/10">
                  <PackageCheck className="h-3.5 w-3.5" /> {isAr ? 'جاهز للشحن' : 'Mark Ready To Ship'}
                </button>
              )}
              {['08_READY_TO_PACK', '09_READY_TO_SHIP'].includes(o.stage) && (
                <button onClick={() => dispatchToEnjad(o.id)} className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#7C3AED]">
                  <Send className="h-3.5 w-3.5" /> {isAr ? 'تجهيز إرسال لـ Enjad' : 'Send To Enjad'}
                </button>
              )}
              {o.trackingCode && <span className="self-center font-mono text-xs text-violet-300">AWB: {o.trackingCode}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-x-auto rounded-2xl p-4">
        <h4 className="mb-3 text-xs font-semibold text-zinc-400 uppercase">{isAr ? 'سجل الشحنات (Shipments)' : 'Shipment Log'}</h4>
        <table className="w-full min-w-[540px] text-start text-xs">
          <thead><tr className="border-b border-white/8 text-zinc-400"><th className="py-2 text-start">Order</th><th className="py-2 text-start">Carrier</th><th className="py-2 text-start">AWB</th><th className="py-2 text-start">COD</th><th className="py-2 text-start">Status</th></tr></thead>
          <tbody>
            {shipments.map((s) => (
              <tr key={s.id} className="border-b border-white/5 last:border-none">
                <td className="py-2.5 font-mono text-white">{s.orderNumber}</td>
                <td className="py-2.5 text-zinc-300">{s.carrier}</td>
                <td className="py-2.5 font-mono text-violet-300">{s.trackingNumber || '—'}</td>
                <td className="py-2.5 font-mono text-zinc-200">LE {s.codAmount}</td>
                <td className="py-2.5 font-mono text-zinc-300">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
