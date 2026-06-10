import { STATUS_COLORS } from '@/lib/constants';
import type { Status } from '@/lib/types';

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${STATUS_COLORS[status]}`}
    >
      {status}
    </span>
  );
}
