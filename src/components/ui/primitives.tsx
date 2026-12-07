import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Small mono technology tag. */
export function Tag({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-wide text-muted-foreground',
        className
      )}
      {...props}
    />
  );
}

interface ArrowLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  /** Hide the trailing arrow icon. */
  plain?: boolean;
}

/**
 * Text link with an animated underline and an arrow that nudges on hover.
 * External links open in a new tab with safe `rel` attributes automatically.
 */
export function ArrowLink({ href, className, children, plain, ...props }: ArrowLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={cn('group/link inline-flex items-center gap-1 font-medium text-foreground', className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      <span className="link-underline pb-0.5">{children}</span>
      {!plain && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-base ease-out-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/**
 * Honest stand-in for a missing visual asset. Clearly labelled so it can never
 * be mistaken for a real product screenshot.
 */
export function MediaPlaceholder({
  label = 'Screenshot pending',
  detail,
  className,
}: {
  label?: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label}${detail ? ` — ${detail}` : ''}`}
      className={cn(
        'bg-grid relative flex items-center justify-center overflow-hidden rounded-lg border border-dashed border-border-strong bg-surface/60',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background/80" />
      <div className="relative px-6 text-center">
        <p className="eyebrow text-foreground">{label}</p>
        {detail && <p className="mt-2 text-sm text-muted-foreground">{detail}</p>}
      </div>
    </div>
  );
}

/** Pulsing dot for live/current status. */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex size-2', className)} aria-hidden>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
      <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
    </span>
  );
}
