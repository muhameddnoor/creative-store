import React from 'react';
import { Instagram, Lock, ExternalLink } from 'lucide-react';
import { useOms } from '../context/OmsContext';

export const InstagramHub: React.FC = () => {
  const { lang } = useOms();
  const isAr = lang === 'ar';

  return (
    <div className="space-y-4">
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-fuchsia-500/15 p-2.5 text-fuchsia-300"><Instagram className="h-5 w-5" /></div>
          <div>
            <h3 className="text-sm font-semibold text-white">{isAr ? 'مركز إنستغرام للأعمال (@creativestore_eg)' : 'Instagram Business API Hub'}</h3>
            <p className="text-xs text-zinc-400">
              {isAr ? 'مهيّأ لالتقاط الرسايل وتحويل الكومنتات إلى طلبات بعد ربط META credentials على السيرفر.' : 'Architecture ready for DM capture & comment-to-order pipelines once Meta tokens are configured server-side.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-mono text-[10px] text-amber-200">
            <Lock className="h-3 w-3" /> AWAITING_CREDENTIALS
          </span>
          <a href="https://www.instagram.com/creativestore_eg/?hl=ar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/10">
            @creativestore_eg <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { k: isAr ? 'المتابعون' : 'Community', v: '58.6K+' },
          { k: isAr ? 'المنشورات' : 'Posts', v: '86' },
          { k: isAr ? 'Webhook Status' : 'Webhook Status', v: 'Pending Meta Auth' },
        ].map((item) => (
          <div key={item.k} className="glass-card rounded-2xl p-4">
            <span className="text-xs text-zinc-400">{item.k}</span>
            <div className="mt-1 font-mono text-xl font-bold text-white">{item.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
