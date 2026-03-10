'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ContactCard } from '@/components/contacts/ContactCard';
import { LinkedProjects } from '@/components/contacts/LinkedProjects';
import { DuplicateAlert } from '@/components/contacts/DuplicateAlert';
import { contacts, prospects } from '@/lib/data/jp-list-2026';
import type { Contact, Prospect, ClientSegment } from '@/lib/types';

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

function getLinkedProspects(contact: Contact): Prospect[] {
  return contact.linkedProspectIds
    .map((id) => prospects.find((p) => p.id === id))
    .filter((p): p is Prospect => p !== undefined);
}

function isSpamContact(contact: Contact): boolean {
  const linked = getLinkedProspects(contact);
  if (linked.length === 0) return false;
  return linked.every((p) => p.isSpam || p.status === 'Spam');
}

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredContacts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    const filtered = contacts.filter((c) => {
      // Filter out spam contacts
      if (isSpamContact(c)) return false;

      // Segment filter
      if (segmentFilter !== 'all' && c.segment !== segmentFilter) return false;

      // Search filter
      if (query) {
        const nameMatch = c.name.toLowerCase().includes(query);
        const companyMatch = c.company?.toLowerCase().includes(query) ?? false;
        const emailMatch = c.email?.toLowerCase().includes(query) ?? false;
        if (!nameMatch && !companyMatch && !emailMatch) return false;
      }

      return true;
    });

    // Sort: multiple linked projects first, then alphabetical
    return filtered.sort((a, b) => {
      const aMulti = a.linkedProspectIds.length > 1 ? 1 : 0;
      const bMulti = b.linkedProspectIds.length > 1 ? 1 : 0;
      if (bMulti !== aMulti) return bMulti - aMulti;
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, segmentFilter]);

  const contactsMap = useMemo(() => {
    const map = new Map<string, Contact>();
    for (const c of contacts) {
      map.set(c.id, c);
    }
    return map;
  }, []);

  const handleToggle = (contactId: string) => {
    setExpandedId((prev) => (prev === contactId ? null : contactId));
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-near-black">Contacts</h1>
          <p className="text-sm text-charcoal mt-1">
            {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-charcoal" />
            <Input
              placeholder="Search by name, company, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={segmentFilter} onValueChange={(v) => setSegmentFilter(v ?? 'all')}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Segments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Segments</SelectItem>
              {ALL_SEGMENTS.map((seg) => (
                <SelectItem key={seg} value={seg}>
                  {seg}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Contact grid */}
        {filteredContacts.length === 0 ? (
          <div className="py-12 text-center text-charcoal">
            No contacts match your filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredContacts.map((contact) => {
              const linked = getLinkedProspects(contact);
              const isExpanded = expandedId === contact.id;
              const primaryContact = contact.duplicateOfId
                ? contactsMap.get(contact.duplicateOfId)
                : undefined;

              return (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  linkedProspects={linked}
                  isExpanded={isExpanded}
                  onToggle={() => handleToggle(contact.id)}
                >
                  {/* Expanded details */}
                  <div className="space-y-4">
                    {!contact.isPrimary && (
                      <DuplicateAlert
                        contact={contact}
                        primaryContact={primaryContact}
                      />
                    )}
                    <LinkedProjects prospects={linked} />
                  </div>
                </ContactCard>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
