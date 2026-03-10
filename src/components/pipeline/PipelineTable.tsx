'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpDown, ExternalLink } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { Prospect, Contact } from '@/lib/types';
import { daysSinceAction } from '@/lib/utils/bid-aging';
import { formatCurrency } from '@/lib/utils/revenue';
import { SEGMENT_COLORS } from '@/lib/constants';
import { StatusBadge } from './StatusBadge';
import { AgingBadge } from './AgingBadge';

type SortField =
  | 'jpNumber'
  | 'jobName'
  | 'segment'
  | 'assignedTo'
  | 'status'
  | 'workTypes'
  | 'estimatedValue'
  | 'daysSinceAction'
  | 'followUpDueAt';

type SortDirection = 'asc' | 'desc';

interface PipelineTableProps {
  prospects: Prospect[];
  contacts: Contact[];
}

const getContactName = (contactId: string, contacts: Contact[]): string => {
  const contact = contacts.find((c) => c.id === contactId);
  return contact?.name ?? 'Unknown';
};

const parseJpNumber = (jpNumber: string): number => {
  const match = jpNumber.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
};

const isFollowUpOverdue = (followUpDueAt: string | undefined): boolean => {
  if (!followUpDueAt) return false;
  const dueDate = new Date(followUpDueAt);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
};

const formatDate = (dateStr: string | undefined): string => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export function PipelineTable({ prospects, contacts }: PipelineTableProps) {
  const [sortField, setSortField] = useState<SortField>('daysSinceAction');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sorted = useMemo(() => {
    const copy = [...prospects];
    const dir = sortDirection === 'asc' ? 1 : -1;

    copy.sort((a, b) => {
      switch (sortField) {
        case 'jpNumber':
          return (parseJpNumber(a.jpNumber) - parseJpNumber(b.jpNumber)) * dir;
        case 'jobName':
          return a.jobName.localeCompare(b.jobName) * dir;
        case 'segment':
          return a.segment.localeCompare(b.segment) * dir;
        case 'assignedTo':
          return a.assignedTo.localeCompare(b.assignedTo) * dir;
        case 'status':
          return a.status.localeCompare(b.status) * dir;
        case 'workTypes':
          return a.workTypes.join(',').localeCompare(b.workTypes.join(',')) * dir;
        case 'estimatedValue': {
          const aMid = (a.estimatedValueMin + a.estimatedValueMax) / 2;
          const bMid = (b.estimatedValueMin + b.estimatedValueMax) / 2;
          return (aMid - bMid) * dir;
        }
        case 'daysSinceAction': {
          const aDays = daysSinceAction(a.lastActionAt);
          const bDays = daysSinceAction(b.lastActionAt);
          return (aDays - bDays) * dir;
        }
        case 'followUpDueAt': {
          const aDate = a.followUpDueAt ? new Date(a.followUpDueAt).getTime() : 0;
          const bDate = b.followUpDueAt ? new Date(b.followUpDueAt).getTime() : 0;
          return (aDate - bDate) * dir;
        }
        default:
          return 0;
      }
    });

    return copy;
  }, [prospects, sortField, sortDirection]);

  const SortHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <button
      type="button"
      onClick={() => handleSort(field)}
      className="inline-flex items-center gap-1 hover:text-green-deep transition-colors"
    >
      {children}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  );

  const getRowBorderClass = (prospect: Prospect): string => {
    if (prospect.status !== 'Bid sent') return '';
    const days = daysSinceAction(prospect.lastActionAt);
    if (days >= 22) return 'border-l-4 border-l-red-alert';
    if (days >= 8) return 'border-l-4 border-l-amber-warn';
    return '';
  };

  const getRowBgClass = (prospect: Prospect): string => {
    if (prospect.isSpam) return 'bg-light-gray/50 opacity-60';
    return '';
  };

  return (
    <div className="rounded-lg border border-brand-border bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-surface">
            <TableHead>
              <SortHeader field="jpNumber">JP#</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="jobName">Job Name / Client</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="segment">Segment</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="assignedTo">Assigned</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="status">Status</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="workTypes">Work Types</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="estimatedValue">Est. Value</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="daysSinceAction">Days Since Action</SortHeader>
            </TableHead>
            <TableHead>
              <SortHeader field="followUpDueAt">Follow-up Due</SortHeader>
            </TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((prospect) => {
            const contactName = getContactName(prospect.contactId, contacts);
            const days = daysSinceAction(prospect.lastActionAt);
            const overdue = isFollowUpOverdue(prospect.followUpDueAt);
            const segmentColor = SEGMENT_COLORS[prospect.segment] ?? 'light-gray';

            return (
              <TableRow
                key={prospect.id}
                className={`cursor-pointer ${getRowBorderClass(prospect)} ${getRowBgClass(prospect)}`}
              >
                <TableCell className="font-mono text-sm text-navy">
                  <Link href={`/prospects/${prospect.id}`} className="hover:underline">
                    {prospect.jpNumber}
                  </Link>
                </TableCell>
                <TableCell>
                  <Link href={`/prospects/${prospect.id}`} className="block hover:underline">
                    <div className="font-medium text-near-black">{prospect.jobName}</div>
                    <div className="text-xs text-charcoal/60">{contactName}</div>
                  </Link>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-${segmentColor}/10 text-${segmentColor}`}
                  >
                    {prospect.segment}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      prospect.assignedTo === 'Jesse'
                        ? 'bg-blue-info/10 text-blue-info'
                        : prospect.assignedTo === 'Kevin'
                          ? 'bg-green-deep/10 text-green-deep'
                          : 'bg-light-gray text-charcoal'
                    }`}
                  >
                    {prospect.assignedTo}
                  </span>
                </TableCell>
                <TableCell>
                  <StatusBadge status={prospect.status} />
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {prospect.workTypes.length > 0 ? (
                      prospect.workTypes.map((wt) => (
                        <span
                          key={wt}
                          className="inline-flex px-1.5 py-0.5 rounded text-xs bg-surface text-charcoal"
                        >
                          {wt}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-charcoal/40">-</span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-near-black">
                  {prospect.estimatedValueMin === 0 && prospect.estimatedValueMax === 0
                    ? '-'
                    : `${formatCurrency(prospect.estimatedValueMin)} - ${formatCurrency(prospect.estimatedValueMax)}`}
                </TableCell>
                <TableCell>
                  <AgingBadge days={days} />
                </TableCell>
                <TableCell>
                  <span className={overdue ? 'text-red-alert font-medium text-sm' : 'text-sm text-charcoal'}>
                    {formatDate(prospect.followUpDueAt)}
                  </span>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/prospects/${prospect.id}`}
                    className="inline-flex items-center gap-1 text-green-deep hover:text-green-deep/80 text-sm"
                  >
                    View
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
          {sorted.length === 0 && (
            <TableRow>
              <TableCell colSpan={10} className="text-center py-8 text-charcoal/50">
                No prospects match the current filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
