import React from 'react';
import { Plug, ShieldCheck, Database } from 'lucide-react';
import { INTEGRATIONS_REGISTRY } from '../data/mockSeed';
import { useOms } from '../context/OmsContext';

export const SettingsRegistry: React.FC = () => {
  const { lang, mode, showDemoData, setShowDemoData } = useOms();
  const isAr = lang === 'ar';

  return (
    <div className="space-y-5">
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#8B5CF6]/20 p-2.5 text-[#A78BFA]"><Database className="h-5 w-5" /></div>
          <div>
            <h3 className="text-sm font-semibold text-white">{isAr ? 'وضع قاعدة البيانات وفصل التجارب' : 'Database Mode & Demo Isolation'}</h3>
            <p className="text-xs text-zinc-400">
              {isAr ? `الوضع الحالي: ${mode} — لا توجد أي مفاتيح سرية مخزّنة في الواجهة.` : `Active mode: ${mode} — zero API secrets stored in frontend bundle.`}
            </p>
          </div>
        </div>
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-200">
          <input type="checkbox" checked={showDemoData} onChange={(e) => setShowDemoData(e.target.checked)} className="accent-[#8B5CF6]" />
          {isAr ? 'عرض بيانات التجربة (isDemo)' : 'Show isDemo records'}
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {INTEGRATIONS_REGISTRY.map((svc) => (
          <div key={svc.id} className="glass-card space-y-3 rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Plug className="h-4 w-4 text-[#8B5CF6]" />
                <div>
                  <h4 className="text-sm font-semibold text-white">{isAr ? svc.nameAr : svc.name}</h4>
                  <p className="text-xs text-zinc-400">{isAr ? svc.descriptionAr : svc.description}</p>
                </div>
              </div>
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                svc.status === 'CONNECTED'
                  ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                  : 'border-amber-400/30 bg-amber-500/15 text-amber-200'
              }`}>
                {svc.status}
              </span>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#09090D]/70 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-zinc-400 uppercase">
                <ShieldCheck className="h-3 w-3 text-[#8B5CF6]" /> Server-side Environment Variables
              </div>
              <div className="flex flex-wrap gap-1.5">
                {svc.envVars.map((v) => (
                  <code key={v} className="rounded border border-white/8 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-violet-200">{v}</code>
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] text-zinc-500">{svc.webhookNote}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
