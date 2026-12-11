import { site } from '@/lib/site';
import { Container, Eyebrow, SectionLabel } from '@/components/ui/layout';
import { ArrowLink } from '@/components/ui/primitives';
import { Button } from '@/components/ui/button';
import CopyButton from '@/components/copy-button';
import { ClosingHeadline, HorizonGlow } from '@/components/motion/closing-headline';
import { Magnetic } from '@/components/motion/magnetic';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/** Scene 07 — The Convergence (Architectural Finale Card). */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden pb-24 pt-[clamp(3.5rem,6.5vw,5.5rem)] lg:pb-28"
    >
      <HorizonGlow />
      <Container className="relative">
        <SectionLabel id="contact" />

        <div className="mt-10 rounded-3xl border border-border-strong/60 bg-surface/35 p-8 backdrop-blur-md sm:p-12 lg:p-16">
          <div className="mb-14 md:mb-20">
            <ClosingHeadline
              id="contact-heading"
              first="Have a challenge?"
              second="Let’s build something that matters."
            />
          </div>

          <div className="grid gap-12 border-t border-border pt-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <Eyebrow>Email</Eyebrow>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline break-all font-display text-[clamp(1.35rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.03em]"
                >
                  {site.email}
                </a>
                <CopyButton value={site.email} label="Copy email address" />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <Button asChild size="lg">
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent('Hello Joel')}`}>
                      Write to me
                    </a>
                  </Button>
                </Magnetic>
                {site.resumeUrl && (
                  <Magnetic>
                    <Button asChild size="lg" variant="outline">
                      <a href={site.resumeUrl} download>
                        Download CV
                      </a>
                    </Button>
                  </Magnetic>
                )}
              </div>
            </Reveal>

            <div className="lg:col-span-3 lg:col-start-10">
              <Eyebrow>Elsewhere</Eyebrow>
              <Reveal as="ul" stagger={0.08} className="mt-3 divide-y divide-border border-y border-border">
                {site.socials.map((s) => (
                  <RevealItem as="li" key={s.label}>
                    <ArrowLink href={s.href} className="flex w-full justify-between py-3.5 text-base">
                      {s.label}
                    </ArrowLink>
                  </RevealItem>
                ))}
              </Reveal>
              <p className="mt-5 text-sm text-muted-foreground">Based in {site.status.location}.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
