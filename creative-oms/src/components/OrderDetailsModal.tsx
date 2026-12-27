import React from 'react';
import { X, Printer, MapPin, CheckCircle2, RotateCcw, ExternalLink, AlertTriangle } from 'lucide-react';
import { useOms } from '../context/OmsContext';
import { ORDER_STAGES, STAGE_LABELS, getNextStage, validateStageTransition } from '../lib/workflow';
import { ExtraOrderStatus } from '../types/oms';

const EXTRA_LIST: ExtraOrderStatus[] = [
  'DEPOSIT_PENDING', 'DEPOSIT_PAID', 'DELIVERY_NO_ANSWER', 'CUSTOMER_REPLIED',
  'RESCHEDULE_REQUESTED', 'DELIVERY_ISSUE', 'NEEDS_REVIEW', 'CANCELLED', 'RETURNED',
];

export const OrderDetailsModal: React.FC = () => {
  const {
    orders, selectedOrderId, setSelectedOrderId, lang,
    transitionOrderStage, toggleExtraStatus, toggleItemProduction,
  } = useOms();

  const order = orders.find((o) => o.id === selectedOrderId);
  if (!order) return null;

  const isAr = lang === 'ar';
  const nextStage = getNextStage(order.stage);
  const nextCheck = nextStage ? validateStageTransition(order, nextStage) : null;
  const stageMeta = STAGE_LABELS[order.stage];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="glass-card relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-lg font-bold text-white">{order.orderNumber}</span>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${stageMeta.color}`}>
                {isAr ? stageMeta.ar : stageMeta.en}
              </span>
              {order.isDemo && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                  DEMO
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              {order.customerName} · <span className="font-mono">{order.phone}</span> · {order.source}
            </p>
          </div>
          <div className="no-print flex items-center gap-2">
            <button onClick={() => window.print()} className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10">
              <Printer className="h-3.5 w-3.5" /> {isAr ? 'طباعة' : 'Print'}
            </button>
            <button onClick={() => setSelectedOrderId(null)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Customer & Address */}
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 lg:col-span-2">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-zinc-300 uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" /> {isAr ? 'بيانات التوصيل والمقاس' : 'Shipping & Fit Profile'}
            </h4>
            <p className="text-sm text-white">
              {order.shippingAddress.governorate} · {order.shippingAddress.area} · {order.shippingAddress.street || '—'}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {isAr
                ? `عمارة ${order.shippingAddress.building || '—'} · دور ${order.shippingAddress.floor || '—'} · شقة ${order.shippingAddress.apartment || '—'}`
                : `Bldg ${order.shippingAddress.building || '—'} · Floor ${order.shippingAddress.floor || '—'} · Apt ${order.shippingAddress.apartment || '—'}`}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${order.addressVerified ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300' : 'border-amber-400/30 bg-amber-500/15 text-amber-300'}`}>
                {order.addressVerified ? (isAr ? '✓ العنوان موثّق' : '✓ Address Verified') : (isAr ? '⚠ يحتاج تأكيد عنوان' : '⚠ Address Unverified')}
              </span>
              {order.fitProfile && (
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                  {order.fitProfile.heightCm} cm / {order.fitProfile.weightKg} kg
                </span>
              )}
              {order.shippingAddress.mapUrl && (
                <a href={order.shippingAddress.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-[#A78BFA] hover:underline">
                  Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Financial Summary */}
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <h4 className="mb-3 text-xs font-semibold text-zinc-300 uppercase">{isAr ? 'الملخص المالي' : 'Financial Summary'}</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-400"><span>{isAr ? 'المنتجات' : 'Subtotal'}</span><span className="font-mono">LE {order.subtotal}</span></div>
              <div className="flex justify-between text-zinc-400"><span>{isAr ? 'الخصم' : 'Discount'}</span><span className="font-mono text-emerald-300">- LE {order.discount}</span></div>
              <div className="flex justify-between text-zinc-400"><span>{isAr ? 'الشحن' : 'Shipping'}</span><span className="font-mono">LE {order.shippingFee}</span></div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-white"><span>{isAr ? 'الإجمالي' : 'Total'}</span><span className="font-mono">LE {order.total}</span></div>
              <div className="flex justify-between text-zinc-300"><span>{isAr ? 'مدفوع / مقدم' : 'Paid / Deposit'}</span><span className="font-mono text-violet-300">LE {order.depositAmount}</span></div>
              <div className="flex justify-between text-zinc-300"><span>{isAr ? 'المتبقي COD' : 'COD Balance'}</span><span className="font-mono">LE {order.codAmount}</span></div>
              <div className="pt-1 font-mono text-[10px] text-zinc-500">{order.paymentMethod} · {order.depositStatus}</div>
            </div>
          </div>
        </div>

        {/* Order Items + Per-Item Production Toggle */}
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-4">
          <h4 className="mb-3 text-xs font-semibold text-zinc-300 uppercase">{isAr ? 'القطع وحالة الإنتاج' : 'Items & Production Status'}</h4>
          <div className="space-y-2">
            {order.items.map((it) => (
              <div key={it.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#09090D]/60 p-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#A78BFA]">{it.sku}</span>
                    <strong className="text-sm text-white">{it.name}</strong>
                    {it.isCustom && <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[10px] text-violet-200">CUSTOM</span>}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {it.color} · {it.size} · ×{it.qty} · LE {it.unitPrice} {it.customNote ? `· ${it.customNote}` : ''}
                  </p>
                </div>
                <button
                  onClick={() => toggleItemProduction(order.id, it.id)}
                  className={`no-print inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    it.productionStatus === 'DONE'
                      ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                      : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-violet-200 hover:bg-[#8B5CF6]/25'
                  }`}
                >
                  {it.productionStatus === 'DONE' ? <><RotateCcw className="h-3.5 w-3.5" /> UNDO DONE</> : <><CheckCircle2 className="h-3.5 w-3.5" /> DONE</>}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Strict Stage Advancement & Extra Statuses */}
        <div className="no-print mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <h4 className="mb-3 text-xs font-semibold text-zinc-300 uppercase">{isAr ? 'التحكم الصارم بالمرحلة' : 'Strict Stage Control'}</h4>
            <div className="flex flex-wrap gap-2">
              <select
                value={order.stage}
                onChange={(e) => transitionOrderStage(order.id, e.target.value as typeof order.stage)}
                className="oms-input flex-1"
              >
                {ORDER_STAGES.map((st) => (
                  <option key={st} value={st}>{isAr ? STAGE_LABELS[st].ar : STAGE_LABELS[st].en} ({st})</option>
                ))}
              </select>
              {nextStage && (
                <button
                  onClick={() => transitionOrderStage(order.id, nextStage)}
                  className="rounded-xl bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7C3AED]"
                >
                  {isAr ? `التالي: ${STAGE_LABELS[nextStage].ar}` : `Advance → ${STAGE_LABELS[nextStage].en}`}
                </button>
              )}
            </div>
            {nextCheck && !nextCheck.allowed && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                {isAr ? nextCheck.reasonAr : nextCheck.reasonEn}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <h4 className="mb-3 text-xs font-semibold text-zinc-300 uppercase">{isAr ? 'حالات إضافية' : 'Extra Status Tags'}</h4>
            <div className="flex flex-wrap gap-1.5">
              {EXTRA_LIST.map((st) => {
                const active = order.extraStatuses.includes(st);
                return (
                  <button
                    key={st}
                    onClick={() => toggleExtraStatus(order.id, st)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                      active ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-violet-100' : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-4">
          <h4 className="mb-3 text-xs font-semibold text-zinc-300 uppercase">{isAr ? 'سجل المراحل (Timeline)' : 'Order Timeline'}</h4>
          <div className="space-y-2">
            {order.timeline.map((ev, i) => (
              <div key={i} className="flex items-start justify-between gap-3 border-b border-white/5 pb-2 text-xs last:border-none last:pb-0">
                <div>
                  <span className="font-medium text-white">{isAr ? ev.labelAr : ev.label}</span>
                  <span className="ms-2 text-zinc-500">· {ev.actor}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">{new Date(ev.at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
