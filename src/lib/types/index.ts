export type PipelineStatus =
  | 'New'
  | 'Contacted'
  | 'Site visit needed'
  | 'Bid in-progress'
  | 'Bid sent'
  | 'Won'
  | 'Lost'
  | 'Dead'
  | 'Spam';

export type WorkType = 'Tennis' | 'Pickleball' | 'Basketball' | 'Track' | 'Other';

export type ProjectScope =
  | 'New construction'
  | 'Renovate'
  | 'Repair'
  | 'Conversion'
  | 'Other';

export type ClientSegment =
  | 'Municipality'
  | 'School'
  | 'Residential'
  | 'YMCA'
  | 'Athletic Club'
  | 'General Contractor'
  | 'Commercial'
  | 'Other';

export type ReferralSource =
  | 'Previous customer'
  | 'Online search'
  | 'Google'
  | 'General contractor'
  | 'Direct'
  | 'Other';

export type LossReason =
  | 'Lost on price'
  | 'Lost on timing'
  | 'Budget cancelled'
  | 'Went with competitor'
  | 'No response'
  | 'Scope mismatch'
  | 'Spam / not qualified'
  | 'Other';

export type CrewSpecialty = 'New construction' | 'Renovation' | 'Repair' | 'Striping';
export type ProjectPhaseStatus = 'Not started' | 'In progress' | 'Complete' | 'Blocked';

export interface Contact {
  id: string;
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  segment: ClientSegment;
  linkedProspectIds: string[];
  isPrimary: boolean;
  duplicateOfId?: string;
  notes: string[];
  createdAt: string;
}

export interface Prospect {
  id: string;
  jpNumber: string;
  jobName: string;
  status: PipelineStatus;
  assignedTo: 'Jesse' | 'Kevin' | 'Unassigned';
  contactId: string;
  address: string;
  workTypes: WorkType[];
  scope: ProjectScope;
  segment: ClientSegment;
  referralSource: ReferralSource;
  referralDetail?: string;
  estimatedValueMin: number;
  estimatedValueMax: number;
  contractValue?: number;
  revenueConfidence: 'estimate' | 'quote' | 'contract';
  leadEnteredAt: string;
  lastActionAt: string;
  bidSentAt?: string;
  followUpDueAt?: string;
  closedAt?: string;
  lossReason?: LossReason;
  isSpam: boolean;
  isDuplicate: boolean;
  duplicateOfId?: string;
  description: string;
  notes: string[];
  communications: Communication[];
  projectId?: string;
}

export interface Communication {
  id: string;
  prospectId: string;
  type: 'call' | 'email' | 'site visit' | 'note' | 'email-draft';
  direction: 'inbound' | 'outbound' | 'internal';
  subject?: string;
  body: string;
  authorName: string;
  createdAt: string;
  sentAt?: string;
  isDraft: boolean;
}

export interface Bid {
  id: string;
  prospectId: string;
  bidNumber: string;
  preparedBy: 'Jesse' | 'Kevin';
  sentAt: string;
  amount: number;
  status: 'Draft' | 'Sent' | 'Under review' | 'Accepted' | 'Rejected';
  followUpAt?: string;
  notes: string;
}

export interface Project {
  id: string;
  prospectId: string;
  jpNumber: string;
  clientName: string;
  address: string;
  scope: ProjectScope;
  workTypes: WorkType[];
  contractValue: number;
  crewId: string;
  superintendentId: string;
  startDate: string;
  estimatedEndDate: string;
  phases: ProjectPhase[];
  status: 'Scheduled' | 'In progress' | 'On hold' | 'Complete';
}

export interface ProjectPhase {
  id: string;
  projectId: string;
  name: string;
  order: number;
  status: ProjectPhaseStatus;
  plannedStart: string;
  plannedEnd: string;
  actualStart?: string;
  actualEnd?: string;
  notes: string;
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  specialties: CrewSpecialty[];
  isActive: boolean;
}

export interface Crew {
  id: string;
  name: string;
  foreman: string;
  members: CrewMember[];
  specialties: CrewSpecialty[];
  currentProjectId?: string;
  isAvailable: boolean;
}

export type RevenueKey = `${WorkType}-${ProjectScope}`;

export type EmailTemplate =
  | 'bid-follow-up'
  | 'stale-bid-nudge'
  | 'site-visit-confirm'
  | 'weather-delay'
  | 'project-status-update'
  | 'project-complete-referral-ask';
