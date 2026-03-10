'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils/revenue';
import { STATUS_COLORS } from '@/lib/constants';
import type { Prospect } from '@/lib/types';

interface LinkedProjectsProps {
  prospects: Prospect[];
}

const STATUS_DOT_MAP: Record<string, string> = {
  'blue-info': 'bg-blue-info',
  'amber-warn': 'bg-amber-warn',
  'green-deep': 'bg-green-deep',
  'green-ok': 'bg-green-deep',
  'red-alert': 'bg-red-alert',
  'charcoal': 'bg-charcoal',
  'light-gray': 'bg-light-gray',
};

const STATUS_TEXT_MAP: Record<string, string> = {
  'blue-info': 'text-blue-info',
  'amber-warn': 'text-amber-warn',
  'green-deep': 'text-green-deep',
  'green-ok': 'text-green-deep',
  'red-alert': 'text-red-alert',
  'charcoal': 'text-charcoal',
  'light-gray': 'text-charcoal/50',
};

export function LinkedProjects({ prospects }: LinkedProjectsProps) {
  const totalValue = prospects.reduce(
    (sum, p) => sum + (p.estimatedValueMin + p.estimatedValueMax) / 2,
    0,
  );

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-near-black">Linked Projects</h4>

      <div className="space-y-1.5">
        {prospects.map((prospect) => {
          const statusColor = STATUS_COLORS[prospect.status];
          const dotClass = STATUS_DOT_MAP[statusColor] ?? 'bg-charcoal';
          const textClass = STATUS_TEXT_MAP[statusColor] ?? 'text-charcoal';

          return (
            <Link
              key={prospect.id}
              href={`/prospects/${prospect.id}`}
              className="flex items-center justify-between rounded-md border border-brand-border bg-surface px-3 py-2 text-sm transition-colors hover:bg-light-gray/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-charcoal shrink-0">
                  {prospect.jpNumber}
                </span>
                <span className="text-near-black truncate">
                  {prospect.jobName}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className={`size-2 rounded-full ${dotClass}`} />
                  <span className={`text-xs ${textClass}`}>
                    {prospect.status}
                  </span>
                </div>
                <span className="text-xs text-charcoal">
                  {formatCurrency(prospect.estimatedValueMin)}&ndash;{formatCurrency(prospect.estimatedValueMax)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <Separator />

      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-charcoal">Total estimated value</span>
        <Badge variant="secondary" className="font-semibold">
          {formatCurrency(totalValue)}
        </Badge>
      </div>
    </div>
  );
}
