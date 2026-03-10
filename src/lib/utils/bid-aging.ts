import { Prospect } from '@/lib/types';

export const daysSinceAction = (dateStr: string): number => {
  const actionDate = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - actionDate.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

export const agingColor = (days: number): 'green' | 'amber' | 'red' => {
  if (days <= 7) return 'green';
  if (days <= 21) return 'amber';
  return 'red';
};

export const isOverdue = (prospect: Prospect): boolean => {
  const terminalStatuses: ReadonlyArray<string> = ['Won', 'Dead', 'Spam'];

  if (terminalStatuses.includes(prospect.status)) {
    return false;
  }

  if (!prospect.followUpDueAt) {
    return false;
  }

  const dueDate = new Date(prospect.followUpDueAt);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);

  return dueDate < today;
};
