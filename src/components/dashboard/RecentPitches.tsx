'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, More01Icon, PlusSignIcon, CalendarDaysIcon, PencilEdit01Icon, Delete01Icon } from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformDisplay } from '@/components/ui/PlatformDisplay';
import { formatDisplayDate, getTodayISO } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

/* ─── Avatar helpers ─────────────────────────────────── */

const AVATAR_COLORS = [
  'bg-orange-100 text-orange-600',
  'bg-blue-100 text-blue-600',
  'bg-purple-100 text-purple-600',
  'bg-emerald-100 text-emerald-600',
  'bg-rose-100 text-rose-600',
  'bg-teal-100 text-teal-700',
  'bg-amber-100 text-amber-700',
  'bg-indigo-100 text-indigo-600',
];

function avatarColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function initials(name: string) {
  const p = name.trim().split(/\s+/);
  return p.length >= 2 ? (p[0][0] + p[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
}

/* ─── Follow-up text ─────────────────────────────────── */

function followUpLabel(dateStr: string): string {
  const today = getTodayISO();
  if (dateStr < today) {
    const d = Math.round((Date.parse(today) - Date.parse(dateStr)) / 86400000);
    return `Overdue by ${d} day${d === 1 ? '' : 's'}`;
  }
  if (dateStr === today) return 'Due today';
  const d = Math.round((Date.parse(dateStr) - Date.parse(today)) / 86400000);
  return `Follow up in ${d} day${d === 1 ? '' : 's'}`;
}

function followUpColor(dateStr: string): string {
  const today = getTodayISO();
  if (dateStr < today) return 'text-red-500';
  if (dateStr === today) return 'text-amber-500';
  return 'text-gray-500';
}

/* Responsive column template */
const COLS =
  'grid-cols-[1.6fr_1fr_1.2fr_auto] ' +
  'md:grid-cols-[1.6fr_0.9fr_1fr_1.2fr_auto] ' +
  'lg:grid-cols-[1.6fr_1fr_1fr_1.1fr_1.4fr_1fr_auto]';

/* ─── Component ─────────────────────────────────────── */

interface RecentPitchesProps {
  pitches: PitchRecord[];
  onDelete: (id: string) => void;
}

export function RecentPitches({ pitches, onDelete }: RecentPitchesProps) {
  const router = useRouter();
  const recent = [...pitches]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    function handler(e: MouseEvent) {
      if (!(e.target as Element).closest('[data-recent-menu]')) {
        setOpenMenu(null);
        setMenuPos(null);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [openMenu]);

  function toggleMenu(e: React.MouseEvent<HTMLButtonElement>, id: string) {
    if (openMenu === id) {
      setOpenMenu(null);
      setMenuPos(null);
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
      setOpenMenu(id);
    }
  }

  function handleDelete(id: string, name: string) {
    setOpenMenu(null);
    setMenuPos(null);
    if (window.confirm(`Delete pitch for "${name}"? This cannot be undone.`)) {
      onDelete(id);
    }
  }

  const openPitch = openMenu ? recent.find((p) => p.id === openMenu) ?? null : null;

  return (
    <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#F2F2F0]">
        <h2 className="text-sm font-semibold text-[#0A0A0A]">Recent Pitches</h2>
        <Link href="/tracker" className="text-xs text-gray-400 hover:text-[#0A0A0A] font-medium flex items-center gap-0.5 transition-colors">
          View all <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={1.8} />
        </Link>
      </div>

      {/* Empty */}
      {recent.length === 0 ? (
        <div className="py-14 flex flex-col items-center text-center gap-4">
          <svg width="160" height="128" viewBox="0 0 160 128" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="80" cy="116" rx="46" ry="7" fill="#EFEFED" />
            <rect x="34" y="82" width="92" height="30" rx="6" fill="#F8F8F6" stroke="#E2E2DE" strokeWidth="1.5" />
            <rect x="42" y="96" width="76" height="12" rx="3" fill="#F0F0ED" />
            <rect x="34" y="98" width="92" height="5" rx="2.5" fill="#EAEAE6" />
            <path d="M64 76 L98 44 L104 68 L80 70 Z" fill="white" stroke="#CCCCCA" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M98 44 L80 70 L85 76 L104 68 Z" fill="#F4F4F1" stroke="#CCCCCA" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M78 80 Q92 65 98 46" stroke="#D8D8D4" strokeWidth="1.2" strokeDasharray="3 3" strokeLinecap="round" />
            <path d="M42 50 L42 44 M39 47 L45 47" stroke="#CFCFCB" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M118 56 L118 50 M115 53 L121 53" stroke="#D6D6D2" strokeWidth="1.5" strokeLinecap="round" />
          </svg>

          <div>
            <p className="text-base font-semibold text-[#0A0A0A]">No pitches tracked yet</p>
            <p className="text-sm text-gray-400 mt-1.5 max-w-[260px] leading-relaxed">
              Start by adding your first outreach record to keep everything organized.
            </p>
          </div>

          <Link
            href="/tracker/new"
            className="mt-1 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#222] active:scale-[0.98] shadow-sm transition-all"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={2.5} />
            Add Pitch
          </Link>
        </div>
      ) : (
        <div>
          {/* Column headers */}
          <div className={`grid ${COLS} gap-4 px-5 py-2.5 border-b border-[#F8F8F6]`}>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Company</span>
            <span className="hidden lg:block text-[10px] font-semibold uppercase tracking-wider text-gray-400">Contact</span>
            <span className="hidden md:block text-[10px] font-semibold uppercase tracking-wider text-gray-400">Platform</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Status</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Next Follow-up</span>
            <span className="hidden lg:block text-[10px] font-semibold uppercase tracking-wider text-gray-400">Last Contacted</span>
            <span className="w-9" />
          </div>

          <div className="divide-y divide-[#F8F8F6]">
            {recent.map((pitch) => {
              const av = avatarColor(pitch.companyName);
              const ini = initials(pitch.companyName);
              const lastContacted = pitch.datePitched
                ? formatDisplayDate(pitch.datePitched)
                : formatDisplayDate(pitch.updatedAt.slice(0, 10));
              return (
                <div key={pitch.id} className={`grid ${COLS} gap-4 items-center px-5 py-3.5 hover:bg-[#FAFAF8] transition-colors group`}>

                  {/* Company */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${av}`}>
                      {ini}
                    </div>
                    <Link href={`/tracker/${pitch.id}/edit`} className="text-sm font-semibold text-[#0A0A0A] truncate hover:underline">
                      {pitch.companyName}
                    </Link>
                  </div>

                  {/* Contact */}
                  <span className="hidden lg:block text-xs text-gray-500 truncate">
                    {pitch.contactPerson || <span className="text-gray-200">—</span>}
                  </span>

                  {/* Platform */}
                  <div className="hidden md:block">
                    {pitch.platform
                      ? <PlatformDisplay platform={pitch.platform} />
                      : <span className="text-gray-200 text-xs">—</span>
                    }
                  </div>

                  {/* Status */}
                  <div><StatusBadge status={pitch.status} /></div>

                  {/* Next Follow-up */}
                  <div className="min-w-0">
                    {pitch.nextFollowUpDate ? (
                      <span className={`text-xs font-medium flex items-center gap-1.5 ${followUpColor(pitch.nextFollowUpDate)}`}>
                        <HugeiconsIcon icon={CalendarDaysIcon} size={12} strokeWidth={1.8} className="shrink-0" />
                        <span className="truncate">{followUpLabel(pitch.nextFollowUpDate)}</span>
                      </span>
                    ) : pitch.nextAction ? (
                      <span className="text-xs text-gray-500 flex items-center gap-1.5">
                        <HugeiconsIcon icon={CalendarDaysIcon} size={12} strokeWidth={1.8} className="shrink-0 text-gray-300" />
                        <span className="truncate">{pitch.nextAction}</span>
                      </span>
                    ) : (
                      <span className="text-gray-200 text-xs">—</span>
                    )}
                  </div>

                  {/* Last Contacted */}
                  <span className="hidden lg:block text-xs text-gray-400 truncate">{lastContacted}</span>

                  {/* Actions */}
                  <div className="flex justify-end">
                    <button
                      data-recent-menu
                      onClick={(e) => toggleMenu(e, pitch.id)}
                      className={`h-7 w-7 flex items-center justify-center rounded-lg transition-colors ${
                        openMenu === pitch.id
                          ? 'text-[#0A0A0A] bg-gray-100'
                          : 'text-gray-300 hover:text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <HugeiconsIcon icon={More01Icon} size={15} strokeWidth={1.8} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Portal dropdown */}
      {openMenu && openPitch && menuPos && typeof window !== 'undefined' &&
        createPortal(
          <div
            data-recent-menu
            style={{ position: 'fixed', top: menuPos.top, right: menuPos.right, zIndex: 9999 }}
            className="w-44 bg-white rounded-xl border border-[#ECECEC] shadow-pop overflow-hidden py-1"
          >
            <button
              onClick={() => { setOpenMenu(null); router.push(`/tracker/${openPitch.id}/edit`); }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-[#0A0A0A] hover:bg-[#F5F5F3] transition-colors text-left"
            >
              <HugeiconsIcon icon={PencilEdit01Icon} size={15} strokeWidth={1.8} className="text-gray-400 shrink-0" />
              Edit
            </button>
            <div className="my-1 h-px bg-[#F0F0EE] mx-2" />
            <button
              onClick={() => handleDelete(openPitch.id, openPitch.companyName)}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors text-left"
            >
              <HugeiconsIcon icon={Delete01Icon} size={15} strokeWidth={1.8} className="shrink-0" />
              Delete
            </button>
          </div>,
          document.body
        )
      }
    </div>
  );
}
