import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dentist Online • Стоматологическая клиника в Душанбе',
  description: 'Онлайн-запись, кабинеты врачей, администратора и бухгалтерии',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
