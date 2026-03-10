'use client';

import { Search } from 'lucide-react';
import { PipelineStatus, ClientSegment, WorkType } from '@/lib/types';

const ALL_STATUSES: PipelineStatus[] = [
  'New',
  'Contacted',
  'Site visit needed',
  'Bid in-progress',
  'Bid sent',
  'Won',
  'Lost',
  'Dead',
];

const ALL_SEGMENTS: ClientSegment[] = [
  'Municipality',
  'School',
  'Residential',
  'YMCA',
  'Athletic Club',
  'General Contractor',
  'Commercial',
  'Other',
];

const ALL_WORK_TYPES: WorkType[] = [
  'Tennis',
  'Pickleball',
  'Basketball',
  'Track',
  'Other',
];

interface FilterBarProps {
  statusFilter: PipelineStatus[];
  onStatusChange: (statuses: PipelineStatus[]) => void;
  assignedFilter: string;
  onAssignedChange: (val: string) => void;
  segmentFilter: string;
  onSegmentChange: (val: string) => void;
  workTypeFilter: string;
  onWorkTypeChange: (val: string) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  showSpam: boolean;
  onShowSpamChange: (val: boolean) => void;
}

export function FilterBar({
  statusFilter,
  onStatusChange,
  assignedFilter,
  onAssignedChange,
  segmentFilter,
  onSegmentChange,
  workTypeFilter,
  onWorkTypeChange,
  searchQuery,
  onSearchChange,
  showSpam,
  onShowSpamChange,
}: FilterBarProps) {
  const toggleStatus = (status: PipelineStatus) => {
    if (statusFilter.includes(status)) {
      onStatusChange(statusFilter.filter((s) => s !== status));
    } else {
      onStatusChange([...statusFilter, status]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Status toggle pills */}
      <div className="flex flex-wrap gap-2">
        {ALL_STATUSES.map((status) => {
          const isActive = statusFilter.includes(status);
          return (
            <button
              key={status}
              type="button"
              onClick={() => toggleStatus(status)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                isActive
                  ? 'bg-green-deep text-white border-green-deep'
                  : 'bg-white text-charcoal border-brand-border hover:bg-surface'
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      {/* Dropdowns + Search row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Assigned dropdown */}
        <select
          value={assignedFilter}
          onChange={(e) => onAssignedChange(e.target.value)}
          className="rounded-md border border-brand-border bg-white px-3 py-1.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-green-deep"
        >
          <option value="All">All Assigned</option>
          <option value="Jesse">Jesse</option>
          <option value="Kevin">Kevin</option>
        </select>

        {/* Segment dropdown */}
        <select
          value={segmentFilter}
          onChange={(e) => onSegmentChange(e.target.value)}
          className="rounded-md border border-brand-border bg-white px-3 py-1.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-green-deep"
        >
          <option value="All">All Segments</option>
          {ALL_SEGMENTS.map((seg) => (
            <option key={seg} value={seg}>
              {seg}
            </option>
          ))}
        </select>

        {/* Work Type dropdown */}
        <select
          value={workTypeFilter}
          onChange={(e) => onWorkTypeChange(e.target.value)}
          className="rounded-md border border-brand-border bg-white px-3 py-1.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-green-deep"
        >
          <option value="All">All Work Types</option>
          {ALL_WORK_TYPES.map((wt) => (
            <option key={wt} value={wt}>
              {wt}
            </option>
          ))}
        </select>

        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search jobs, contacts, addresses..."
            className="w-full rounded-md border border-brand-border bg-white pl-8 pr-3 py-1.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-green-deep"
          />
        </div>

        {/* Show Spam toggle */}
        <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showSpam}
            onChange={(e) => onShowSpamChange(e.target.checked)}
            className="rounded border-brand-border text-green-deep focus:ring-green-deep"
          />
          Show Spam
        </label>
      </div>
    </div>
  );
}
