'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Lock } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { archiveProjects, featuredProjects, type Project } from '@/lib/data';
import { duration, ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { Section, Eyebrow } from '@/components/ui/layout';
import { ArrowLink, MediaPlaceholder, Tag } from '@/components/ui/primitives';
import { Reveal, RevealItem } from '@/components/motion/reveal';
import { ParallaxMedia } from '@/components/motion/parallax';
import { ClipReveal } from '@/components/motion/clip-reveal';

function RepoLink({ repo }: { repo: Project['repo'] }) {
  if (!repo) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-subtle-foreground">
        <Lock aria-hidden className="size-3.5" /> Private repository
      </span>
    );
  }
  return (
    <ArrowLink href={repo.href} className="text-sm">
      Source on GitHub
    </ArrowLink>
  );
}

function ResearchDossier({ caseStudy }: { caseStudy: NonNullable<Project['caseStudy']> }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-8 border-t border-border pt-6">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-foreground transition-colors hover:text-primary"
      >
        <span>{open ? 'Hide Research Dossier' : 'Inspect Research Dossier'}</span>
        <ChevronDown
          aria-hidden
          className={cn('size-4 transition-transform duration-base ease-out-expo', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.slow, ease: ease.outExpo }}
            className="overflow-hidden"
          >
            <div className="mt-6 grid gap-8 rounded-lg border border-border bg-background/80 p-6 backdrop-blur-md lg:grid-cols-12 lg:p-8">
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <Eyebrow>Overview</Eyebrow>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {caseStudy.overview}
                  </p>
                </div>

                <div>
                  <Eyebrow>Architecture &amp; Built Components</Eyebrow>
                  <dl className="mt-3 divide-y divide-border border-y border-border">
                    {caseStudy.built.map((item) => (
                      <div key={item.label} className="grid gap-1.5 py-3 sm:grid-cols-3 sm:gap-4">
                        <dt className="text-xs font-medium text-foreground">{item.label}</dt>
                        <dd className="text-xs leading-relaxed text-muted-foreground sm:col-span-2 sm:text-sm">
                          {item.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div>
                  <Eyebrow>Completed Scope</Eyebrow>
                  <ul className="mt-3 space-y-2">
                    {caseStudy.completed.map((c) => (
                      <li key={c} className="flex items-center gap-2.5 text-sm text-foreground/90">
                        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {caseStudy.publication && (
                  <div className="border-t border-border pt-4">
                    <Eyebrow>Publication Status</Eyebrow>
                    <p className="mt-1.5 text-sm font-medium text-foreground">
                      {caseStudy.publication.status}
                    </p>
                  </div>
                )}

                {caseStudy.limitations && (
                  <div className="rounded-md border border-border bg-surface/60 p-4">
                    <Eyebrow className="text-foreground">Scope &amp; Limitations</Eyebrow>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {caseStudy.limitations}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Scene 04 — The Workshop (Editorial Project Exhibition).
 * Each featured project has an asymmetric editorial spread; AutoScreenX
 * includes an expandable Research Dossier using strictly verified case-study data.
 */
export default function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Three projects that show how I approach a problem: research rigour, product engineering, and applied machine learning."
    >
      <ol className="space-y-28 md:space-y-36">
        {featuredProjects.map((p, i) => {
          const reversed = i % 2 === 1;
          return (
            <li key={p.slug} className="border-t border-border pt-10 md:pt-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <Reveal className={cn('lg:col-span-5', reversed && 'lg:order-2')}>
                  <div className="flex items-center gap-4">
                    <Eyebrow className="text-foreground">{String(i + 1).padStart(2, '0')}</Eyebrow>
                    <Eyebrow>{p.kicker}</Eyebrow>
                  </div>
                  <h3 className="mt-5 text-display-md font-medium">
                    {p.title}
                    {p.subtitle && (
                      <span className="mt-3 block font-sans text-lg font-normal leading-snug tracking-normal text-foreground/80">
                        {p.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="mt-5 max-w-prose text-muted-foreground">{p.summary}</p>
                  {p.status && (
                    <p className="mt-4 border-l-2 border-primary/60 pl-3 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                      {p.status}
                    </p>
                  )}
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <RepoLink repo={p.repo} />
                  </div>
                </Reveal>

                <div className={cn('lg:col-span-7', reversed && 'lg:order-1')}>
                  <ClipReveal delay={0.1}>
                    {p.cover ? (
                      <ParallaxMedia className="group aspect-[16/10] rounded-lg border border-border bg-surface shadow-sm transition-shadow duration-slow hover:shadow-md" amount={4}>
                        <Image
                          src={p.cover.src}
                          alt={p.cover.alt}
                          fill
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          className="object-cover object-left-top transition-transform duration-slow ease-out-expo group-hover:scale-[1.02]"
                        />
                      </ParallaxMedia>
                    ) : (
                      <MediaPlaceholder
                        className="aspect-[16/10] bg-background/75 backdrop-blur-sm"
                        label="Screenshot pending"
                        detail={`A real ${p.title} screenshot will appear here.`}
                      />
                    )}
                  </ClipReveal>
                </div>
              </div>

              {p.caseStudy && <ResearchDossier caseStudy={p.caseStudy} />}
            </li>
          );
        })}
      </ol>

      {/* Archive */}
      <div className="mt-28 md:mt-40">
        <div className="flex items-baseline justify-between border-b border-border pb-4">
          <h3 className="text-title font-medium">Archive</h3>
          <Eyebrow>{archiveProjects.length} projects</Eyebrow>
        </div>
        <Reveal as="ul" stagger={0.06} className="divide-y divide-border">
          {archiveProjects.map((p) => (
            <RevealItem as="li" key={p.slug} className="grid gap-3 py-6 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <p className="font-display text-lg font-medium tracking-[-0.02em]">{p.title}</p>
                <Eyebrow>{p.kicker}</Eyebrow>
              </div>
              <p className="text-sm text-muted-foreground md:col-span-5">{p.summary}</p>
              <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
                <ul className="flex flex-wrap gap-1.5 md:justify-end" aria-label="Technologies">
                  {p.tags.slice(0, 4).map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
                <RepoLink repo={p.repo} />
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
