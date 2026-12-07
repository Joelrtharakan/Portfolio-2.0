import type { CSSProperties } from 'react';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import HeroCanvas from '@/components/3d/hero-canvas';
import { HeroScroll } from '@/components/motion/hero-scroll';
import { Magnetic } from '@/components/motion/magnetic';
import { Button } from '@/components/ui/button';
import { Container, Eyebrow } from '@/components/ui/layout';
import { ArrowLink, StatusDot } from '@/components/ui/primitives';

/** CSS animation delay offset by the intro sequence (0s when there is none). */
const at = (s: number): CSSProperties => ({ animationDelay: `calc(var(--intro, 0s) + ${s}s)` });

const HEADLINE = 'Turning ideas into intelligent solutions';

/**
 * Character-level mask reveal, one mask per word so lines wrap naturally and
 * stay balanced at every width. CSS keyframes — paints without JavaScript.
 */
function Headline() {
  let n = 0;
  const words = HEADLINE.split(' ');
  return (
    <span aria-hidden className="block [text-wrap:balance]">
      {words.map((word, w) => (
        <span key={w}>
          <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.05em] align-bottom">
            {[...word].map((ch, i) => (
              <span key={i} className="inline-block animate-rise" style={at(0.1 + n++ * 0.022)}>
                {ch}
              </span>
            ))}
            {w === words.length - 1 && (
              <span className="inline-block animate-rise text-primary" style={at(0.1 + n * 0.022 + 0.08)}>
                .
              </span>
            )}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
}

/**
 * Cinematic hero: original 3D “Signal → Structure” visual, character-level
 * headline reveal, staged supporting content, magnetic calls to action and a
 * scroll hand-over (content parallax + 3D dissolve).
 */
export default function Hero() {
  const fade = 'animate-fade-up';
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <HeroCanvas />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />

      <HeroScroll className="relative flex flex-1 flex-col">
        <Container className="flex flex-1 flex-col justify-between pb-10 pt-[calc(var(--header-h)+2.5rem)] md:pb-14">
          <div className={cn(fade, 'flex flex-wrap items-center justify-between gap-4')} style={at(0.05)}>
            <Eyebrow className="text-foreground">(01) — {site.name}</Eyebrow>
            <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
              <StatusDot />
              {site.status.label} · {site.status.location}
            </p>
          </div>

          <div className="py-16">
            <h1
              id="hero-heading"
              aria-label={`${site.name} — Turning ideas into intelligent solutions.`}
              className="text-[clamp(2.5rem,11.5vw,4.75rem)] font-medium uppercase leading-[0.88] tracking-[-0.05em] md:max-w-[8.4em] md:text-[clamp(3rem,7.4vw,9rem)]"
            >
              <Headline />
            </h1>
          </div>

          <div className="grid gap-10 border-t border-border pt-8 md:grid-cols-12">
            <div className={cn(fade, 'flex flex-col justify-between gap-8 md:col-span-4')} style={at(0.45)}>
              <p className="font-mono text-sm uppercase tracking-[0.08em] text-muted-foreground">{site.roles.join(' / ')}</p>
              <a href="#about" className="group hidden items-center gap-4 self-start md:flex">
                <span aria-hidden className="scroll-cue block h-12 w-px bg-border-strong" />
                <span className="eyebrow transition-colors group-hover:text-foreground">Scroll to explore</span>
              </a>
            </div>
            <div className={cn(fade, 'md:col-span-8 lg:col-span-6 lg:col-start-7')} style={at(0.55)}>
              <p className="text-lead text-foreground/90">
                I build intelligent systems, engineer meaningful software experiences, and explore the intersection of
                artificial intelligence and real-world applications.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button asChild size="lg">
                    <a href="#work">View my work</a>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild size="lg" variant="outline">
                    <a href="#journey">Explore my journey</a>
                  </Button>
                </Magnetic>
                {site.resumeUrl && (
                  <Magnetic>
                    <Button asChild size="lg" variant="ghost">
                      <a href={site.resumeUrl} download>
                        Download CV
                      </a>
                    </Button>
                  </Magnetic>
                )}
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <ArrowLink href={s.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </HeroScroll>
    </section>
  );
}
