import { HugeiconsIcon } from '@hugeicons/react';
import { Mail01Icon, BubbleChatIcon, UserGroupIcon, GlobeIcon } from '@hugeicons/core-free-icons';
import type { Platform } from '@/lib/types';

export function PlatformDisplay({ platform }: { platform: Platform }) {
  switch (platform) {
    case 'Email':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <HugeiconsIcon icon={Mail01Icon} size={13} className="text-gray-400" strokeWidth={1.5} />
          Email
        </span>
      );
    case 'LinkedIn':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-4 h-4 bg-[#0A66C2] rounded-[3px] flex items-center justify-center text-white text-[8px] font-bold shrink-0">
            in
          </span>
          LinkedIn
        </span>
      );
    case 'X/Twitter':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-4 h-4 bg-[#0A0A0A] rounded-[3px] flex items-center justify-center text-white text-[9px] font-bold shrink-0">
            X
          </span>
          X
        </span>
      );
    case 'WhatsApp':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <HugeiconsIcon icon={BubbleChatIcon} size={14} className="text-green-500" strokeWidth={1.5} />
          WhatsApp
        </span>
      );
    case 'Referral':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-purple-500" strokeWidth={1.5} />
          Referral
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
          <HugeiconsIcon icon={GlobeIcon} size={13} className="text-gray-400" strokeWidth={1.5} />
          {platform}
        </span>
      );
  }
}
