'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { journey } from '@/lib/data';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { cn } from '@/lib/utils';
import { Section, Eyebrow } from '@/components/ui/layout';
import { ArrowLink, StatusDot, Tag } from '@/components/ui/primitives';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Scene 05 — The Journey (Perspective Spatial Pathway).
 *
 * Replaces a conventional vertical card stack with an asymmetric, alternating
 * 12-column spatial progression accompanied by a scroll-linked optical rail.
 * All dates, organisations, roles, and confidentiality rules are preserved verbatim.
 */
export default function Journey() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  return (
    <Section id="journey" title="Professional journey">
      <div ref={trackRef} className="relative">
        {/* Continuous optical progression spine (desktop) */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-border lg:block"
        >
          <motion.div
            style={reduce ? undefined : { scaleY }}
            className="h-full w-full origin-top bg-gradient-to-b from-primary via-accent to-primary/40"
          />
        </div>

        <Reveal as="ol" stagger={0.07} className="space-y-12 lg:space-y-16">
          {journey.map((m, i) => {
            const isRight = i % 2 === 1;
            return (
              <RevealItem
                as="li"
                key={`${m.org}-${m.title}`}
                className="relative grid gap-6 lg:grid-cols-12 lg:items-start"
              >
                {/* Node marker on the central spine (desktop) */}
                <span
                  aria-hidden
                  className={cn(
                    'absolute left-1/2 top-2 hidden size-2.5 -translate-x-1/2 rounded-full border lg:block',
                    m.current
                      ? 'border-primary bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.6)]'
                      : 'border-border-strong bg-background'
                  )}
                />

                <article
                  className={cn(
                    'border-t border-border pt-6 lg:col-span-5',
                    isRight ? 'lg:col-start-8' : 'lg:col-start-1'
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary">
                      {m.period}
                    </p>
                    <Eyebrow>
                      {String(i + 1).padStart(2, '0')} · {m.kind === 'education' ? 'Education' : 'Experience'}
                    </Eyebrow>
                  </div>

                  <h3 className="mt-3 text-title font-medium">{m.title}</h3>
                  <p className="mt-1 text-muted-foreground">
                    {m.org}
                    {m.location && <span className="text-subtle-foreground"> · {m.location}</span>}
                  </p>

                  {m.current && (
                    <p className="mt-3 inline-flex items-center gap-2 text-sm">
                      <StatusDot /> {m.kind === 'education' ? 'In progress' : 'Current role'}
                    </p>
                  )}

                  {m.description ? (
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {m.description}
                    </p>
                  ) : m.kind === 'work' ? (
                    <p className="mt-4 text-sm italic text-subtle-foreground">
                      Details of internal company work are confidential and not published here.
                    </p>
                  ) : null}

                  {m.tech && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {m.tech.map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  )}

                  {m.link && (
                    <ArrowLink href={m.link.href} className="mt-4 text-sm">
                      {m.link.label}
                    </ArrowLink>
                  )}
                </article>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </Section>
  );
}
