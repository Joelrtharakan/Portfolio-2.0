import type { CSSProperties } from 'react';
import Image from 'next/image';
import { profile } from '@/lib/data';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import { HeroScroll } from '@/components/motion/hero-scroll';
import { Magnetic } from '@/components/motion/magnetic';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/layout';
import { ArrowLink } from '@/components/ui/primitives';

/** CSS animation delay offset by the intro sequence (0s when there is none). */
const at = (s: number): CSSProperties => ({ animationDelay: `calc(var(--intro, 0s) + ${s}s)` });

const HEADLINE = 'Turning ideas into intelligent solutions';

function Headline() {
  let n = 0;
  const words = HEADLINE.split(' ');
  return (
    <span aria-hidden className="block [text-wrap:balance]">
      {words.map((word, w) => (
        <span key={w}>
          <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.05em] align-bottom">
            {[...word].map((ch, i) => (
              <span key={i} className="inline-block animate-rise" style={at(0.1 + n++ * 0.02)}>
                {ch}
              </span>
            ))}
            {w === words.length - 1 && (
              <span className="inline-block animate-rise text-primary" style={at(0.1 + n * 0.02 + 0.08)}>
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
 * Scene 01 — The Arrival (Split Magazine Cover).
 * Pairs oversized Syne display typography on the left with a framed
 * editorial portrait monolith on the right.
 */
export default function Hero() {
  const fade = 'animate-fade-up';
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <HeroScroll className="relative flex flex-1 flex-col">
        <Container className="flex flex-1 flex-col justify-center pb-10 pt-[calc(var(--header-h)+1.5rem)] lg:pb-14">
          {/* Centerpiece: Asymmetric Split */}
          <div className="my-auto grid items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <p className={cn(fade, 'mb-5 font-mono text-xs uppercase tracking-[0.14em] text-primary')} style={at(0.15)}>
                {site.roles.join(' / ')}
              </p>

              <h1
                id="hero-heading"
                aria-label={`${site.name} — Turning ideas into intelligent solutions.`}
                className="text-[clamp(2.35rem,9vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] md:text-[clamp(3.25rem,6vw,6.25rem)]"
              >
                <Headline />
              </h1>

              <p className={cn(fade, 'mt-8 max-w-xl text-lead text-muted-foreground')} style={at(0.45)}>
                I build intelligent systems, engineer meaningful software experiences, and explore the intersection of
                artificial intelligence and real-world applications.
              </p>

              <div className={cn(fade, 'mt-8 flex flex-wrap items-center gap-3')} style={at(0.55)}>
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

              <ul className={cn(fade, 'mt-8 flex flex-wrap gap-x-6 gap-y-2')} style={at(0.65)}>
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <ArrowLink href={s.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {s.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Framed Portrait Monolith */}
            <div className={cn(fade, 'lg:col-span-4')} style={at(0.35)}>
              <div className="group relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-border-strong/70 bg-surface/60 p-2.5 shadow-lg backdrop-blur-md lg:max-w-none">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover object-top transition-transform duration-slow ease-out-expo group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 via-background/20 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/90">
                      {site.role}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                      01 / 07
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </HeroScroll>
    </section>
  );
}
