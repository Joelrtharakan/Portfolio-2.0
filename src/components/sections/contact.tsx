import { site } from '@/lib/site';
import { Container, Eyebrow, SectionLabel } from '@/components/ui/layout';
import { ArrowLink } from '@/components/ui/primitives';
import { Button } from '@/components/ui/button';
import CopyButton from '@/components/copy-button';
import { ClosingHeadline, HorizonGlow } from '@/components/motion/closing-headline';
import { Magnetic } from '@/components/motion/magnetic';
import { Reveal, RevealItem } from '@/components/motion/reveal';

/** Contact — the closing experience. */
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden pb-[calc(var(--section-y)*0.8)] pt-section">
      <HorizonGlow />
      <Container className="relative">
        <SectionLabel id="contact" />
        <div className="mb-16 mt-10 md:mb-24">
          <ClosingHeadline id="contact-heading" first="Have a challenge?" second="Let’s build something that matters." />
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Eyebrow>Email</Eyebrow>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="link-underline break-all font-display text-[clamp(1.5rem,4.5vw,3.5rem)] font-medium leading-tight tracking-[-0.04em]"
              >
                {site.email}
              </a>
              <CopyButton value={site.email} label="Copy email address" />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <Button asChild size="lg" variant="accent">
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent('Hello Joel')}`}>Write to me</a>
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
                  <ArrowLink href={s.href} className="flex w-full justify-between py-4 text-lg">
                    {s.label}
                  </ArrowLink>
                </RevealItem>
              ))}
            </Reveal>
            <p className="mt-6 text-sm text-muted-foreground">Based in {site.status.location}.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
