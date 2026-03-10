'use client';

import { PipelineStatus } from '@/lib/types';

const STATUS_DOT_COLORS: Record<PipelineStatus, string> = {
  'New': '#3498db',
  'Contacted': '#3498db',
  'Site visit needed': '#f39c12',
  'Bid in-progress': '#f39c12',
  'Bid sent': '#0E624C',
  'Won': '#27ae60',
  'Lost': '#e74c3c',
  'Dead': '#424242',
  'Spam': '#EEEEEE',
};

interface StatusBadgeProps {
  status: PipelineStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const color = STATUS_DOT_COLORS[status];
  const isSpam = status === 'Spam';

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{
        backgroundColor: `${color}1A`,
        color: isSpam ? '#424242' : color,
      }}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {status}
    </span>
  );
}
