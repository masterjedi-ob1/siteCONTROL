import { Crew, CrewMember } from '@/lib/types';

export const crews: Crew[] = [
  {
    id: 'crew-alpha',
    name: 'Alpha Crew',
    foreman: 'Devin Tulley',
    members: [
      { id: 'cm-1', name: 'Devin Tulley', role: 'Foreman / Superintendent', specialties: ['New construction', 'Renovation'], isActive: true },
      { id: 'cm-2', name: 'Marcus R.', role: 'Lead Installer', specialties: ['New construction'], isActive: true },
      { id: 'cm-3', name: 'Tyler B.', role: 'Installer', specialties: ['New construction', 'Renovation'], isActive: true },
      { id: 'cm-4', name: 'Jason P.', role: 'Laborer', specialties: ['New construction'], isActive: true },
    ],
    specialties: ['New construction', 'Renovation'],
    currentProjectId: undefined,
    isAvailable: true,
  },
  {
    id: 'crew-bravo',
    name: 'Bravo Crew',
    foreman: 'Mike R.',
    members: [
      { id: 'cm-5', name: 'Mike R.', role: 'Foreman', specialties: ['Renovation', 'Striping'], isActive: true },
      { id: 'cm-6', name: 'Chris L.', role: 'Surface Specialist', specialties: ['Renovation', 'Striping'], isActive: true },
      { id: 'cm-7', name: 'Dave M.', role: 'Installer', specialties: ['Renovation'], isActive: true },
    ],
    specialties: ['Renovation', 'Striping'],
    currentProjectId: undefined,
    isAvailable: true,
  },
  {
    id: 'crew-charlie',
    name: 'Charlie Crew',
    foreman: 'Tom D.',
    members: [
      { id: 'cm-8', name: 'Tom D.', role: 'Foreman', specialties: ['Renovation', 'Repair'], isActive: true },
      { id: 'cm-9', name: 'Brian K.', role: 'Track Specialist', specialties: ['Renovation'], isActive: true },
      { id: 'cm-10', name: 'Sean W.', role: 'Installer', specialties: ['Renovation', 'Repair'], isActive: true },
    ],
    specialties: ['Renovation', 'Repair'],
    currentProjectId: undefined,
    isAvailable: false,
  },
  {
    id: 'crew-delta',
    name: 'Delta Crew',
    foreman: 'Jake W.',
    members: [
      { id: 'cm-11', name: 'Jake W.', role: 'Foreman', specialties: ['Repair', 'Striping'], isActive: true },
      { id: 'cm-12', name: 'Nick F.', role: 'Repair Specialist', specialties: ['Repair'], isActive: true },
    ],
    specialties: ['Repair', 'Striping'],
    currentProjectId: undefined,
    isAvailable: true,
  },
];
