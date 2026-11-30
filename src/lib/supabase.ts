import { createClient } from '@supabase/supabase-js';

export type ClinicRole = 'admin' | 'doctor' | 'accountant';

export interface StaffAccount {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  role: ClinicRole;
  is_active: boolean;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

export function getRoleDashboardPath(role: ClinicRole): string {
  switch (role) {
    case 'admin':
      return '/admin';
    case 'doctor':
      return '/doctor';
    case 'accountant':
      return '/accountant';
  }
}

export function formatTJS(amount: number | string): string {
  const num = Number(amount || 0);
  return `${num.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} TJS`;
}
