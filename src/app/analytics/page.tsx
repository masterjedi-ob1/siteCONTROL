'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { prospects } from '@/lib/data/jp-list-2026';
import { STAGE_WEIGHTS } from '@/lib/data/revenue-config';
import type { PipelineStatus, ClientSegment, ReferralSource } from '@/lib/types';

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

const CHART_COLORS = [
  'var(--color-blue-info)',
  'var(--color-green-deep)',
  'var(--color-amber-warn)',
  'var(--color-navy)',
  'var(--color-lime)',
  'var(--color-red-alert)',
  'var(--color-green-mid)',
  'var(--color-charcoal)',
];

const fmtK = (v: number): string => {
  if (v >= 1000) return `$${(v / 1000).toFixed(0)}k`;
  return `$${v}`;
};

export default function AnalyticsPage() {
  const activeProspects = useMemo(
    () => prospects.filter((p) => !p.isSpam && p.status !== 'Spam'),
    [],
  );

  // Pipeline funnel data
  const funnelData = useMemo(() => {
    return STATUS_ORDER.map((status) => {
      const count = activeProspects.filter((p) => p.status === status).length;
      return { status, count };
    });
  }, [activeProspects]);

  // Weighted pipeline by status
  const weightedByStatus = useMemo(() => {
    return STATUS_ORDER.filter((s) => s !== 'Lost' && s !== 'Dead').map((status) => {
      const group = activeProspects.filter((p) => p.status === status);
      const weighted = group.reduce((sum, p) => {
        const mid = (p.estimatedValueMin + p.estimatedValueMax) / 2;
        return sum + mid * STAGE_WEIGHTS[p.status];
      }, 0);
      return { status, weighted: Math.round(weighted) };
    });
  }, [activeProspects]);

  // Revenue by segment
  const segmentData = useMemo(() => {
    const map = new Map<ClientSegment, { total: number; count: number }>();
    for (const p of activeProspects) {
      const entry = map.get(p.segment) ?? { total: 0, count: 0 };
      const mid = (p.estimatedValueMin + p.estimatedValueMax) / 2;
      entry.total += mid;
      entry.count += 1;
      map.set(p.segment, entry);
    }
    return Array.from(map.entries())
      .map(([segment, { total, count }]) => ({ segment, total: Math.round(total), count }))
      .sort((a, b) => b.total - a.total);
  }, [activeProspects]);

  // Referral source breakdown
  const referralData = useMemo(() => {
    const map = new Map<ReferralSource, number>();
    for (const p of activeProspects) {
      map.set(p.referralSource, (map.get(p.referralSource) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeProspects]);

  // Assigned rep breakdown
  const repData = useMemo(() => {
    const map = new Map<string, { count: number; weighted: number }>();
    for (const p of activeProspects) {
      const entry = map.get(p.assignedTo) ?? { count: 0, weighted: 0 };
      const mid = (p.estimatedValueMin + p.estimatedValueMax) / 2;
      entry.count += 1;
      entry.weighted += mid * STAGE_WEIGHTS[p.status];
      map.set(p.assignedTo, entry);
    }
    return Array.from(map.entries())
      .map(([rep, { count, weighted }]) => ({ rep, count, weighted: Math.round(weighted) }))
      .sort((a, b) => b.weighted - a.weighted);
  }, [activeProspects]);

  // Win/Loss summary
  const winLoss = useMemo(() => {
    const won = activeProspects.filter((p) => p.status === 'Won');
    const lost = activeProspects.filter((p) => p.status === 'Lost');
    const wonValue = won.reduce((s, p) => s + (p.contractValue ?? (p.estimatedValueMin + p.estimatedValueMax) / 2), 0);
    const lostValue = lost.reduce((s, p) => s + (p.estimatedValueMin + p.estimatedValueMax) / 2, 0);
    return { wonCount: won.length, lostCount: lost.length, wonValue, lostValue };
  }, [activeProspects]);

  // Scope breakdown
  const scopeData = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of activeProspects) {
      map.set(p.scope, (map.get(p.scope) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([scope, count]) => ({ scope, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeProspects]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-near-black">Analytics</h1>
          <p className="text-sm text-charcoal/60 mt-1">
            Pipeline performance and revenue insights
          </p>
        </div>

        {/* Top KPIs row */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-charcoal/60 uppercase">
                Active Prospects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-near-black">{activeProspects.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-charcoal/60 uppercase">
                Won Deals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-deep">{winLoss.wonCount}</p>
              <p className="text-xs text-charcoal/60">{fmtK(winLoss.wonValue)} value</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-charcoal/60 uppercase">
                Lost Deals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-alert">{winLoss.lostCount}</p>
              <p className="text-xs text-charcoal/60">{fmtK(winLoss.lostValue)} est. value</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-charcoal/60 uppercase">
                Win Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-near-black">
                {winLoss.wonCount + winLoss.lostCount > 0
                  ? `${Math.round((winLoss.wonCount / (winLoss.wonCount + winLoss.lostCount)) * 100)}%`
                  : 'N/A'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 1: Pipeline funnel + Weighted value */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Pipeline Funnel</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnelData} layout="vertical" margin={{ left: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="status" tick={{ fontSize: 12 }} width={80} />
                    <Tooltip />
                    <Bar dataKey="count" fill="var(--color-navy)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Weighted Pipeline Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weightedByStatus} layout="vertical" margin={{ left: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={fmtK} />
                    <YAxis type="category" dataKey="status" tick={{ fontSize: 12 }} width={80} />
                    <Tooltip formatter={(v) => fmtK(Number(v))} />
                    <Bar dataKey="weighted" fill="var(--color-green-deep)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 2: Revenue by Segment + Referral Sources */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Revenue by Segment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={segmentData} margin={{ left: 10, bottom: 40 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="segment" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" />
                    <YAxis tickFormatter={fmtK} />
                    <Tooltip formatter={(v) => fmtK(Number(v))} />
                    <Bar dataKey="total" fill="var(--color-blue-info)" radius={[4, 4, 0, 0]}>
                      {segmentData.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Referral Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={referralData}
                      dataKey="count"
                      nameKey="source"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={({ name, value }) =>
                        `${name} (${value})`
                      }
                    >
                      {referralData.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 3: Rep Performance + Scope breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Rep Pipeline Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {repData.map(({ rep, count, weighted }) => (
                  <div key={rep} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-near-black">{rep}</p>
                      <p className="text-xs text-charcoal/60">{count} prospects</p>
                    </div>
                    <p className="text-sm font-semibold text-green-deep">{fmtK(weighted)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Project Scope Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={scopeData}
                      dataKey="count"
                      nameKey="scope"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, value }) =>
                        `${name} (${value})`
                      }
                    >
                      {scopeData.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
