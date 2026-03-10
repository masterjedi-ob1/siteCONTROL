'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  GitBranch,
  Users,
  HardHat,
  Calendar,
  BarChart3,
  Zap,
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Pipeline', href: '/pipeline', icon: GitBranch },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Crews', href: '/crews', icon: HardHat },
  { name: 'Scheduling', href: '/scheduling', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-60 flex-col bg-navy md:flex">
      <div className="flex items-center gap-2 px-6 py-6">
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

      <nav className="mt-4 flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname?.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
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

      <div className="border-t border-white/10 px-6 py-4">
        <p className="text-xs font-semibold text-white/40">Site Technology</p>
        <p className="text-[10px] text-white/25">Since 1984</p>
      </div>
    </aside>
  );
}
