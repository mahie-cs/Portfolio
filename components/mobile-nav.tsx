'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { sidebarNav } from '@/config/docs';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';

export function MobileNav() {
  const pathname = usePathname();
  // The menu is "open" only for the page it was opened on, so changing page
  // always closes it, however the navigation happened.
  const [openOn, setOpenOn] = React.useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <Drawer open={open} onOpenChange={(o) => setOpenOn(o ? pathname : null)}>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="size-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[85vh]">
        <DrawerTitle className="sr-only">Navigation</DrawerTitle>
        <div data-lenis-prevent className="overflow-y-auto px-5 pb-8 pt-2">
          <p className="mb-4 font-display text-2xl leading-none">{siteConfig.name}</p>
          <nav className="flex flex-col gap-2">
            {sidebarNav[0]!.items.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpenOn(null)}
                  className={cn(
                    'flex items-center justify-between border-2 px-3 py-3 font-sans text-base font-bold transition-colors',
                    active
                      ? 'border-foreground bg-primary text-primary-foreground shadow-hard-sm'
                      : 'border-transparent hover:border-foreground hover:bg-secondary hover:text-secondary-foreground'
                  )}
                >
                  {item.title}
                  {active && (
                    <span className="flex items-center gap-2 text-xs">
                      You are here
                      <span className="size-2.5 animate-pulse rounded-full bg-foreground motion-reduce:animate-none" />
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
