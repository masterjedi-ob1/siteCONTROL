'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';
import { prospects } from '@/lib/data/jp-list-2026';
import type { PipelineStatus } from '@/lib/types';

const STATUS_ORDER: PipelineStatus[] = [
  'New',
  'Contacted',
  'Site visit needed',
  'Bid in-progress',
  'Bid sent',
  'Won',
  'Lost',
  'Dead',
];

interface FunnelEntry {
  status: string;
  count: number;
}

function buildFunnelData(): FunnelEntry[] {
  const active = prospects.filter((p) => p.status !== 'Spam');

  const countMap = new Map<PipelineStatus, number>();
  for (const status of STATUS_ORDER) {
    countMap.set(status, 0);
  }
  for (const p of active) {
    const prev = countMap.get(p.status) ?? 0;
    countMap.set(p.status, prev + 1);
  }

  return STATUS_ORDER.map((status) => ({
    status,
    count: countMap.get(status) ?? 0,
  }));
}

const BAR_COLOR = '#0E624C';

export function PipelineFunnel() {
  const data = buildFunnelData();

  return (
    <div className="rounded-lg border border-brand-border bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
        Pipeline by Status
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 40, bottom: 0, left: 0 }}
        >
          <XAxis type="number" allowDecimals={false} hide />
          <YAxis
            type="category"
            dataKey="status"
            width={130}
            tick={{ fontSize: 12, fill: '#424242' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(14,98,76,0.06)' }}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #d4ddd9',
              fontSize: '13px',
            }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={22}>
            {data.map((entry) => (
              <Cell key={entry.status} fill={BAR_COLOR} />
            ))}
            <LabelList
              dataKey="count"
              position="right"
              style={{ fontSize: '12px', fill: '#424242', fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
