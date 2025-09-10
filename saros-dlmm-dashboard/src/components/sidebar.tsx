'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Wallet, 
  Settings, 
  TrendingUp, 
  Activity,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  className?: string;
}

const navigation = [
  {
    name: 'Dashboard',
    icon: BarChart3,
    href: '/',
  },
  {
    name: 'LP Positions',
    icon: Wallet,
    href: '/positions',
  },
  {
    name: 'Rebalancing',
    icon: Zap,
    href: '/rebalancing',
    badge: 'NEW',
  },
  {
    name: 'Analytics',
    icon: TrendingUp,
    href: '/analytics',
  },
  {
    name: 'Backtesting',
    icon: Activity,
    href: '/backtesting',
    badge: 'BETA',
  },
  {
    name: 'Settings',
    icon: Settings,
    href: '/settings',
  },
];

export const Sidebar = ({ className }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <div className={cn('pb-12 w-64 border-r bg-muted/10', className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Navigation
          </h2>
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.name}
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
