'use client';

import { useState, useMemo } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { FilterBar } from '@/components/pipeline/FilterBar';
import { PipelineTable } from '@/components/pipeline/PipelineTable';
import { prospects, contacts } from '@/lib/data/jp-list-2026';
import { PipelineStatus, WorkType } from '@/lib/types';

export default function PipelinePage() {
  const [statusFilter, setStatusFilter] = useState<PipelineStatus[]>([]);
  const [assignedFilter, setAssignedFilter] = useState('All');
  const [segmentFilter, setSegmentFilter] = useState('All');
  const [workTypeFilter, setWorkTypeFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSpam, setShowSpam] = useState(false);

  const filteredProspects = useMemo(() => {
    let filtered = [...prospects];

    // Spam filter (default: hide spam)
    if (!showSpam) {
      filtered = filtered.filter((p) => !p.isSpam);
    }

    // Status filter
    if (statusFilter.length > 0) {
      filtered = filtered.filter((p) => statusFilter.includes(p.status));
    }

    // Assigned filter
    if (assignedFilter !== 'All') {
      filtered = filtered.filter((p) => p.assignedTo === assignedFilter);
    }

    // Segment filter
    if (segmentFilter !== 'All') {
      filtered = filtered.filter((p) => p.segment === segmentFilter);
    }

    // Work type filter
    if (workTypeFilter !== 'All') {
      filtered = filtered.filter((p) => p.workTypes.includes(workTypeFilter as WorkType));
    }

    // Search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((p) => {
        const contactName = contacts.find((c) => c.id === p.contactId)?.name ?? '';
        return (
          p.jobName.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query) ||
          contactName.toLowerCase().includes(query)
        );
      });
    }

    return filtered;
  }, [statusFilter, assignedFilter, segmentFilter, workTypeFilter, searchQuery, showSpam]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-near-black">Pipeline</h1>
          <p className="text-sm text-charcoal/60 mt-1">
            {filteredProspects.length} of {prospects.length} prospects
          </p>
        </div>

        <FilterBar
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          assignedFilter={assignedFilter}
          onAssignedChange={setAssignedFilter}
          segmentFilter={segmentFilter}
          onSegmentChange={setSegmentFilter}
          workTypeFilter={workTypeFilter}
          onWorkTypeChange={setWorkTypeFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showSpam={showSpam}
          onShowSpamChange={setShowSpam}
        />

        <PipelineTable prospects={filteredProspects} contacts={contacts} />
      </div>
    </AppShell>
  );
}
