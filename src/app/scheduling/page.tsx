'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { PhaseTracker } from '@/components/scheduling/PhaseTracker';
import { WeatherBadge } from '@/components/scheduling/WeatherBadge';
import { prospects } from '@/lib/data/jp-list-2026';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin } from 'lucide-react';

const activeProjects = prospects.filter(
  (p) =>
    !p.isSpam &&
    p.status !== 'Dead' &&
    p.status !== 'Spam' &&
    p.status !== 'Lost' &&
    (p.status === 'Bid in-progress' || p.status === 'Won'),
);

const sampleProjects = activeProjects.length > 0 ? activeProjects : prospects.filter((p) => !p.isSpam && p.status === 'Bid sent').slice(0, 3);

export default function SchedulingPage() {
  const [selectedId, setSelectedId] = useState<string>(
    sampleProjects[0]?.id ?? '',
  );
  const selected = sampleProjects.find((p) => p.id === selectedId);

  return (
    <AppShell>
      <div className="mb-4 flex items-center gap-3">
        <h3 className="text-sm font-medium text-charcoal">
          Select a project to view phases
        </h3>
        <WeatherBadge />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {sampleProjects.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedId(p.id)}
            className={`rounded-lg border p-4 text-left transition-all ${
              selectedId === p.id
                ? 'border-green-deep bg-green-deep/5 ring-1 ring-green-deep/20'
                : 'border-brand-border bg-white hover:border-green-deep/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="font-medium text-near-black">{p.jobName}</p>
              <Badge
                variant="outline"
                className="text-xs border-brand-border"
              >
                {p.jpNumber}
              </Badge>
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-charcoal/60">
              <MapPin className="h-3 w-3" />
              {p.address || 'TBD'}
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-charcoal/60">
              <Calendar className="h-3 w-3" />
              {p.scope}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="mt-6">
          <PhaseTracker
            projectName={selected.jobName}
            scope={selected.scope}
            currentPhaseIndex={1}
          />
        </div>
      )}

      {!selected && (
        <Card className="mt-6 border-brand-border">
          <CardContent className="py-8 text-center">
            <p className="text-charcoal/60">
              Select a project above to view its phase timeline.
            </p>
          </CardContent>
        </Card>
      )}
    </AppShell>
  );
}
