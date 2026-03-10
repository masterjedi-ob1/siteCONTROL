'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Zap, LayoutDashboard, GitBranch, Users, HardHat, Calendar, BarChart3 } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Pipeline', href: '/pipeline', icon: GitBranch },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Crews', href: '/crews', icon: HardHat },
  { name: 'Scheduling', href: '/scheduling', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-60 bg-navy p-0 text-white">
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime">
              <Zap className="h-5 w-5 text-near-black" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">
                SiteCONTROL
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">
                Command Center
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/55 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 space-y-1 px-3">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname?.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-lime/12 text-lime'
                    : 'text-white/55 hover:bg-white/5 hover:text-white/80'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 py-4">
          <p className="text-xs font-semibold text-white/40">Site Technology</p>
          <p className="text-[10px] text-white/25">Since 1984</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
