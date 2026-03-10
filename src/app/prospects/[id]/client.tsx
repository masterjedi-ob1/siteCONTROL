'use client';

import { AppShell } from '@/components/layout/AppShell';
import { ProspectDetail } from '@/components/prospects/ProspectDetail';
import { prospects, contacts } from '@/lib/data/jp-list-2026';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface ProspectDetailClientProps {
  prospectId: string;
}

export function ProspectDetailClient({ prospectId }: ProspectDetailClientProps) {
  const prospect = prospects.find((p) => p.id === prospectId);
  const contact = prospect
    ? contacts.find((c) => c.id === prospect.contactId)
    : undefined;

  if (!prospect || !contact) {
    return (
      <AppShell>
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="text-lg font-semibold text-foreground">Prospect not found</h2>
          <p className="text-sm text-muted-foreground">
            No prospect matches the ID &ldquo;{prospectId}&rdquo;.
          </p>
          <a href="/pipeline">
            <Button variant="outline">
              <ArrowLeft className="size-4" data-icon="inline-start" />
              Back to Pipeline
            </Button>
          </a>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mb-4">
        <a href="/pipeline">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="size-3.5" data-icon="inline-start" />
            Back to Pipeline
          </Button>
        </a>
      </div>
      <ProspectDetail prospect={prospect} contact={contact} />
    </AppShell>
  );
}
