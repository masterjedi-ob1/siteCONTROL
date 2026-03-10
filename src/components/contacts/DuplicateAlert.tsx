'use client';

import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { Contact } from '@/lib/types';

interface DuplicateAlertProps {
  contact: Contact;
  primaryContact?: Contact;
}

export function DuplicateAlert({ contact, primaryContact }: DuplicateAlertProps) {
  if (contact.isPrimary) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-amber-warn/40 bg-amber-warn/10 px-3 py-2">
      <div className="flex items-center gap-2 text-sm text-amber-warn">
        <AlertTriangle className="size-4 shrink-0" />
        <span>
          This may be a duplicate of{' '}
          <strong>{primaryContact?.name ?? 'another contact'}</strong>.
          {' '}Review and merge.
        </span>
      </div>

      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline" size="sm" disabled className="shrink-0" />}
        >
          Merge
        </TooltipTrigger>
        <TooltipContent>Coming in Phase 2</TooltipContent>
      </Tooltip>
    </div>
  );
}
