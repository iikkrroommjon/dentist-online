'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Stethoscope, Lock, Mail, Loader2 } from 'lucide-react';
import {
  supabase,
  getRoleDashboardPath,
  StaffAccount,
} from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (authError || !authData.user) {
        setErrorMsg('Неверный email или пароль');
        setLoading(false);
        return;
      }

      const { data: staff, error: staffError } = await supabase
        .from('staff_accounts')
        .select('*')
        .eq('user_id', authData.user.id)
        .single<StaffAccount>();

      if (staffError || !staff) {
        await supabase.auth.signOut();
        setErrorMsg('Аккаунт не привязан к персоналу клиники');
        setLoading(false);
        return;
      }

      if (!staff.is_active) {
        await supabase.auth.signOut();
        setErrorMsg('Учётная запись деактивирована. Обратитесь к администратору');
        setLoading(false);
        return;
      }

      router.push(getRoleDashboardPath(staff.role));
      router.refresh();
    } catch {
      setErrorMsg('Ошибка подключения к серверу');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Dentist Online</h1>
            <p className="text-sm text-slate-500">Вход для персонала • Душанбе</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email сотрудника
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="inomjonovichilhomjon9@gmail.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Пароль
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-medium flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Входим...
              </>
            ) : (
              'Войти в систему'
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
