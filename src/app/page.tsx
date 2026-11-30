import Link from 'next/link';
import { Stethoscope, ShieldCheck, CalendarCheck, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 block leading-tight">
                Dentist Online
              </span>
              <span className="text-xs text-slate-500">Душанбе</span>
            </div>
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium transition"
          >
            Вход для персонала
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 py-12 text-center space-y-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          Стоматологическая клиника в Душанбе
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Онлайн-запись к врачам, личные кабинеты администратора, врача и бухгалтерии в единой системе.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 text-left pt-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-900 mb-1">Запись пациентов</h2>
            <p className="text-sm text-slate-500">
              Выбор врача, услуги и свободного времени без накладок в расписании.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-900 mb-1">Кабинеты по ролям</h2>
            <p className="text-sm text-slate-500">
              Отдельные рабочие пространства для администратора, врачей и бухгалтерии в TJS.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-6 text-center text-xs text-slate-400">
        Dentist Online • Душанбе
      </footer>
    </main>
  );
}
