'use client';

import { AppShell } from '@/components/layout/AppShell';
import { CrewCard } from '@/components/crews/CrewCard';
import { crews } from '@/lib/data/crews';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function CrewsPage() {
  return (
    <AppShell>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {crews.map((crew) => (
          <CrewCard key={crew.id} crew={crew} />
        ))}
      </div>

      <div className="mt-6">
        <Card className="border-brand-border bg-green-deep/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-green-deep">
              <Lightbulb className="h-5 w-5" />
              AI Crew Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-charcoal">
            <p>
              Based on current pipeline, <strong>Alpha Crew</strong> is best suited for
              the Hawken School project (JP#101) given their new construction and renovation
              specialties.
            </p>
            <p>
              <strong>Delta Crew</strong> should handle the Dye Plumbing repair jobs
              (JP#121, JP#136) as quick-turn assignments.
            </p>
            <p>
              <strong>Bravo Crew</strong> is ideal for the City of Akron resurfacing
              projects (JP#127, JP#131) given their striping specialty.
            </p>
            <p className="text-xs text-charcoal/50 pt-2">
              These are AI-generated suggestions based on crew specialties and project scope.
              Validate with Devin before assigning.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
