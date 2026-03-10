import { PipelineStatus, RevenueKey } from '@/lib/types';

export const REVENUE_ESTIMATES: Partial<Record<RevenueKey, [number, number]>> = {
  'Tennis-New construction': [45000, 80000],
  'Tennis-Renovate': [15000, 35000],
  'Tennis-Repair': [3000, 12000],
  'Tennis-Conversion': [8000, 20000],
  'Pickleball-New construction': [25000, 50000],
  'Pickleball-Renovate': [10000, 25000],
  'Pickleball-Repair': [2000, 8000],
  'Pickleball-Conversion': [8000, 20000],
  'Basketball-New construction': [20000, 45000],
  'Basketball-Repair': [3000, 10000],
  'Track-Renovate': [80000, 200000],
  'Other-Other': [500, 5000],
};

export const STAGE_WEIGHTS: Record<PipelineStatus, number> = {
  'New': 0.10,
  'Contacted': 0.15,
  'Site visit needed': 0.25,
  'Bid in-progress': 0.50,
  'Bid sent': 0.40,
  'Won': 1.00,
  'Lost': 0.00,
  'Dead': 0.00,
  'Spam': 0.00,
};
