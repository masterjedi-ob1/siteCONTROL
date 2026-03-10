'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { PieLabelRenderProps } from 'recharts';
import { prospects } from '@/lib/data/jp-list-2026';
import type { ReferralSource } from '@/lib/types';

const REFERRAL_COLORS: Record<ReferralSource, string> = {
  'Previous customer': '#0E624C',
  'Online search': '#3498db',
  'Google': '#f39c12',
  'General contractor': '#0C2B4B',
  'Other': '#424242',
  'Direct': '#AEE33B',
};

interface ReferralEntry {
  name: string;
  value: number;
  color: string;
}

function buildReferralData(): ReferralEntry[] {
  const active = prospects.filter((p) => p.status !== 'Spam');

  const countMap = new Map<ReferralSource, number>();
  for (const p of active) {
    const prev = countMap.get(p.referralSource) ?? 0;
    countMap.set(p.referralSource, prev + 1);
  }

  return Array.from(countMap.entries()).map(([source, count]) => ({
    name: source,
    value: count,
    color: REFERRAL_COLORS[source],
  }));
}

export function ReferralBreakdown() {
  const data = buildReferralData();

  return (
    <div className="rounded-lg border border-brand-border bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
        Referral Sources
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius={100}
            innerRadius={50}
            paddingAngle={2}
            label={(props: PieLabelRenderProps) => {
              const n = String(props.name ?? '');
              const v = Number(props.value ?? 0);
              return `${n}: ${v}`;
            }}
            labelLine={false}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #d4ddd9',
              fontSize: '13px',
            }}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            wrapperStyle={{ fontSize: '12px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
