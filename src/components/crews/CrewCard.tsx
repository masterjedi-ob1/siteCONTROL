'use client';

import { Crew } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Wrench } from 'lucide-react';

interface CrewCardProps {
  crew: Crew;
}

export function CrewCard({ crew }: CrewCardProps) {
  return (
    <Card className="border-brand-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-near-black">
            {crew.name}
          </CardTitle>
          <Badge
            variant={crew.isAvailable ? 'default' : 'secondary'}
            className={
              crew.isAvailable
                ? 'bg-green-ok/10 text-green-ok'
                : 'bg-charcoal/10 text-charcoal'
            }
          >
            {crew.isAvailable ? 'Available' : 'Unavailable'}
          </Badge>
        </div>
        <p className="text-sm text-charcoal">Foreman: {crew.foreman}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-charcoal">
          <Users className="h-4 w-4" />
          <span>{crew.members.length} members</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {crew.specialties.map((s) => (
            <Badge
              key={s}
              variant="outline"
              className="text-xs border-brand-border text-charcoal"
            >
              <Wrench className="mr-1 h-3 w-3" />
              {s}
            </Badge>
          ))}
        </div>

        <div className="mt-3">
          <p className="mb-1 text-xs font-medium uppercase text-charcoal/60">
            Capacity
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-light-gray">
            <div
              className="h-full rounded-full bg-green-deep transition-all"
              style={{
                width: crew.currentProjectId ? '75%' : '0%',
              }}
            />
          </div>
          <p className="mt-1 text-xs text-charcoal/60">
            {crew.currentProjectId ? 'Assigned to project' : 'No active project'}
          </p>
        </div>

        <div className="mt-3">
          <p className="mb-1 text-xs font-medium uppercase text-charcoal/60">
            Team
          </p>
          <div className="space-y-1">
            {crew.members.map((m) => (
              <div key={m.id} className="flex items-center justify-between text-xs">
                <span className="text-near-black">{m.name}</span>
                <span className="text-charcoal/60">{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
