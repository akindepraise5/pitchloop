'use client';

import {
  Area, AreaChart, Line, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';

export interface OutreachPoint {
  month: string;
  pitches: number;
  replies: number;
}

interface DotProps {
  cx?: number;
  cy?: number;
  index?: number;
}

export function OutreachChart({ data }: { data: OutreachPoint[] }) {
  const maxPitches = Math.max(...data.map((d) => d.pitches), 0);
  const top = Math.max(10, Math.ceil(maxPitches / 10) * 10);
  const lastIndex = data.length - 1;

  /* Orange accent dot on the final data point only */
  const renderEndDot = (props: DotProps) => {
    const { cx, cy, index } = props;
    if (index !== lastIndex || cx == null || cy == null) {
      return <g key={`dot-${index}`} />;
    }
    return (
      <g key={`dot-${index}`}>
        <circle cx={cx} cy={cy} r={6} fill="#F97316" fillOpacity={0.18} />
        <circle cx={cx} cy={cy} r={3.5} fill="#F97316" stroke="#fff" strokeWidth={1.5} />
      </g>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={210}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="pitchArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A0A0A" stopOpacity={0.12} />
            <stop offset="92%" stopColor="#0A0A0A" stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid vertical={false} stroke="#F2F2F0" strokeWidth={1} />

        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          dy={8}
        />
        <YAxis
          domain={[0, top]}
          tickCount={6}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          width={34}
        />

        <Tooltip
          cursor={{ stroke: '#E5E5E5', strokeWidth: 1 }}
          contentStyle={{
            borderRadius: 12,
            border: '1px solid #E8E8E8',
            fontSize: 12,
            boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
            padding: '8px 12px',
          }}
          labelStyle={{ color: '#0A0A0A', fontWeight: 600, marginBottom: 2 }}
        />

        {/* Replies — dashed comparison line */}
        <Line
          type="monotone"
          dataKey="replies"
          name="Replies"
          stroke="#CBD5E1"
          strokeWidth={1.5}
          strokeDasharray="5 4"
          dot={false}
        />

        {/* Pitches — primary filled area */}
        <Area
          type="monotone"
          dataKey="pitches"
          name="Pitches"
          stroke="#0A0A0A"
          strokeWidth={2}
          fill="url(#pitchArea)"
          dot={renderEndDot}
          activeDot={{ r: 4, fill: '#0A0A0A' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
