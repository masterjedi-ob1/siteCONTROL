'use client';

import { type ReactNode } from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon: ReactNode;
  accentColor: string;
  alert?: boolean;
}

export function KpiCard({
  label,
  value,
  subtext,
  icon,
  accentColor,
  alert = false,
}: KpiCardProps) {
  return (
    <div
      className="relative rounded-lg border border-brand-border bg-white p-6"
      style={{
        borderTopWidth: '3px',
        borderTopColor: accentColor,
        boxShadow: alert
          ? '0 0 12px 0 rgba(231, 76, 60, 0.18)'
          : undefined,
        borderColor: alert ? 'var(--color-red-alert)' : undefined,
      }}
    >
      {/* Icon circle, top-right */}
      <div
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: `${accentColor}18` }}
      >
        <span style={{ color: accentColor }}>{icon}</span>
      </div>

      {/* Label */}
      <p
        className="text-charcoal uppercase tracking-wider"
        style={{ fontSize: '12px' }}
      >
        {label}
      </p>

      {/* Value */}
      <p
        className="mt-2 font-bold text-near-black"
        style={{ fontSize: '32px', lineHeight: 1.1 }}
      >
        {value}
      </p>

      {/* Subtext */}
      {subtext && (
        <p className="mt-1 text-charcoal" style={{ fontSize: '12px' }}>
          {subtext}
        </p>
      )}
    </div>
  );
}
