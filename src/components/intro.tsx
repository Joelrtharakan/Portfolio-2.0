import { site } from '@/lib/site';

/**
 * Opening sequence: the name rises letter by letter over a hairline, then the
 * panel wipes upward to reveal the hero. CSS-only (see globals.css), shown
 * once per session, pointer-transparent so it never blocks interaction.
 */
export default function Intro() {
  return (
    <div aria-hidden className="intro-overlay pointer-events-none fixed inset-0 z-[105] items-end bg-background">
      <div className="mx-auto w-full max-w-container px-gutter pb-[12vh]">
        <p className="overflow-hidden font-display text-[clamp(2.5rem,8vw,7rem)] font-medium leading-none tracking-[-0.05em]">
          {[...site.name].map((ch, i) => (
            <span key={i} className="intro-char" style={{ animationDelay: `${0.05 + i * 0.03}s` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </p>
        <div className="intro-line mt-6 h-px w-full bg-border-strong" />
        <div className="mt-4 flex justify-between">
          <span className="eyebrow">{site.role}</span>
          <span className="eyebrow">Portfolio — {new Date().getFullYear()}</span>
        </div>
      </div>
    </div>
  );
}
