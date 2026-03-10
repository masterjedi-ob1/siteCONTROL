'use client';

import { CloudOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function WeatherBadge() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Badge
            variant="outline"
            className="cursor-default border-brand-border text-charcoal/40"
          />
        }
      >
        <CloudOff className="mr-1 h-3 w-3" />
        Weather intel
      </TooltipTrigger>
      <TooltipContent>
        <p>Weather-aware scheduling coming in Phase 4</p>
      </TooltipContent>
    </Tooltip>
  );
}
