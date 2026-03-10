'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';

interface AppShellProps {
  children: React.ReactNode;
  alertCount?: number;
}

export function AppShell({ children, alertCount = 0 }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="md:ml-60">
        <Header
          onMenuClick={() => setMobileOpen(true)}
          alertCount={alertCount}
        />
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
