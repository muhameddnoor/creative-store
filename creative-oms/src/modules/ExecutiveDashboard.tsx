import React from 'react';
import { Package, Clock, CheckCircle2, MapPinOff, Hammer, Truck, TrendingUp, Banknote } from 'lucide-react';
import { useOms } from '../context/OmsContext';
import { ORDER_STAGES, STAGE_LABELS } from '../lib/workflow';

export const ExecutiveDashboard: React.FC = () => {
  const { orders, lang, setSelectedOrderId } = useOms();
  const isAr = lang === 'ar';

  const todayStr = new Date().toISOString().slice(0, 10);
  const totalOrders = orders.length;
  const todayOrders = orders.filter((o) => o.createdAt.slice(0, 10) === todayStr).length;
  const confirmed = orders.filter((o) => o.stage === '04_CONFIRMED').length;
  const needsAddr = orders.filter((o) => o.stage === '02_NEEDS_ADDRESS_CONFIRMATION' || !o.addressVerified).length;
  const inProd = orders.filter((o) => ['05_WAITING_PRODUCTION', '06_IN_PRODUCTION'].includes(o.stage)).length;
  const readyShip = orders.filter((o) => ['08_READY_TO_PACK', '09_READY_TO_SHIP'].includes(o.stage)).length;
  const shipped = orders.filter((o) => ['10_SENT_TO_ENJAD', '11_SHIPPED'].includes(o.stage)).length;
  const delivered = orders.filter((o) => o.stage === '12_DELIVERED').length;

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const codTotal = orders.reduce((s, o) => s + o.codAmount, 0);
  const onlineTotal = orders.reduce((s, o) => s + o.depositAmount, 0);
  const codPct = revenue > 0 ? Math.round((codTotal / revenue) * 100) : 0;

  const govMap: Record<string, number> = {};
  orders.forEach((o) => {
    const g = o.shippingAddress.governorate || 'Cairo';
    govMap[g] = (govMap[g] || 0) + 1;
  });
  const govList = Object.entries(govMap).sort((a, b) => b[1] - a[1]);

  const kpis = [
    { label: isAr ? 'إجمالي الطلبات' : 'Total Orders', value: totalOrders, icon: Package, color: 'text-violet-300' },
    { label: isAr ? 'طلبات اليوم' : 'Orders Today', value: todayOrders, icon: Clock, color: 'text-sky-300' },
    { label: isAr ? 'مؤكّدة' : 'Confirmed', value: confirmed, icon: CheckCircle2, color: 'text-indigo-300' },
    { label: isAr ? 'مراجعة العنوان' : 'Needs Address', value: needsAddr, icon: MapPinOff, color: 'text-amber-300' },
    { label: isAr ? 'قيد الإنتاج' : 'In Production', value: inProd, icon: Hammer, color: 'text-fuchsia-300' },
    { label: isAr ? 'جاهز للشحن' : 'Ready To Ship', value: readyShip, icon: Truck, color: 'text-cyan-300' },
    { label: isAr ? 'مشحونة /Enjad' : 'Shipped', value: shipped, icon: Truck, color: 'text-teal-300' },
    { label: isAr ? 'تم التسليم' : 'Delivered', value: delivered, icon: CheckCircle2, color: 'text-emerald-300' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="glass-card glass-card-hover rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">{k.label}</span>
                <Icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold text-white">{k.value}</div>
            </div>
          );
        })}
      </div>

      {/* Revenue & COD vs Online Split */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass-card rounded-2xl p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs text-zinc-400">{isAr ? 'الإيرادات الإجمالية' : 'Gross Revenue'}</span>
              <div className="mt-1 flex items-center gap-2 font-mono text-3xl font-bold text-white">
                LE {revenue.toLocaleString()}
                <TrendingUp className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <Banknote className="h-7 w-7 text-[#8B5CF6]" />
          </div>

          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs text-zinc-300">
              <span>{isAr ? `الدفع عند الاستلام COD (${codPct}%)` : `COD Balance (${codPct}%)`} — LE {codTotal.toLocaleString()}</span>
              <span>{isAr ? `أونلاين/مقدم (${100 - codPct}%)` : `Online/Deposit (${100 - codPct}%)`} — LE {onlineTotal.toLocaleString()}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-gradient-to-r from-[#8B5CF6] to-emerald-400" style={{ width: `${100 - codPct}%` }} />
            </div>
          </div>

          {/* Pipeline distribution */}
          <h4 className="mt-6 mb-3 text-xs font-semibold text-zinc-400 uppercase">{isAr ? 'مؤشرات الـ Pipeline (12 مرحلة)' : '12-Stage Pipeline Distribution'}</h4>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ORDER_STAGES.map((st) => {
              const cnt = orders.filter((o) => o.stage === st).length;
              return (
                <div key={st} className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.025] px-3 py-2 text-xs">
                  <span className="truncate text-zinc-300">{isAr ? STAGE_LABELS[st].ar : STAGE_LABELS[st].en}</span>
                  <span className={`font-mono font-bold ${cnt > 0 ? 'text-[#A78BFA]' : 'text-zinc-600'}`}>{cnt}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Governorate Split + Recent */}
        <div className="glass-card rounded-2xl p-5">
          <h4 className="mb-3 text-sm font-semibold text-white">{isAr ? 'توزيع المحافظات' : 'Orders by Governorate'}</h4>
          <div className="space-y-2.5">
            {govList.map(([gov, cnt]) => {
              const pct = totalOrders ? Math.round((cnt / totalOrders) * 100) : 0;
              return (
                <div key={gov}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-zinc-300">{gov}</span>
                    <span className="font-mono text-zinc-400">{cnt} ({pct}%)</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full rounded-full bg-[#8B5CF6]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <h4 className="mt-6 mb-2 text-sm font-semibold text-white">{isAr ? 'آخر الطلبات' : 'Recent Orders'}</h4>
          <div className="space-y-2">
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOrderId(o.id)}
                className="flex w-full items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2 text-start text-xs hover:border-[#8B5CF6]/40"
              >
                <div>
                  <strong className="font-mono text-white">{o.orderNumber}</strong>
                  <span className="ms-2 text-zinc-400">{o.customerName}</span>
                </div>
                <span className="font-mono text-violet-300">LE {o.total}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
