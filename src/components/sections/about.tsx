import Image from 'next/image';
import { profile } from '@/lib/data';
import { site } from '@/lib/site';
import { Section, Eyebrow } from '@/components/ui/layout';
import { Reveal, RevealItem } from '@/components/motion/reveal';
import { ScrollText } from '@/components/motion/scroll-text';
import { ParallaxMedia } from '@/components/motion/parallax';
import { ClipReveal } from '@/components/motion/clip-reveal';

/** Engineering Snapshot — editorial introduction. */
export default function About() {
  return (
    <Section
      id="about"
      title={[
        { text: 'Curious by nature, driven by AI.' },
        { text: 'Building software that’s intelligent.', muted: true },
      ]}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ScrollText text={profile.intro} className="text-title sm:text-justify font-normal text-foreground [hyphens:auto]" />

          <Reveal className="mt-12">
            <Eyebrow>Focus areas</Eyebrow>
            <Reveal as="ul" stagger={0.06} className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <RevealItem as="li" key={i} className="rounded-full border border-border px-4 py-2 text-sm">
                  {i}
                </RevealItem>
              ))}
            </Reveal>
          </Reveal>

          <Reveal as="ul" stagger={0.07} className="mt-12 divide-y divide-border border-y border-border">
            {profile.facts.map((f) => (
              <RevealItem as="li" key={f.label} className="grid grid-cols-3 gap-4 py-4 text-sm sm:text-base">
                <span className="eyebrow self-center">{f.label}</span>
                <span className="col-span-2">{f.value}</span>
              </RevealItem>
            ))}
          </Reveal>
        </div>

        <figure className="lg:col-span-4 lg:col-start-9">
          <ClipReveal delay={0.1}>
            <ParallaxMedia className="aspect-[4/5] rounded-lg border border-border bg-surface" amount={5}>
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover object-top grayscale-[20%] transition-[filter] duration-slow hover:grayscale-0"
              />
            </ParallaxMedia>
          </ClipReveal>
          <figcaption className="mt-3 flex justify-between border-t border-border pt-3">
            <Eyebrow>{site.name}</Eyebrow>
            <Eyebrow>AI &amp; Data Science</Eyebrow>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
