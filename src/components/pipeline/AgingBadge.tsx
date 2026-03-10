'use client';

interface AgingBadgeProps {
  days: number;
}

const getAgingStyle = (days: number): { color: string; bold: boolean } => {
  if (days <= 7) return { color: '#27ae60', bold: false };
  if (days <= 21) return { color: '#f39c12', bold: false };
  return { color: '#e74c3c', bold: true };
};

export function AgingBadge({ days }: AgingBadgeProps) {
  const { color, bold } = getAgingStyle(days);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${bold ? 'font-bold' : 'font-medium'}`}
      style={{
        backgroundColor: `${color}1A`,
        color,
      }}
    >
      {days} days
    </span>
  );
}
