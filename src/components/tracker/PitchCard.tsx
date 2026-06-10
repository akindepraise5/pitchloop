'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  More01Icon, PencilEdit01Icon, Delete01Icon, CalendarDaysIcon,
} from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformDisplay } from '@/components/ui/PlatformDisplay';
import { formatDisplayDate, getTodayISO } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

/* ─── Avatar helpers ─────────────────────────────────────── */

const AVATAR_COLORS = [
  'bg-orange-100 text-orange-700',
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-emerald-100 text-emerald-700',
  'bg-rose-100 text-rose-700',
  'bg-teal-100 text-teal-700',
  'bg-amber-100 text-amber-700',
  'bg-indigo-100 text-indigo-700',
  'bg-cyan-100 text-cyan-700',
  'bg-violet-100 text-violet-600',
];

function avatarColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function initials(name: string): string {
  const p = name.trim().split(/\s+/);
  return p.length >= 2 ? (p[0][0] + p[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
}

/* ─── Follow-up helpers ──────────────────────────────────── */

function followUpLabel(dateStr: string, today: string): string {
  if (dateStr < today) {
    const d = Math.round((Date.parse(today) - Date.parse(dateStr)) / 86400000);
    return d === 1 ? '1 day overdue' : `${d} days overdue`;
  }
  if (dateStr === today) return 'Today';
  const d = Math.round((Date.parse(dateStr) - Date.parse(today)) / 86400000);
  if (d === 1) return 'Tomorrow';
  return formatDisplayDate(dateStr);
}

function followUpCls(dateStr: string, today: string): string {
  if (dateStr < today) return 'text-red-500';
  if (dateStr === today) return 'text-amber-500 font-medium';
  return 'text-gray-500';
}

/* ─── Component ──────────────────────────────────────────── */

interface PitchCardProps {
  pitch: PitchRecord;
  onDelete: (id: string) => void;
}

export function PitchCard({ pitch, onDelete }: PitchCardProps) {
  const today = getTodayISO();
  const av = avatarColor(pitch.companyName);
  const ini = initials(pitch.companyName);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handler(e: MouseEvent) {
      if (!(e.target as Element).closest('[data-card-menu]')) {
        setMenuOpen(false);
        setMenuPos(null);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  function toggleMenu(e: React.MouseEvent<HTMLButtonElement>) {
    if (menuOpen) {
      setMenuOpen(false);
      setMenuPos(null);
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      setMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
      setMenuOpen(true);
    }
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card hover:shadow-card-hover transition-shadow overflow-hidden">

        {/* Header */}
        <div className="flex items-start gap-3 p-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-[11px] font-bold shrink-0 ${av}`}>
            {ini}
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h3 className="font-semibold text-[#0A0A0A] text-[15px] leading-tight truncate">{pitch.companyName}</h3>
            {pitch.contactPerson && (
              <p className="text-xs text-gray-400 mt-0.5 truncate">{pitch.contactPerson}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0 pt-0.5">
            <StatusBadge status={pitch.status} />
            <button
              data-card-menu
              onClick={toggleMenu}
              className={`h-7 w-7 flex items-center justify-center rounded-lg transition-colors ${
                menuOpen ? 'text-[#0A0A0A] bg-gray-100' : 'text-gray-300 hover:text-gray-600 hover:bg-gray-100'
              }`}
            >
              <HugeiconsIcon icon={More01Icon} size={14} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Details row */}
        <div className="border-t border-[#F5F5F3] px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {pitch.platform && <PlatformDisplay platform={pitch.platform} />}

          {pitch.datePitched && (
            <span className="text-xs text-gray-400">
              Pitched {formatDisplayDate(pitch.datePitched)}
            </span>
          )}

          {pitch.nextFollowUpDate && (
            <span className={`text-xs flex items-center gap-1 ${followUpCls(pitch.nextFollowUpDate, today)}`}>
              <HugeiconsIcon icon={CalendarDaysIcon} size={11} strokeWidth={1.8} className="shrink-0" />
              {followUpLabel(pitch.nextFollowUpDate, today)}
            </span>
          )}
        </div>

        {/* Next action (if present) */}
        {pitch.nextAction && (
          <div className="px-4 pb-4">
            <div className="bg-[#F8F8F6] rounded-xl px-3 py-2.5 border border-[#EFEFED]">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-300 mb-1">Next Action</p>
              <p className="text-xs text-gray-600 leading-relaxed">{pitch.nextAction}</p>
            </div>
          </div>
        )}
      </div>

      {/* Dropdown portal */}
      {menuOpen && menuPos && createPortal(
        <div
          data-card-menu
          style={{ position: 'fixed', top: menuPos.top, right: menuPos.right, zIndex: 9999 }}
          className="w-36 bg-white border border-[#ECECEC] rounded-xl shadow-pop py-1 overflow-hidden"
        >
          <Link
            href={`/tracker/${pitch.id}/edit`}
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#0A0A0A] hover:bg-gray-50 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            <HugeiconsIcon icon={PencilEdit01Icon} size={13} strokeWidth={1.8} className="text-gray-400 shrink-0" />
            Edit
          </Link>
          <button
            className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
            onClick={() => {
              setMenuOpen(false);
              setMenuPos(null);
              if (confirm(`Delete pitch for ${pitch.companyName}?`)) onDelete(pitch.id);
            }}
          >
            <HugeiconsIcon icon={Delete01Icon} size={13} strokeWidth={1.8} className="shrink-0" />
            Delete
          </button>
        </div>,
        document.body
      )}
    </>
  );
}
