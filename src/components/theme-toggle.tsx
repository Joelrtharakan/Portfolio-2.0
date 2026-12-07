'use client';

import { Moon, Sun } from 'lucide-react';
import { toggleTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

/**
 * Light/dark switch. Icons are swapped with CSS (`dark:`) rather than React
 * state, so the server-rendered markup is always correct — no hydration flash.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className={cn(
        'relative inline-flex size-10 items-center justify-center rounded-full text-muted-foreground',
        'transition-colors duration-base hover:bg-surface hover:text-foreground',
        className
      )}
    >
      <span className="sr-only">
        <span className="dark:hidden">Switch to dark theme</span>
        <span className="hidden dark:inline">Switch to light theme</span>
      </span>
      <Sun aria-hidden className="size-[18px] scale-0 rotate-90 transition-transform duration-slow ease-out-expo dark:scale-100 dark:rotate-0" />
      <Moon aria-hidden className="absolute size-[18px] scale-100 rotate-0 transition-transform duration-slow ease-out-expo dark:scale-0 dark:-rotate-90" />
    </button>
  );
}
