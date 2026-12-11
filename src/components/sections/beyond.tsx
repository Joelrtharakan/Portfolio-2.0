import { profile } from '@/lib/data';
import { site } from '@/lib/site';
import { Container, Eyebrow, SectionLabel } from '@/components/ui/layout';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/**
 * Scene 06 — Beyond Engineering.
 * A deliberate, high-whitespace editorial pause before the final convergence.
 * Uses strictly existing `site.roles` and `profile.interests`.
 */
export default function Beyond() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative py-[clamp(3.5rem,6.5vw,5.5rem)]"
    >
      <Container>
        <SectionLabel id="beyond" />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="text-muted-foreground">{site.roles.join(' · ')}</Eyebrow>
            <h2
              id="beyond-heading"
              className="mt-5 text-display-lg font-medium tracking-[-0.04em]"
            >
              Beyond Engineering
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <Eyebrow>Focus &amp; Curiosity</Eyebrow>
            <Reveal as="ul" stagger={0.07} className="mt-4 divide-y divide-border border-y border-border">
              {profile.interests.map((interest, i) => (
                <RevealItem
                  as="li"
                  key={interest}
                  className="flex items-baseline justify-between py-3.5 text-sm sm:text-base"
                >
                  <span className="text-foreground">{interest}</span>
                  <span className="font-mono text-xs text-subtle-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </RevealItem>
              ))}
            </Reveal>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
