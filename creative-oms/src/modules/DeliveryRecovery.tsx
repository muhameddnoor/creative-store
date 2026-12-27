import React from 'react';
import { PhoneCall, RefreshCw, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useOms } from '../context/OmsContext';

export const DeliveryRecovery: React.FC = () => {
  const { recovery, lang, updateRecoveryTask } = useOms();
  const isAr = lang === 'ar';

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-4 w-4 text-rose-400" />
          <h3 className="text-sm font-semibold text-white">{isAr ? 'استرداد التوصيل (DELIVERY_NO_ANSWER)' : 'Delivery Recovery Queue'}</h3>
        </div>
        <p className="mt-1 text-xs text-zinc-400">
          {isAr ? 'متابعة حالات عدم الرد وإعادة الجدولة لتقليل المرتجعات.' : 'Follow up on missed courier attempts and reschedule deliveries.'}
        </p>
      </div>

      {!recovery.length && (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-emerald-300">
          {isAr ? 'لا توجد حالات عدم رد مفتوحة حالياً.' : 'No open delivery recovery tasks.'}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {recovery.map((task) => {
          const msg = encodeURIComponent(`أهلاً ${task.customerName}، مندوب Enjad حاول يوصلك طلبك ${task.orderNumber} من CREATIVE® ولم يتم الرد. يناسبك إعادة التوصيل امتى؟`);
          return (
            <div key={task.id} className="glass-card space-y-3 rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <strong className="font-mono text-white">{task.orderNumber}</strong>
                  <span className="ms-2 text-sm text-zinc-300">{task.customerName}</span>
                </div>
                <span className="rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] text-rose-300">
                  {task.reason} · #{task.attempts}
                </span>
              </div>
              <p className="text-xs text-zinc-400">{task.notes}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a href={`https://wa.me/2${task.phone.replace(/^0/, '0')}?text=${msg}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs text-emerald-300 hover:bg-emerald-500/25">
                  <MessageCircle className="h-3.5 w-3.5" /> {isAr ? 'واتساب العميل' : 'WhatsApp'}
                </a>
                <button onClick={() => updateRecoveryTask(task.id, 'RESCHEDULED')} className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 px-3 py-1.5 text-xs text-violet-100 hover:bg-[#8B5CF6]/30">
                  <RefreshCw className="h-3.5 w-3.5" /> {isAr ? 'إعادة جدولة' : 'Reschedule'}
                </button>
                <button onClick={() => updateRecoveryTask(task.id, 'RESOLVED')} className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {isAr ? 'تم الحل' : 'Resolve'}
                </button>
                <span className="ms-auto font-mono text-[11px] text-zinc-400">{task.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
