'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { DashboardSquare01Icon, SlidersHorizontalIcon, Notification03Icon } from '@hugeicons/core-free-icons';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: DashboardSquare01Icon },
  { href: '/tracker', label: 'Tracker', icon: SlidersHorizontalIcon },
  { href: '/follow-ups', label: 'Follow-ups', icon: Notification03Icon },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E8E8E8] md:hidden">
      <div className="flex">
        {nav.map(({ href, label, icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex-1 flex flex-col items-center gap-1 pt-2.5 pb-3 text-xs font-medium transition-colors ${
                active ? 'text-[#0A0A0A]' : 'text-gray-300 hover:text-gray-500'
              }`}
            >
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-orange-500 rounded-full" />
              )}
              <HugeiconsIcon icon={icon} size={20} strokeWidth={active ? 2.2 : 1.6} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
