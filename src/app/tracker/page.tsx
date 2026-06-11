'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { PlusSignIcon, Search01Icon, SlidersHorizontalIcon, ArrowUpDownIcon, LayoutGridIcon } from '@hugeicons/core-free-icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { PitchCardList } from '@/components/tracker/PitchCardList';
import { PitchTable } from '@/components/tracker/PitchTable';
import { usePitches } from '@/hooks/usePitches';
import { STATUS_OPTIONS, PLATFORM_OPTIONS } from '@/lib/constants';
import { getTodayISO } from '@/lib/pitch-utils';
import type { Status, Platform } from '@/lib/types';

type FollowUpFilter = 'All' | 'Due Today' | 'Overdue' | 'Upcoming' | 'Not Set';
type SortOption = 'Newest' | 'Oldest' | 'A-Z';

export default function TrackerPage() {
  const { pitches, deletePitch } = usePitches();
  const [search, setSearch]                   = useState('');
  const [statusFilter, setStatusFilter]       = useState<Status | 'All'>('All');
  const [platformFilter, setPlatformFilter]   = useState<Platform | 'All'>('All');
  const [followUpFilter, setFollowUpFilter]   = useState<FollowUpFilter>('All');
  const [sortOption, setSortOption]           = useState<SortOption>('Newest');

  const today = getTodayISO();

  const filtered = pitches
    .filter((p) => statusFilter === 'All' || p.status === statusFilter)
    .filter((p) => platformFilter === 'All' || p.platform === platformFilter)
    .filter((p) => {
      if (followUpFilter === 'All') return true;
      if (followUpFilter === 'Due Today') return p.nextFollowUpDate === today;
      if (followUpFilter === 'Overdue') return !!p.nextFollowUpDate && p.nextFollowUpDate < today;
      if (followUpFilter === 'Upcoming') return !!p.nextFollowUpDate && p.nextFollowUpDate > today;
      if (followUpFilter === 'Not Set') return !p.nextFollowUpDate;
      return true;
    })
    .filter((p) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        p.companyName.toLowerCase().includes(q) ||
        (p.contactPerson?.toLowerCase().includes(q) ?? false) ||
        (p.notes?.toLowerCase().includes(q) ?? false) ||
        (p.nextAction?.toLowerCase().includes(q) ?? false)
      );
    })
    .sort((a, b) => {
      if (sortOption === 'Newest') return b.updatedAt.localeCompare(a.updatedAt);
      if (sortOption === 'Oldest') return a.updatedAt.localeCompare(b.updatedAt);
      if (sortOption === 'A-Z') return a.companyName.localeCompare(b.companyName);
      return 0;
    });

  const activeFilterCount = [
    statusFilter !== 'All',
    platformFilter !== 'All',
    followUpFilter !== 'All',
    search.trim() !== '',
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  function clearAll() {
    setSearch('');
    setStatusFilter('All');
    setPlatformFilter('All');
    setFollowUpFilter('All');
    setSortOption('Newest');
  }

  return (
    <div className="p-4 md:p-6 xl:p-8 space-y-5 max-w-[1400px] mx-auto">

      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-1.5 text-xs text-gray-400 pt-1">
        <HugeiconsIcon icon={LayoutGridIcon} size={13} strokeWidth={1.8} />
        <span>Pitch Tracker</span>
      </div>

      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] md:text-[32px] font-bold text-[#0A0A0A] tracking-tight leading-tight">
            Pitch Tracker
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Track every pitch, follow-up, and client opportunity in one clean workspace.
          </p>
        </div>
        <Link
          href="/tracker/new"
          className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-[#222] active:scale-[0.98] shadow-sm transition-all shrink-0 mt-0.5"
        >
          <HugeiconsIcon icon={PlusSignIcon} size={15} strokeWidth={2.5} />
          Add Pitch
        </Link>
      </div>

      {/* ── Filter bar ── */}
      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">

        {/* Search */}
        <div className="relative flex-1 min-w-0 max-w-sm">
          <HugeiconsIcon
            icon={Search01Icon}
            size={15}
            strokeWidth={1.8}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search pitches, companies, or contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 h-[42px] text-sm bg-white border border-[#E8E8E8] rounded-xl text-[#0A0A0A] placeholder:text-gray-400 outline-none focus:border-gray-400 transition-colors"
          />
        </div>

        {/* Filter controls */}
        <div className="flex gap-2 items-center flex-wrap">

          {/* Status */}
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as Status | 'All')}>
            <SelectTrigger className={`h-[42px] px-3.5 bg-white text-sm rounded-xl w-auto min-w-[105px] gap-1 ${statusFilter !== 'All' ? 'border-[#0A0A0A] text-[#0A0A0A] font-medium border-[1.5px]' : 'border-[#E8E8E8] text-gray-600'}`}>
              {statusFilter === 'All' ? 'Status' : statusFilter}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All statuses</SelectItem>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Platform */}
          <Select value={platformFilter} onValueChange={(v) => setPlatformFilter(v as Platform | 'All')}>
            <SelectTrigger className={`h-[42px] px-3.5 bg-white text-sm rounded-xl w-auto min-w-[105px] gap-1 ${platformFilter !== 'All' ? 'border-[#0A0A0A] text-[#0A0A0A] font-medium border-[1.5px]' : 'border-[#E8E8E8] text-gray-600'}`}>
              {platformFilter === 'All' ? 'Platform' : platformFilter}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All platforms</SelectItem>
              {PLATFORM_OPTIONS.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Follow-up */}
          <Select value={followUpFilter} onValueChange={(v) => setFollowUpFilter(v as FollowUpFilter)}>
            <SelectTrigger className={`h-[42px] px-3.5 bg-white text-sm rounded-xl w-auto min-w-[112px] gap-1 ${followUpFilter !== 'All' ? 'border-[#0A0A0A] text-[#0A0A0A] font-medium border-[1.5px]' : 'border-[#E8E8E8] text-gray-600'}`}>
              {followUpFilter === 'All' ? 'Follow-up' : followUpFilter}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All follow-ups</SelectItem>
              <SelectItem value="Due Today">Due Today</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
              <SelectItem value="Upcoming">Upcoming</SelectItem>
              <SelectItem value="Not Set">Not Set</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortOption} onValueChange={(v) => setSortOption(v as SortOption)}>
            <SelectTrigger className="h-[42px] px-3.5 bg-white border-[#E8E8E8] text-sm rounded-xl w-auto min-w-[140px] gap-1 text-gray-600">
              <span className="flex items-center gap-1.5">
                <HugeiconsIcon icon={ArrowUpDownIcon} size={13} strokeWidth={1.8} className="text-gray-500 shrink-0" />
                Sort: {sortOption}
              </span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Newest">Newest First</SelectItem>
              <SelectItem value="Oldest">Oldest First</SelectItem>
              <SelectItem value="A-Z">A to Z</SelectItem>
            </SelectContent>
          </Select>

          {/* Filters button — clears all when active, inert indicator when not */}
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearAll}
              className="h-[42px] px-3.5 flex items-center gap-1.5 rounded-xl border border-[1.5px] border-[#0A0A0A] text-sm font-medium text-[#0A0A0A] bg-white transition-colors hover:bg-gray-50 whitespace-nowrap"
            >
              <HugeiconsIcon icon={SlidersHorizontalIcon} size={14} strokeWidth={1.8} />
              Filters ({activeFilterCount})
            </button>
          ) : (
            <span className="h-[42px] px-3.5 flex items-center gap-1.5 rounded-xl border border-[#E8E8E8] text-sm text-gray-400 bg-white whitespace-nowrap select-none">
              <HugeiconsIcon icon={SlidersHorizontalIcon} size={14} strokeWidth={1.8} />
              Filters
            </span>
          )}

          {/* Mobile Add */}
          <Link
            href="/tracker/new"
            className="sm:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A0A0A] text-white text-sm font-medium"
          >
            <HugeiconsIcon icon={PlusSignIcon} size={14} strokeWidth={2.5} />
            Add
          </Link>
        </div>
      </div>

      {/* Result count */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 -mt-2">
          <p className="text-xs text-gray-400">
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'} found
          </p>
          <button onClick={clearAll} className="text-xs text-gray-400 hover:text-[#0A0A0A] font-medium transition-colors">
            · Clear all
          </button>
        </div>
      )}

      {/* ── Mobile / tablet cards ── */}
      <div className="lg:hidden">
        <PitchCardList pitches={filtered} onDelete={deletePitch} />
      </div>

      {/* ── Desktop table (lg+) ── */}
      <div className="hidden lg:block">
        <PitchTable pitches={filtered} onDelete={deletePitch} />
      </div>

    </div>
  );
}
