import { journey } from '@/lib/data';
import { Section, Eyebrow } from '@/components/ui/layout';
import { ArrowLink, StatusDot, Tag } from '@/components/ui/primitives';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Professional journey — Phase 2 foundation. Phase 4 adds the animated
 * progress line and scroll-triggered milestone reveals.
 */
export default function Journey() {
  return (
    <Section id="journey" title="Professional journey">
      <Reveal as="ol" stagger={0.08} className="border-t border-border">
        {journey.map((m) => (
          <RevealItem as="li" key={`${m.org}-${m.title}`} className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start">
              <p className="font-mono text-sm text-foreground">{m.period}</p>
              <Eyebrow>{m.kind === 'education' ? 'Education' : 'Experience'}</Eyebrow>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-title font-medium">{m.title}</h3>
              <p className="mt-1 text-muted-foreground">
                {m.org}
                {m.location && <span className="text-subtle-foreground"> · {m.location}</span>}
              </p>
              {m.current && (
                <p className="mt-3 inline-flex items-center gap-2 text-sm">
                  <StatusDot /> {m.kind === 'education' ? 'In progress' : 'Current role'}
                </p>
              )}
            </div>

            <div className="md:col-span-4">
              {m.description ? (
                <p className="text-sm text-muted-foreground sm:text-base">{m.description}</p>
              ) : m.kind === 'work' ? (
                <p className="text-sm italic text-subtle-foreground">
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
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
