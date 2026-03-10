'use client';

import { useState } from 'react';
import { Prospect, Contact } from '@/lib/types';
import { daysSinceAction, agingColor, isOverdue } from '@/lib/utils/bid-aging';
import { formatCurrency } from '@/lib/utils/revenue';
import { STATUS_COLORS, SEGMENT_COLORS } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { EmailDraftModal } from '@/components/prospects/EmailDraftModal';
import { prospects as allProspects } from '@/lib/data/jp-list-2026';
import {
  Clock,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  CalendarClock,
  Link2,
  AlertTriangle,
  User,
} from 'lucide-react';

interface ProspectDetailProps {
  prospect: Prospect;
  contact: Contact;
}

const statusBadgeClass = (status: string): string => {
  const color = STATUS_COLORS[status as keyof typeof STATUS_COLORS] ?? 'light-gray';
  return `bg-${color}/15 text-${color} border-${color}/30`;
};

const segmentBadgeClass = (segment: string): string => {
  const color = SEGMENT_COLORS[segment as keyof typeof SEGMENT_COLORS] ?? 'light-gray';
  return `bg-${color}/15 text-${color} border-${color}/30`;
};

const agingBadgeClass = (color: 'green' | 'amber' | 'red'): string => {
  const map = {
    green: 'bg-green-ok/15 text-green-ok border-green-ok/30',
    amber: 'bg-amber-warn/15 text-amber-warn border-amber-warn/30',
    red: 'bg-red-alert/15 text-red-alert border-red-alert/30',
  };
  return map[color];
};

export function ProspectDetail({ prospect, contact }: ProspectDetailProps) {
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  const days = daysSinceAction(prospect.lastActionAt);
  const aging = agingColor(days);
  const overdue = isOverdue(prospect);

  const linkedProspects = prospect.isDuplicate || (allProspects.some(
    (p) => p.duplicateOfId === prospect.id,
  ))
    ? allProspects.filter(
        (p) => p.id !== prospect.id && (
          p.duplicateOfId === prospect.id ||
          p.id === prospect.duplicateOfId ||
          (prospect.duplicateOfId && p.duplicateOfId === prospect.duplicateOfId)
        ),
      )
    : [];

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left panel: Prospect Info (2/3 width on desktop) */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Status + Assignment header */}
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={statusBadgeClass(prospect.status)}>
                  {prospect.status}
                </Badge>
                <Badge variant="outline">
                  {prospect.assignedTo === 'Unassigned'
                    ? 'Unassigned'
                    : `Assigned to ${prospect.assignedTo}`}
                </Badge>
                <Badge className={segmentBadgeClass(prospect.segment)}>
                  {prospect.segment}
                </Badge>
                {prospect.isDuplicate && (
                  <Badge variant="destructive">Duplicate</Badge>
                )}
              </div>
              <CardTitle className="mt-2 text-xl">
                {prospect.jobName}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {prospect.jpNumber}
                </span>
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col gap-4">
                {/* Address */}
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <span>{prospect.address || 'No address on file'}</span>
                </div>

                {/* Work types */}
                {prospect.workTypes.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {prospect.workTypes.map((wt) => (
                      <Badge key={wt} variant="secondary">
                        {wt}
                      </Badge>
                    ))}
                    <Badge variant="outline">{prospect.scope}</Badge>
                  </div>
                )}

                <Separator />

                {/* Revenue estimate */}
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Revenue Estimate
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-foreground">
                      {formatCurrency(prospect.estimatedValueMin)} &ndash; {formatCurrency(prospect.estimatedValueMax)}
                    </span>
                    <Badge variant="outline" className="capitalize">
                      {prospect.revenueConfidence}
                    </Badge>
                  </div>
                  {prospect.contractValue !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      Contract value: {formatCurrency(prospect.contractValue)}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Bid Aging */}
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Bid Aging
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${agingBadgeClass(aging)}`}>
                      <Clock className="size-4" />
                      {days} day{days !== 1 ? 's' : ''} since last action
                    </div>
                  </div>
                </div>

                {/* Follow-up due */}
                {prospect.followUpDueAt && (
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarClock className={`size-4 ${overdue ? 'text-red-alert' : 'text-muted-foreground'}`} />
                    <span className={overdue ? 'font-medium text-red-alert' : 'text-muted-foreground'}>
                      Follow-up due: {new Date(prospect.followUpDueAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {overdue && (
                        <span className="ml-1.5 inline-flex items-center gap-1">
                          <AlertTriangle className="size-3" />
                          Overdue
                        </span>
                      )}
                    </span>
                  </div>
                )}

                <Separator />

                {/* Description */}
                {prospect.description && (
                  <div className="flex flex-col gap-1">
                    <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Description
                    </div>
                    <p className="text-sm text-foreground">{prospect.description}</p>
                  </div>
                )}

                {/* Referral */}
                <div className="flex flex-col gap-1">
                  <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Referral Source
                  </div>
                  <p className="text-sm text-foreground">
                    {prospect.referralSource}
                    {prospect.referralDetail && (
                      <span className="text-muted-foreground"> ({prospect.referralDetail})</span>
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="size-4" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2 text-sm">
                <div className="font-medium">{contact.name}</div>
                {contact.company && (
                  <div className="text-muted-foreground">{contact.company}</div>
                )}
                {contact.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="size-3.5 text-muted-foreground" />
                    <span>{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="size-3.5 text-muted-foreground" />
                    <span>{contact.phone}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right panel: Activity Timeline */}
        <div className="flex flex-col gap-6">
          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button
                  className="w-full justify-start"
                  onClick={() => setEmailModalOpen(true)}
                >
                  <Mail className="size-4" data-icon="inline-start" />
                  Draft Email
                </Button>
                <Button variant="outline" className="w-full justify-start" disabled>
                  <MessageSquare className="size-4" data-icon="inline-start" />
                  Log Contact
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Communication Log */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Communication Log</CardTitle>
            </CardHeader>
            <CardContent>
              {prospect.communications.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-6 text-center">
                  <MessageSquare className="size-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">
                    No communications logged yet
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {prospect.communications.map((comm) => (
                    <div key={comm.id} className="flex flex-col gap-1 rounded-md border p-2 text-sm">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {comm.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(comm.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      {comm.subject && (
                        <div className="font-medium">{comm.subject}</div>
                      )}
                      <p className="text-muted-foreground">{comm.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Linked Prospects */}
          {linkedProspects.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Link2 className="size-4" />
                  Linked Prospects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {linkedProspects.map((lp) => (
                    <a
                      key={lp.id}
                      href={`/prospects/${lp.id}`}
                      className="flex items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <div>
                        <div className="font-medium">{lp.jobName}</div>
                        <div className="text-xs text-muted-foreground">{lp.jpNumber}</div>
                      </div>
                      <Badge className={statusBadgeClass(lp.status)} >
                        {lp.status}
                      </Badge>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Email Draft Modal */}
      <EmailDraftModal
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        prospect={prospect}
        contact={contact}
      />
    </>
  );
}
