'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { pageKey } from '@/config/page-themes';
import { markNavigation } from '@/lib/motion';

/**
 * Page transition: the old page slides up and away while the new page opens
 * from the centre of the screen (a clip reveal). It uses the browser's View
 * Transitions API; the animation itself is the `vt-*` CSS in globals.css.
 *
 * It also applies each page's colour theme (`data-page` on <html>).
 * Browsers without the API, and people who prefer reduced motion, get a normal
 * instant navigation.
 */

let finish: (() => void) | null = null;
let go: ((href: string) => void) | null = null;

/** Navigate with the transition from code (e.g. the command menu). */
export function navigate(href: string) {
  if (go) go(href);
  else window.location.assign(href);
}

const canAnimate = () =>
  typeof document.startViewTransition === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  // Colour theme for the current page.
  useLayoutEffect(() => {
    document.documentElement.dataset.page = pageKey(pathname);
  }, [pathname]);

  // The new page is in the DOM: let the browser capture it and play the reveal.
  useEffect(() => {
    finish?.();
    finish = null;
  }, [pathname]);

  useEffect(() => {
    go = (href) => {
      if (!canAnimate()) return router.push(href);
      markNavigation();
      finish?.();
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finish = resolve;
            router.push(href);
            // Never leave the screen frozen if the navigation stalls.
            setTimeout(() => {
              if (finish === resolve) {
                finish = null;
                resolve();
              }
            }, 2500);
          })
      );
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!canAnimate()) return;
      // preventDefault stops Next's own navigation; we deliberately do NOT stop
      // propagation so the link's own onClick (e.g. closing the mobile menu) still runs.
      e.preventDefault();
      go?.(url.pathname + url.search + url.hash);
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      go = null;
    };
  }, [router]);

  return null;
}
