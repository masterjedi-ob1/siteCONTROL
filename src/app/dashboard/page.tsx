'use client';

import {
  DollarSign,
  TrendingUp,
  FileText,
  AlertTriangle,
  Clock,
  Trophy,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { PipelineFunnel } from '@/components/dashboard/PipelineFunnel';
import { ReferralBreakdown } from '@/components/dashboard/ReferralBreakdown';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { prospects } from '@/lib/data/jp-list-2026';
import { calculateWeightedPipeline, formatCurrency } from '@/lib/utils/revenue';
import { daysSinceAction, isOverdue } from '@/lib/utils/bid-aging';

function computeKpis() {
  const active = prospects.filter(
    (p) => p.status !== 'Spam' && p.status !== 'Dead',
  );

  // Active Pipeline Value: sum of (min+max)/2 for non-spam non-dead
  const activePipelineValue = active.reduce(
    (sum, p) => sum + (p.estimatedValueMin + p.estimatedValueMax) / 2,
    0,
  );

  // Weighted Pipeline (uses full prospects array; function filters internally)
  const weightedPipeline = calculateWeightedPipeline(prospects);

  // Open Bids
  const openBids = prospects.filter((p) => p.status === 'Bid sent').length;

  // Overdue Follow-Ups
  const overdueCount = prospects.filter((p) => isOverdue(p)).length;

  // Bids Aging 22+ Days
  const agingBids = prospects.filter(
    (p) => p.status === 'Bid sent' && daysSinceAction(p.lastActionAt) >= 22,
  ).length;

  // Won This Quarter
  const wonCount = prospects.filter((p) => p.status === 'Won').length;

  return {
    activePipelineValue,
    weightedPipeline,
    openBids,
    overdueCount,
    agingBids,
    wonCount,
  };
}

export default function DashboardPage() {
  const kpis = computeKpis();

  return (
    <AppShell alertCount={kpis.overdueCount}>
      {/* KPI Cards: 2x3 grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          label="Active Pipeline Value"
          value={formatCurrency(kpis.activePipelineValue)}
          subtext="Midpoint of all active prospects"
          icon={<DollarSign size={20} />}
          accentColor="var(--color-green-deep)"
        />
        <KpiCard
          label="Weighted Pipeline"
          value={formatCurrency(kpis.weightedPipeline)}
          subtext="Stage-weighted expected revenue"
          icon={<TrendingUp size={20} />}
          accentColor="var(--color-green-deep)"
        />
        <KpiCard
          label="Open Bids"
          value={String(kpis.openBids)}
          subtext="Bids awaiting response"
          icon={<FileText size={20} />}
          accentColor="var(--color-green-deep)"
        />
        <KpiCard
          label="Overdue Follow-Ups"
          value={String(kpis.overdueCount)}
          subtext="Past follow-up due date"
          icon={<AlertTriangle size={20} />}
          accentColor="var(--color-amber-warn)"
          alert={kpis.overdueCount > 0}
        />
        <KpiCard
          label="Bids Aging 22+ Days"
          value={String(kpis.agingBids)}
          subtext="Sent bids with no activity 22+ days"
          icon={<Clock size={20} />}
          accentColor="var(--color-red-alert)"
          alert={kpis.agingBids > 0}
        />
        <KpiCard
          label="Won This Quarter"
          value={String(kpis.wonCount)}
          subtext="Deals closed this quarter"
          icon={<Trophy size={20} />}
          accentColor="var(--color-green-ok)"
        />
      </div>

      {/* Charts row: Pipeline Funnel + Referral Breakdown */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PipelineFunnel />
        <ReferralBreakdown />
      </div>

      {/* Activity Feed */}
      <div className="mt-6">
        <ActivityFeed />
      </div>
    </AppShell>
  );
}
