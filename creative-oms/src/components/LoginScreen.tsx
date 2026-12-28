import React, { useState } from 'react';
import { Lock, Shield, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/oms';

export const LoginScreen: React.FC = () => {
  const { login, loginDemoRole, isLiveAuth } = useAuth();
  const [email, setEmail] = useState('owner@creative-eg.internal');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await login(email, password);
    if (!res.ok) setErr(res.error || 'Access denied');
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="glass-card w-full max-w-md space-y-5 rounded-3xl p-7">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">CREATIVE</span>
            <h1 className="mt-1 text-2xl font-extrabold text-[#0b0d10]">دخول الإدارة فقط</h1>
            <p className="mt-0.5 text-xs text-zinc-500">
              {isLiveAuth ? 'Firebase Auth RBAC — لا يُسمح بالتسجيل العام.' : 'وضع المعاينة المحلية (RBAC مغلق — بدون تسجيل عام).'}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-100 p-3 text-[#0b0d10]">
            <Lock className="h-5 w-5" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700">Staff Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="oms-input" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" className="oms-input" />
          </div>
          {err && <p className="text-xs font-medium text-[#d92d20]">{err}</p>}
          <button type="submit" className="w-full rounded-xl bg-[#0b0d10] py-2.5 text-sm font-bold text-white transition hover:bg-zinc-800">
            تسجيل الدخول إلى لوحة التحكم
          </button>
        </form>

        {!isLiveAuth && (
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <span className="flex items-center gap-1.5 text-[11px] text-zinc-500">
              <Shield className="h-3.5 w-3.5 text-[#0b0d10]" /> دخول سريع للتجربة (أدوار مصرح لها):
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['OWNER', 'ADMIN', 'PRODUCTION', 'SHIPPING'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => loginDemoRole(role)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-semibold text-[#0b0d10] transition hover:border-[#0b0d10] hover:bg-slate-100"
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        )}

        <a href="/" className="flex items-center justify-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-[#0b0d10]">
          <ArrowLeft className="h-3.5 w-3.5" /> العودة إلى المتجر (Storefront)
        </a>
      </div>
    </div>
  );
};
