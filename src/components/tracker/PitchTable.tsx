'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  PlusSignIcon, More01Icon, PencilEdit01Icon, Delete01Icon,
} from '@hugeicons/core-free-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformDisplay } from '@/components/ui/PlatformDisplay';
import { formatDisplayDate, getTodayISO } from '@/lib/pitch-utils';
import type { PitchRecord } from '@/lib/types';

/* ─── Avatar helpers ───────────────────────────────────── */

const AVATAR_COLORS = [
  'bg-[#0A0A0A]',
  'bg-blue-600',
  'bg-purple-600',
  'bg-teal-600',
  'bg-indigo-600',
  'bg-[#1c1c2e]',
  'bg-emerald-600',
  'bg-rose-500',
  'bg-violet-600',
  'bg-sky-500',
];

function avatarColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  const caps = name.replace(/[^A-Z]/g, '');
  if (caps.length >= 2) return caps.slice(0, 2);
  return name.slice(0, 1).toUpperCase();
}

/* Split "Jane Doe (Head of Design)" / "Jane Doe, CEO" → name + role */
function splitContact(raw: string): { name: string; role?: string } {
  const t = raw.trim();
  const paren = t.match(/^(.+?)\s*\((.+)\)\s*$/);
  if (paren) return { name: paren[1].trim(), role: paren[2].trim() };
  const sep = t.match(/^(.+?)\s*[,–-]\s+(.+)$/);
  if (sep) return { name: sep[1].trim(), role: sep[2].trim() };
  return { name: t };
}

function followUpCls(date: string, today: string): string {
  if (date < today) return 'text-red-500';
  if (date === today) return 'text-amber-500';
  return 'text-gray-500';
}

/* ─── Component ─────────────────────────────────────────── */

interface PitchTableProps {
  pitches: PitchRecord[];
  onDelete: (id: string) => void;
}

/* Shared column header row */
function TableHead() {
  const cls = 'text-left text-[13px] font-normal text-gray-400 py-3.5 px-4';
  return (
    <thead>
      <tr className="border-b border-[#F0F0EE]">
        <th className={`${cls} pl-5`} style={{ width: 200 }}>Company</th>
        <th className={cls} style={{ width: 160 }}>Contact</th>
        <th className={cls} style={{ width: 125 }}>Platform</th>
        <th className={cls} style={{ width: 125 }}>Pitch Type</th>
        <th className={cls} style={{ width: 135 }}>Status</th>
        <th className={cls} style={{ width: 120 }}>Date Pitched</th>
        <th className={cls} style={{ width: 130 }}>Next Follow-up</th>
        <th className={cls} style={{ width: 160 }}>Next Action</th>
        <th className="text-right text-[13px] font-normal text-gray-400 py-3.5 pr-5 pl-4" style={{ width: 80 }}>Actions</th>
      </tr>
    </thead>
  );
}

export function PitchTable({ pitches, onDelete }: PitchTableProps) {
  const today = getTodayISO();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    function handler(e: MouseEvent) {
      if (!(e.target as Element).closest('[data-row-menu]')) {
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

  const openPitch = openMenu ? pitches.find((p) => p.id === openMenu) ?? null : null;

  /* ── Empty state ── */
  if (pitches.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1135px]"><TableHead /></table>
        </div>

        <div className="py-20 flex flex-col items-center text-center gap-6">
          <svg width="280" height="220" viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Soft circular backdrop */}
            <circle cx="140" cy="104" r="84" fill="#F4F4F2" />

            {/* Cloud puffs */}
            <ellipse cx="86" cy="150" rx="20" ry="7" fill="#ECECE8" />
            <ellipse cx="196" cy="158" rx="16" ry="6" fill="#ECECE8" />

            {/* Tray — back rim */}
            <ellipse cx="140" cy="130" rx="58" ry="10" fill="#EAEAE5" stroke="#DCDCD7" strokeWidth="1" />
            {/* Tray — left face */}
            <path d="M82 130 L66 154 L66 182 L82 170 Z" fill="#EFEFEB" stroke="#DCDCD7" strokeWidth="1" strokeLinejoin="round" />
            {/* Tray — right face */}
            <path d="M198 130 L214 154 L214 182 L198 170 Z" fill="#EFEFEB" stroke="#DCDCD7" strokeWidth="1" strokeLinejoin="round" />
            {/* Tray — bottom */}
            <path d="M66 182 L214 182 L198 170 L82 170 Z" fill="#E4E4DE" stroke="#DCDCD7" strokeWidth="1" strokeLinejoin="round" />
            {/* Tray — front face */}
            <path d="M82 130 L198 130 L198 170 L82 170 Z" fill="#FBFBF9" stroke="#DCDCD7" strokeWidth="1.5" />

            {/* Pitchloop swirl on front */}
            <path d="M140 140a8 8 0 1 0 8 8 4.8 4.8 0 1 0-4.8-4.8 2.3 2.3 0 1 1 2.3 2.3"
              stroke="#C8C8C3" strokeWidth="1.6" strokeLinecap="round" fill="none" />

            {/* Paper plane */}
            <path d="M168 86 L214 50 L218 74 L190 78 Z" fill="white" stroke="#C6C6C1" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M214 50 L190 78 L196 84 L218 74 Z" fill="#EFEFEB" stroke="#C6C6C1" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M214 50 L190 78" stroke="#D6D6D1" strokeWidth="1" strokeLinecap="round" />

            {/* Dashed loop trail */}
            <path d="M150 96 C120 84 132 56 156 62 C176 67 172 92 158 86" stroke="#D4D4CF" strokeWidth="1.4" strokeDasharray="4 4" fill="none" strokeLinecap="round" />

            {/* Sparkles */}
            <path d="M96 70 L96 62 M92 66 L100 66" stroke="#CFCFCA" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M226 96 L226 90 M223 93 L229 93" stroke="#CFCFCA" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M62 110 L62 105 M59.5 107.5 L64.5 107.5" stroke="#D6D6D1" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M236 140 L236 135 M233.5 137.5 L238.5 137.5" stroke="#D6D6D1" strokeWidth="1.3" strokeLinecap="round" />
          </svg>

          <div>
            <p className="text-2xl font-bold text-[#0A0A0A] tracking-tight">No pitches tracked yet</p>
            <p className="text-[15px] text-gray-400 mt-2.5 max-w-[320px] leading-relaxed mx-auto">
              Start by adding your first outreach record to keep everything organized.
            </p>
          </div>

          <Link
            href="/tracker/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#222] active:scale-[0.98] shadow-sm transition-all"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={2.5} />
            Add Pitch
          </Link>
        </div>
      </div>
    );
  }

  /* ── Populated table ── */
  return (
    <>
      <div className="bg-white rounded-2xl border border-[#ECECEC] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1135px]">
            <TableHead />
            <tbody className="divide-y divide-[#F4F4F2]">
              {pitches.map((pitch) => {
                const av = avatarColor(pitch.companyName);
                const ini = initials(pitch.companyName);
                const contact = pitch.contactPerson ? splitContact(pitch.contactPerson) : null;

                return (
                  <tr key={pitch.id} className="hover:bg-[#FAFAF8] transition-colors">

                    {/* Company */}
                    <td className="py-4 pl-5 pr-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-bold text-white shrink-0 ${av}`}>
                          {ini}
                        </div>
                        <span className="font-semibold text-[#0A0A0A] text-sm truncate">{pitch.companyName}</span>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-4 px-4">
                      {contact ? (
                        <div className="min-w-0">
                          <p className="text-sm text-[#0A0A0A] truncate leading-tight">{contact.name}</p>
                          {contact.role && (
                            <p className="text-[12px] text-gray-400 truncate leading-tight mt-0.5">{contact.role}</p>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-200 text-sm">—</span>
                      )}
                    </td>

                    {/* Platform */}
                    <td className="py-4 px-4">
                      {pitch.platform
                        ? <PlatformDisplay platform={pitch.platform} />
                        : <span className="text-gray-200 text-sm">—</span>
                      }
                    </td>

                    {/* Pitch Type */}
                    <td className="py-4 px-4">
                      {pitch.pitchType
                        ? <span className="text-sm text-gray-600">{pitch.pitchType}</span>
                        : <span className="text-gray-200 text-sm">—</span>
                      }
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <StatusBadge status={pitch.status} />
                    </td>

                    {/* Date Pitched */}
                    <td className="py-4 px-4">
                      {pitch.datePitched
                        ? <span className="text-sm text-gray-500 whitespace-nowrap">{formatDisplayDate(pitch.datePitched)}</span>
                        : <span className="text-gray-300 text-sm">—</span>
                      }
                    </td>

                    {/* Next Follow-up */}
                    <td className="py-4 px-4">
                      {pitch.nextFollowUpDate
                        ? <span className={`text-sm whitespace-nowrap ${followUpCls(pitch.nextFollowUpDate, today)}`}>{formatDisplayDate(pitch.nextFollowUpDate)}</span>
                        : <span className="text-gray-300 text-sm">—</span>
                      }
                    </td>

                    {/* Next Action */}
                    <td className="py-4 px-4">
                      {pitch.nextAction
                        ? <span className="text-sm text-gray-500 line-clamp-1">{pitch.nextAction}</span>
                        : <span className="text-gray-300 text-sm">—</span>
                      }
                    </td>

                    {/* Actions */}
                    <td className="py-4 pr-5 pl-4">
                      <div className="flex justify-end">
                        <button
                          data-row-menu
                          onClick={(e) => toggleMenu(e, pitch.id)}
                          className={`h-7 w-7 flex items-center justify-center rounded-lg transition-colors ${
                            openMenu === pitch.id
                              ? 'text-[#0A0A0A] bg-gray-100'
                              : 'text-gray-300 hover:text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <HugeiconsIcon icon={More01Icon} size={16} strokeWidth={1.8} />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-[#F0F0EE] px-5 py-3">
          <p className="text-[11px] text-gray-300 font-medium">
            {pitches.length} {pitches.length === 1 ? 'pitch tracked' : 'pitches tracked'}
          </p>
        </div>
      </div>

      {/* Dropdown portal */}
      {openPitch && menuPos && createPortal(
        <div
          data-row-menu
          style={{ position: 'fixed', top: menuPos.top, right: menuPos.right, zIndex: 9999 }}
          className="w-36 bg-white border border-[#ECECEC] rounded-xl shadow-pop py-1 overflow-hidden"
        >
          <Link
            href={`/tracker/${openPitch.id}/edit`}
            className="flex items-center gap-2 px-3 py-2.5 text-sm text-[#0A0A0A] hover:bg-gray-50 transition-colors"
            onClick={() => setOpenMenu(null)}
          >
            <HugeiconsIcon icon={PencilEdit01Icon} size={13} strokeWidth={1.8} className="text-gray-400 shrink-0" />
            Edit
          </Link>
          <button
            className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
            onClick={() => {
              const id = openPitch.id;
              const name = openPitch.companyName;
              setOpenMenu(null);
              setMenuPos(null);
              if (confirm(`Delete pitch for ${name}?`)) onDelete(id);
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
