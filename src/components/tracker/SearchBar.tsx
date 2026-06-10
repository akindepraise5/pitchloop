'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Search01Icon } from '@hugeicons/core-free-icons';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={1.8} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      <input
        type="text"
        placeholder="Search companies, contacts, notes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#EBEBEB] rounded-xl text-[#0A0A0A] placeholder:text-gray-400 outline-none focus:border-gray-400 transition-colors"
      />
    </div>
  );
}
