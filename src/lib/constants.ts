import { ProjectScope, PipelineStatus, ClientSegment } from '@/lib/types';

export const PHASE_TEMPLATES: Record<ProjectScope, string[]> = {
  'New construction': [
    'Site Assessment',
    'Excavation',
    'Base Prep',
    'Surface Install',
    'Curing',
    'Color Coat',
    'Striping',
    'Equipment Install',
    'Inspection',
  ],
  'Renovate': [
    'Site Assessment',
    'Demolition',
    'Base Prep',
    'Surface Install',
    'Curing',
    'Color Coat',
    'Striping',
    'Equipment Install',
    'Inspection',
  ],
  'Repair': [
    'Site Assessment',
    'Repair Work',
    'Color Coat',
    'Striping',
    'Inspection',
  ],
  'Conversion': [
    'Site Assessment',
    'Court Prep',
    'Surface Install',
    'Color Coat',
    'Striping',
    'Inspection',
  ],
  'Other': [
    'Site Assessment',
    'Work',
    'Inspection',
  ],
};

export const STATUS_COLORS: Record<PipelineStatus, string> = {
  'New': 'blue-info',
  'Contacted': 'blue-info',
  'Site visit needed': 'amber-warn',
  'Bid in-progress': 'amber-warn',
  'Bid sent': 'green-deep',
  'Won': 'green-ok',
  'Lost': 'red-alert',
  'Dead': 'charcoal',
  'Spam': 'light-gray',
};

export const SEGMENT_COLORS: Record<ClientSegment, string> = {
  'Municipality': 'blue-info',
  'School': 'green-deep',
  'Residential': 'amber-warn',
  'YMCA': 'red-alert',
  'Athletic Club': 'green-mid',
  'General Contractor': 'navy',
  'Commercial': 'charcoal',
  'Other': 'light-gray',
};

export interface NavItem {
  name: string;
  href: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { name: 'Pipeline', href: '/pipeline', icon: 'GitBranch' },
  { name: 'Contacts', href: '/contacts', icon: 'Users' },
  { name: 'Crews', href: '/crews', icon: 'HardHat' },
  { name: 'Scheduling', href: '/scheduling', icon: 'Calendar' },
  { name: 'Analytics', href: '/analytics', icon: 'BarChart3' },
];
