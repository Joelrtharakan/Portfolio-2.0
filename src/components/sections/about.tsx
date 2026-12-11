import { profile } from '@/lib/data';
import { Section, Eyebrow } from '@/components/ui/layout';
import { Reveal, RevealItem } from '@/components/motion/reveal';
import { ScrollText } from '@/components/motion/scroll-text';

/**
 * Scene 02 — The Mind (Bento-Editorial Feature).
 * Pairs the scroll-scrubbed biography with a 2x2 architectural fact grid
 * and focus-area pills.
 */
export default function About() {
  return (
    <Section
      id="about"
      title={[
        { text: 'Curious by nature, driven by AI.' },
        { text: 'Building software that’s intelligent.', muted: true },
      ]}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-7">
          <ScrollText
            text={profile.intro}
            className="text-justify font-editorial text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.45] tracking-[-0.02em] text-foreground [hyphens:auto]"
          />

          <Reveal className="mt-10">
            <Eyebrow>Focus areas</Eyebrow>
            <Reveal as="ul" stagger={0.05} className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <RevealItem
                  as="li"
                  key={i}
                  className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm backdrop-blur-sm"
                >
                  {i}
                </RevealItem>
              ))}
            </Reveal>
          </Reveal>
        </div>

        <Reveal as="ul" stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          {profile.facts.map((f, i) => (
            <RevealItem
              as="li"
              key={f.label}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/45 p-5 backdrop-blur-sm transition-colors duration-base hover:border-border-strong"
            >
              <div className="flex items-center justify-between">
                <Eyebrow>{f.label}</Eyebrow>
                <span className="font-mono text-[10px] text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-sm font-medium leading-snug text-foreground sm:text-base">{f.value}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
