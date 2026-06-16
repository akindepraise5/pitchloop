'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Home01Icon,
  SentIcon,
  Notification03Icon,
  PlusSignCircleIcon,
  CalendarDaysIcon,
  AlertCircleIcon,
  Search01Icon,
  Cancel01Icon,
  Rocket01Icon,
  PlusSignIcon,
  Logout01Icon,
} from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';
import { usePitches } from '@/hooks/usePitches';
import { getPitchesThisMonth } from '@/lib/pitch-utils';

const MONTHLY_GOAL = 30;

const mainNav = [
  { href: '/dashboard',  label: 'Dashboard',     icon: Home01Icon },
  { href: '/tracker',    label: 'Pitch Tracker', icon: SentIcon },
  { href: '/follow-ups', label: 'Follow-ups',    icon: Notification03Icon },
];

const shortcuts = [
  { href: '/tracker/new', label: 'Add Pitch',  icon: PlusSignCircleIcon },
  { href: '/follow-ups',  label: 'Due Today',  icon: CalendarDaysIcon },
  { href: '/follow-ups',  label: 'Overdue',    icon: AlertCircleIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { pitches } = usePitches();
  const [promoOpen, setPromoOpen] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const thisMonth = getPitchesThisMonth(pitches);
  const progress = Math.min(100, Math.round((thisMonth / MONTHLY_GOAL) * 100));
  const isEmpty = thisMonth === 0;

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUserEmail(user?.email ?? null);
    });
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/auth/login');
    router.refresh();
  }

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-60 flex-col bg-white border-r border-[#ECECEC] shadow-[4px_0_24px_-14px_rgba(0,0,0,0.06)] z-40">


      {/* Search */}
      <div className="px-3 py-5 pb-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-[#EBEBEB] cursor-default">
          <HugeiconsIcon icon={Search01Icon} size={13} className="text-gray-400" strokeWidth={1.6} />
          <span className="flex-1 text-sm text-gray-400">Search</span>
          <kbd className="text-[10px] font-medium bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-300">⌘K</kbd>
        </div>
      </div>

      {/* Nav + shortcuts (scrollable) */}
      <div className="flex-1 flex flex-col px-3 overflow-y-auto min-h-0">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 px-2 mb-1.5 mt-1">Main</p>
          <nav className="space-y-0.5 mb-5">
            {mainNav.map(({ href, label, icon }) => {
              const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
              return (
                <div key={href} className="relative">
                  {active && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2.5px] h-5 bg-orange-500 rounded-full" />
                  )}
                  <Link
                    href={href}
                    className={`flex items-center gap-2.5 py-2.5 pl-3 pr-3 rounded-lg text-sm transition-colors ${
                      active
                        ? 'text-[#0A0A0A] font-semibold bg-[#F5F5F3]'
                        : 'font-medium text-gray-500 hover:bg-[#F5F5F3] hover:text-[#0A0A0A]'
                    }`}
                  >
                    <HugeiconsIcon icon={icon} size={16} strokeWidth={active ? 2.2 : 1.6} />
                    {label}
                  </Link>
                </div>
              );
            })}
          </nav>

          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 px-2 mb-1.5">Shortcuts</p>
          <nav className="space-y-0.5">
            {shortcuts.map(({ href, label, icon }) => (
              <Link
                key={label}
                href={href}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-[#F5F5F3] hover:text-[#0A0A0A] transition-colors"
              >
                <HugeiconsIcon icon={icon} size={16} strokeWidth={1.6} />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Promo card */}
        {promoOpen && (
          <div className="mt-auto pt-4 pb-3">
            <div className="relative rounded-2xl border border-[#EBEBEB] bg-[#FAFAF9] p-4">
              <button
                onClick={() => setPromoOpen(false)}
                className="absolute top-3 right-3 text-gray-300 hover:text-gray-500 transition-colors"
                aria-label="Dismiss"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={1.8} />
              </button>

              <div className="w-8 h-8 rounded-lg bg-white border border-[#EBEBEB] flex items-center justify-center mb-3">
                <HugeiconsIcon icon={Rocket01Icon} size={16} className="text-[#0A0A0A]" strokeWidth={1.8} />
              </div>

              <p className="text-sm font-bold text-[#0A0A0A] leading-snug pr-4">
                {isEmpty ? 'Your first pitch starts the momentum.' : 'Keep pitching'}
              </p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                {isEmpty ? 'Add your first outreach record and build progress.' : 'Consistently today, opportunities tomorrow.'}
              </p>

              {/* Progress */}
              <div className="mt-3 h-1.5 rounded-full bg-gray-200/70 overflow-hidden">
                <div className="h-full rounded-full bg-orange-500 transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[11px] text-gray-400 mt-2">
                <span className="text-orange-500 font-semibold">{thisMonth}</span> / {MONTHLY_GOAL} pitches this month
              </p>

              <Link
                href="/tracker/new"
                className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-[#222] active:scale-[0.98] shadow-sm transition-all"
              >
                <HugeiconsIcon icon={PlusSignIcon} size={13} strokeWidth={2.5} />
                Add Pitch
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* User footer */}
      {userEmail && (
        <div className="border-t border-[#EBEBEB] px-3 py-3 shrink-0">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-600 shrink-0 uppercase">
              {userEmail.charAt(0)}
            </div>
            <p className="text-xs text-gray-400 truncate flex-1 min-w-0">{userEmail}</p>
            <button
              onClick={handleLogout}
              title="Sign out"
              className="text-gray-300 hover:text-gray-600 transition-colors shrink-0"
            >
              <HugeiconsIcon icon={Logout01Icon} size={15} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      )}

    </aside>
  );
}
