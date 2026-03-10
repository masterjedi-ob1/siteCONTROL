'use client';

import Link from 'next/link';
import { prospects, contacts } from '@/lib/data/jp-list-2026';
import type { PipelineStatus } from '@/lib/types';

const STATUS_DOT_COLORS: Record<PipelineStatus, string> = {
  'New': '#3498db',
  'Contacted': '#0C2B4B',
  'Site visit needed': '#f39c12',
  'Bid in-progress': '#0E624C',
  'Bid sent': '#AEE33B',
  'Won': '#27ae60',
  'Lost': '#e74c3c',
  'Dead': '#424242',
  'Spam': '#999999',
};

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function contactName(contactId: string): string {
  const c = contacts.find((ct) => ct.id === contactId);
  return c ? c.name : 'Unknown';
}

export function ActivityFeed() {
  const sorted = [...prospects]
    .sort(
      (a, b) =>
        new Date(b.leadEnteredAt).getTime() -
        new Date(a.leadEnteredAt).getTime(),
    )
    .slice(0, 10);

  return (
    <div className="rounded-lg border border-brand-border bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-charcoal">
        Recent Activity
      </h3>

      <ul className="divide-y divide-brand-border">
        {sorted.map((p) => (
          <li key={p.id}>
            <Link
              href={`/prospects/${p.id}`}
              className="flex items-center gap-3 py-3 transition-colors hover:bg-surface"
            >
              {/* Status dot */}
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: STATUS_DOT_COLORS[p.status] }}
              />

              {/* Status text */}
              <span
                className="w-28 shrink-0 truncate text-xs font-medium text-charcoal"
              >
                {p.status}
              </span>

              {/* Job name */}
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-near-black">
                {p.jobName}
              </span>

              {/* Contact name */}
              <span className="hidden w-36 shrink-0 truncate text-xs text-charcoal sm:inline">
                {contactName(p.contactId)}
              </span>

              {/* Date */}
              <span className="w-16 shrink-0 text-right text-xs text-charcoal">
                {formatShortDate(p.leadEnteredAt)}
              </span>

              {/* Segment badge */}
              <span className="hidden shrink-0 rounded-full bg-light-gray px-2 py-0.5 text-[11px] font-medium text-charcoal md:inline">
                {p.segment}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
