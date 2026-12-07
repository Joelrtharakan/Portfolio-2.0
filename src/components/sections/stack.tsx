import { stack, stackCategories } from '@/lib/data';
import { Section, Eyebrow } from '@/components/ui/layout';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Technical stack — Phase 2 foundation: an honest, typographic index.
 * Phase 4 replaces it with the interactive constellation. Items marked with
 * a dot are used in a project shown on this site; nothing implies a
 * proficiency level.
 */
export default function Stack() {
  return (
    <Section
      id="stack"
      title="Tools I build with"
      intro="Technologies I have worked with. A dot marks the ones you can see in a project on this page."
    >
      <Reveal stagger={0.08} className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {stackCategories.map((cat, i) => {
          const items = stack.filter((t) => t.category === cat);
          return (
            <RevealItem key={cat}>
              <div className="flex items-baseline justify-between border-b border-border pb-3">
                <h3 className="font-display text-base font-medium tracking-[-0.01em]">{cat}</h3>
                <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
              </div>
              <ul className="mt-4 space-y-2.5">
                {items.map((t) => (
                  <li key={t.name} className="flex items-center gap-2.5 text-[0.9375rem]">
                    <span
                      aria-hidden
                      className={t.usedIn?.length ? 'size-1.5 rounded-full bg-primary' : 'size-1.5 rounded-full border border-border-strong'}
                    />
                    <span className={t.usedIn?.length ? 'text-foreground' : 'text-muted-foreground'}>{t.name}</span>
                    {t.usedIn?.length ? <span className="sr-only">(used in a featured or archived project)</span> : null}
                  </li>
                ))}
              </ul>
            </RevealItem>
          );
        })}
      </Reveal>
    </Section>
  );
}
