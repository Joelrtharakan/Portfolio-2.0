import Image from 'next/image';
import { site } from '@/lib/site';

/**
 * Centered cinematic opening sequence: JRT mark + name rise in the center
 * over a hairline, then dissolve/part cleanly to reveal the Arrival section.
 */
export default function Intro() {
  return (
    <div
      aria-hidden
      className="intro-overlay pointer-events-none fixed inset-0 z-[105] items-center justify-center bg-background"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-gutter text-center">
        <Image
          src="/header-icon.png"
          alt=""
          width={48}
          height={48}
          priority
          className="intro-mark mb-6 size-12 rounded-lg object-contain"
        />
        <p className="overflow-hidden font-display text-[clamp(2rem,6vw,4.25rem)] font-bold uppercase leading-none tracking-[-0.04em]">
          {[...site.name].map((ch, i) => (
            <span key={i} className="intro-char" style={{ animationDelay: `${0.04 + i * 0.025}s` }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </p>
        <div className="intro-line mt-5 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-primary to-transparent" />
        <p className="intro-sub mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {site.role} · {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
