import Image from 'next/image';
import { Lock } from 'lucide-react';
import { archiveProjects, featuredProjects, type Project } from '@/lib/data';
import { Section, Eyebrow } from '@/components/ui/layout';
import { ArrowLink, MediaPlaceholder, Tag } from '@/components/ui/primitives';
import { Reveal, RevealItem } from '@/components/motion/reveal';
import { ParallaxMedia } from '@/components/motion/parallax';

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

/**
 * Selected Work — Phase 3 adds reveals and cover parallax. Phase 4 adds the
 * project showcase design, hover interactions and the case-study pages.
 */
export default function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Three projects that show how I approach a problem: research rigour, product engineering, and applied machine learning."
    >
      <ol className="space-y-24 md:space-y-32">
        {featuredProjects.map((p, i) => (
          <li key={p.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <Eyebrow className="text-foreground">{String(i + 1).padStart(2, '0')}</Eyebrow>
              <Eyebrow className="ml-4">{p.kicker}</Eyebrow>
              <h3 className="mt-5 text-display-md font-medium">
                {p.title}
                {p.subtitle && (
                  <span className="mt-3 block font-sans text-lg font-normal leading-snug tracking-normal text-foreground/80">
                    {p.subtitle}
                  </span>
                )}
              </h3>
              <p className="mt-5 max-w-prose text-muted-foreground">{p.summary}</p>
              {p.status && <p className="mt-4 text-sm text-foreground/80">{p.status}</p>}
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

            <Reveal delay={0.12} className="lg:col-span-7">
              {p.cover ? (
                <ParallaxMedia className="aspect-[16/10] rounded-lg border border-border bg-surface" amount={4}>
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-left-top"
                  />
                </ParallaxMedia>
              ) : (
                <MediaPlaceholder
                  className="aspect-[16/10]"
                  label="Screenshot pending"
                  detail={`A real ${p.title} screenshot will appear here.`}
                />
              )}
            </Reveal>
          </li>
        ))}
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
