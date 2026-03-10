import { WorkType, ProjectScope, Prospect, RevenueKey } from '@/lib/types';
import { REVENUE_ESTIMATES, STAGE_WEIGHTS } from '@/lib/data/revenue-config';

export const estimateProspectValue = (
  workTypes: WorkType[],
  scope: ProjectScope,
): { min: number; max: number } => {
  const primaryType = workTypes[0] ?? 'Other';
  const key: RevenueKey = `${primaryType}-${scope}`;
  const range = REVENUE_ESTIMATES[key] ?? REVENUE_ESTIMATES['Other-Other'] ?? [500, 5000];

  return { min: range[0], max: range[1] };
};

export const calculateWeightedPipeline = (prospects: Prospect[]): number => {
  return prospects.reduce((total, prospect) => {
    if (prospect.isSpam || prospect.status === 'Dead' || prospect.status === 'Spam') {
      return total;
    }

    const midpoint = (prospect.estimatedValueMin + prospect.estimatedValueMax) / 2;
    const weight = STAGE_WEIGHTS[prospect.status];

    return total + midpoint * weight;
  }, 0);
};

export const formatCurrency = (amount: number): string => {
  if (amount >= 1000) {
    const thousands = amount / 1000;
    const formatted = thousands % 1 === 0
      ? `$${thousands}k`
      : `$${parseFloat(thousands.toFixed(1))}k`;
    return formatted;
  }

  return `$${amount.toLocaleString('en-US')}`;
};
