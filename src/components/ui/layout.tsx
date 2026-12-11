import * as React from 'react';
import { cn } from '@/lib/utils';
import { sectionIndex, sections, type SectionId } from '@/lib/site';
import { SplitHeading, type HeadingText } from '@/components/motion/split-heading';
import { Reveal } from '@/components/motion/reveal';

/** Horizontally constrained, gutter-padded content column. */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-container px-gutter', className)} {...props} />;
}

/** Mono uppercase label, e.g. section indices and metadata. */
export function Eyebrow({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('eyebrow', className)} {...props} />;
}

/** The hairline + “(02) About” row that opens every section. */
export function SectionLabel({ id }: { id: SectionId }) {
  const label = sections.find((s) => s.id === id)?.label;
  return (
    <div className="flex items-center justify-between border-t border-border pt-5">
      <div className="flex items-center gap-4">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        <Eyebrow className="text-foreground">({sectionIndex(id)})</Eyebrow>
        <Eyebrow>{label}</Eyebrow>
      </div>
      <Eyebrow className="hidden sm:inline text-subtle-foreground">
        Scene {sectionIndex(id)} / 07
      </Eyebrow>
    </div>
  );
}

interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  id: SectionId;
  /** Display heading — plain text or segments with de-emphasised words. */
  title: HeadingText;
  /** Optional supporting paragraph beside the heading on wide screens. */
  intro?: React.ReactNode;
  /** Extra classes for the inner Container. */
  containerClassName?: string;
}

/**
 * A numbered page section with a word-by-word heading reveal. The index and
 * label come from `sections` in lib/site.ts, so the navigation and the
 * headers always stay in sync.
 */
export function Section({ id, title, intro, className, containerClassName, children, ...props }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative py-section', className)} {...props}>
      <Container className={containerClassName}>
        <header className="mb-14 md:mb-20">
          <SectionLabel id={id} />
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <SplitHeading id={headingId} text={title} className="text-display-lg font-medium lg:col-span-8" />
            {intro && (
              <Reveal delay={0.25} className="lg:col-span-4">
                <p className="max-w-prose text-lead text-muted-foreground">{intro}</p>
              </Reveal>
            )}
          </div>
        </header>
        {children}
      </Container>
    </section>
  );
}
