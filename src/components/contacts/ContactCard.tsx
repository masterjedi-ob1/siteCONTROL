'use client';

import { Mail, Phone, FolderOpen, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SEGMENT_COLORS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils/revenue';
import type { Contact, Prospect } from '@/lib/types';

interface ContactCardProps {
  contact: Contact;
  linkedProspects: Prospect[];
  isExpanded: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}

const SEGMENT_CLASS_MAP: Record<string, string> = {
  'blue-info': 'bg-blue-info/15 text-blue-info border-blue-info/30',
  'green-deep': 'bg-green-deep/15 text-green-deep border-green-deep/30',
  'amber-warn': 'bg-amber-warn/15 text-amber-warn border-amber-warn/30',
  'red-alert': 'bg-red-alert/15 text-red-alert border-red-alert/30',
  'green-mid': 'bg-green-mid/15 text-green-mid border-green-mid/30',
  'navy': 'bg-navy/15 text-navy border-navy/30',
  'charcoal': 'bg-charcoal/15 text-charcoal border-charcoal/30',
  'light-gray': 'bg-light-gray/15 text-charcoal border-light-gray/60',
};

export function ContactCard({
  contact,
  linkedProspects,
  isExpanded,
  onToggle,
  children,
}: ContactCardProps) {
  const segmentColor = SEGMENT_COLORS[contact.segment];
  const segmentClasses = SEGMENT_CLASS_MAP[segmentColor] ?? SEGMENT_CLASS_MAP['light-gray'];

  const activeProspects = linkedProspects.filter(
    (p) => !p.isSpam && p.status !== 'Dead' && p.status !== 'Spam',
  );

  const totalPotentialValue = activeProspects.reduce(
    (sum, p) => sum + (p.estimatedValueMin + p.estimatedValueMax) / 2,
    0,
  );

  const projectCount = linkedProspects.length;
  const hasMultipleProjects = contact.linkedProspectIds.length > 1;

  return (
    <Card
      className={`cursor-pointer bg-white transition-shadow hover:shadow-md ${
        isExpanded ? 'ring-2 ring-green-deep/40' : ''
      }`}
      onClick={onToggle}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <CardTitle className="text-lg font-bold text-near-black truncate">
              {contact.name}
            </CardTitle>
            {contact.company && (
              <p className="text-sm text-charcoal mt-0.5">{contact.company}</p>
            )}
          </div>
          <Badge className={`shrink-0 border ${segmentClasses}`}>
            {contact.segment}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Email */}
        <div className="flex items-center gap-2 text-sm">
          <Mail className="size-4 shrink-0 text-charcoal" />
          {contact.email ? (
            <span className="text-near-black truncate">{contact.email}</span>
          ) : (
            <span className="italic text-charcoal/50">No email on file</span>
          )}
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 text-sm">
          <Phone className="size-4 shrink-0 text-charcoal" />
          {contact.phone ? (
            <span className="text-near-black">{contact.phone}</span>
          ) : (
            <span className="italic text-charcoal/50">No phone on file</span>
          )}
        </div>

        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant="outline" className="gap-1">
            <FolderOpen className="size-3" />
            {projectCount} {projectCount === 1 ? 'project' : 'projects'}
          </Badge>

          {hasMultipleProjects && (
            <Badge className="bg-blue-info/15 text-blue-info border border-blue-info/30">
              <Layers className="size-3" />
              Multiple projects
            </Badge>
          )}

          {totalPotentialValue > 0 && (
            <Badge variant="secondary" className="font-semibold">
              {formatCurrency(totalPotentialValue)}
            </Badge>
          )}
        </div>

        {/* Expanded content */}
        {isExpanded && children && (
          <div className="pt-2" onClick={(e) => e.stopPropagation()}>
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
