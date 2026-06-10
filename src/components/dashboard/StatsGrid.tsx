interface Stat {
  label: string;
  value: number;
  accent?: string;
}

interface StatsGridProps {
  stats: Stat[];
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(({ label, value, accent }) => (
        <div
          key={label}
          className="bg-white rounded-2xl border border-[#EBEBEB] p-5 hover:border-gray-300 transition-colors"
        >
          <p className={`text-3xl font-bold tracking-tight ${accent ?? 'text-[#0A0A0A]'}`}>
            {value}
          </p>
          <p className="text-xs text-gray-400 mt-1.5 font-medium">{label}</p>
        </div>
      ))}
    </div>
  );
}
