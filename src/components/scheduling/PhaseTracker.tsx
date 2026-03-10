'use client';

import { PHASE_TEMPLATES } from '@/lib/constants';
import { ProjectScope } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';

interface PhaseTrackerProps {
  projectName: string;
  scope: ProjectScope;
  currentPhaseIndex?: number;
}

export function PhaseTracker({
  projectName,
  scope,
  currentPhaseIndex = 0,
}: PhaseTrackerProps) {
  const phases = PHASE_TEMPLATES[scope];

  return (
    <Card className="border-brand-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-near-black">
          {projectName}
        </CardTitle>
        <p className="text-sm text-charcoal">
          {scope} — {phases.length} phases
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {phases.map((phase, idx) => {
            const isComplete = idx < currentPhaseIndex;
            const isCurrent = idx === currentPhaseIndex;
            const isFuture = idx > currentPhaseIndex;

            return (
              <div
                key={phase}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                  isCurrent
                    ? 'bg-green-deep/5 font-medium text-green-deep'
                    : isComplete
                      ? 'text-green-ok'
                      : 'text-charcoal/50'
                }`}
              >
                {isComplete && (
                  <CheckCircle2 className="h-4 w-4 text-green-ok" />
                )}
                {isCurrent && <Clock className="h-4 w-4 text-green-deep" />}
                {isFuture && <Circle className="h-4 w-4 text-charcoal/30" />}
                <span>{phase}</span>
                {isCurrent && (
                  <span className="ml-auto text-xs font-normal text-green-deep/60">
                    In progress
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
