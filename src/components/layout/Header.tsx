'use client';

import { usePathname } from 'next/navigation';
import { Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/pipeline': 'Pipeline',
  '/contacts': 'Contacts',
  '/crews': 'Crews',
  '/scheduling': 'Scheduling',
  '/analytics': 'Analytics',
};

interface HeaderProps {
  onMenuClick: () => void;
  alertCount?: number;
}

export function Header({ onMenuClick, alertCount = 0 }: HeaderProps) {
  const pathname = usePathname();

  const title = pathname
    ? pageTitles[pathname] ||
      (pathname.startsWith('/prospects') ? 'Prospect Detail' : 'SiteCONTROL')
    : 'SiteCONTROL';

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-brand-border bg-white/80 px-6 backdrop-blur-sm md:px-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-lg font-semibold text-near-black">{title}</h2>
          <p className="text-xs text-charcoal/60">{today}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-charcoal" />
          {alertCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-alert text-[10px] font-bold text-white">
              {alertCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}
