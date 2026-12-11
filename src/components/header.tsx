'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scenes, site } from '@/lib/site';
import { ease, duration } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { useActiveScene } from '@/hooks/use-active-section';
import { useLenis } from '@/components/providers';
import ThemeToggle from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/motion/magnetic';
import { Container } from '@/components/ui/layout';
import { ArrowLink, StatusDot } from '@/components/ui/primitives';

export default function Header() {
  const lenis = useLenis();
  const active = useActiveScene();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  /* ── Scroll behaviour: frosted bar after leaving the top, hide on scroll down ── */
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 200);
  });

  /* ── Mobile menu: lock scroll, make the page inert, handle Escape ── */
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const root = document.documentElement;
    const page = [document.getElementById('main'), document.getElementById('footer')];
    if (open) {
      lenis?.stop();
      root.style.overflow = 'hidden';
      page.forEach((el) => el?.setAttribute('inert', ''));
      firstLinkRef.current?.focus();
    } else {
      lenis?.start();
      root.style.overflow = '';
      page.forEach((el) => el?.removeAttribute('inert'));
    }
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        menuButtonRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onResize = () => mq.matches && close();
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onResize);
    };
  }, [open, close]);

  /** Smoothly scroll to a scene (closing mobile menu first if open). */
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    close();
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(id === 'top' ? 0 : target, {
          offset: id === 'top' ? 0 : -16,
          duration: reduce ? 0 : 1.1,
        });
      } else {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-header"
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: duration.slow, ease: ease.outExpo }}
        onFocusCapture={() => setHidden(false)}
      >
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 border-b transition-[background-color,border-color,backdrop-filter] duration-slow',
            scrolled && !open
              ? 'border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent bg-transparent'
          )}
        />

        <Container className="relative flex h-header items-center justify-between gap-6">
          {/* JRT Logo & Wordmark */}
          <a
            href="#top"
            onClick={(e) => (open ? goTo(e, 'top') : undefined)}
            className="group flex items-center gap-2.5 font-display text-[1.0625rem] font-semibold tracking-[-0.03em]"
          >
            <Image
              src="/header-icon.png"
              alt="JRT logo"
              width={32}
              height={32}
              priority
              className="size-8 shrink-0 rounded-md object-contain transition-transform duration-slow ease-out-expo group-hover:scale-105"
            />
            <span className="hidden xs:inline">Joel R Tharakan</span>
          </a>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground md:inline-flex">
              <StatusDot />
              {site.status.location}
            </span>
            <ThemeToggle />
            {site.resumeUrl && (
              <Button asChild variant="outline" size="sm" className="hidden lg:inline-flex">
                <a href={site.resumeUrl} download>
                  CV
                </a>
              </Button>
            )}
            <Magnetic className="hidden sm:inline-block">
              <Button asChild size="sm">
                <a href="#contact">Let’s talk</a>
              </Button>
            </Magnetic>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative inline-flex size-10 items-center justify-center rounded-full lg:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span
                aria-hidden
                className={cn(
                  'absolute h-px w-5 bg-foreground transition-transform duration-slow ease-out-expo',
                  open ? 'rotate-45' : '-translate-y-[4px]'
                )}
              />
              <span
                aria-hidden
                className={cn(
                  'absolute h-px w-5 bg-foreground transition-transform duration-slow ease-out-expo',
                  open ? '-rotate-45' : 'translate-y-[4px]'
                )}
              />
            </button>
          </div>
        </Container>

        {/* Reading progress */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={cn(
            'absolute inset-x-0 bottom-0 h-px origin-left bg-primary transition-opacity duration-slow',
            scrolled && !open ? 'opacity-100' : 'opacity-0'
          )}
        />
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-background lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: duration.slow, ease: ease.inOut }}
          >
            <Container className="flex flex-1 flex-col justify-between pb-10 pt-[calc(var(--header-h)+1.5rem)]">
              <nav aria-label="Mobile">
                <ul>
                  {scenes.map((s, i) => (
                    <li key={s.id} className="overflow-hidden border-b border-border">
                      <motion.a
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={`#${s.id}`}
                        onClick={(e) => goTo(e, s.id)}
                        className="flex items-baseline justify-between py-3.5 font-display text-[clamp(1.75rem,8vw,2.75rem)] font-medium leading-none tracking-[-0.04em]"
                        initial={{ y: '110%' }}
                        animate={{ y: '0%' }}
                        transition={{ duration: duration.cinematic, ease: ease.outExpo, delay: 0.1 + i * 0.04 }}
                      >
                        <span>{s.title}</span>
                        <span className="eyebrow">{s.index}</span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="mt-10 space-y-6"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.slow, ease: ease.outExpo, delay: 0.45 }}
              >
                <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <StatusDot />
                  {site.status.label}
                </p>
                <ArrowLink href={`mailto:${site.email}`} plain className="text-lg">
                  {site.email}
                </ArrowLink>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <ArrowLink href={s.href} className="text-sm text-muted-foreground">
                        {s.label}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Desktop Floating Bottom Dock */}
      <nav
        aria-label="Primary"
        className="fixed bottom-6 left-1/2 z-header hidden -translate-x-1/2 lg:flex"
      >
        <ul className="flex items-center gap-0.5 rounded-full border border-border-strong/70 bg-background/80 p-1.5 shadow-lg backdrop-blur-2xl">
          {scenes.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => goTo(e, s.id)}
                  title={s.title}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-base',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-active"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-2 ring-1 ring-border-strong/60"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="font-mono text-[10px] text-primary">{s.index}</span>
                  <span>{s.label}</span>
                </a>
              </li>
            );
          })}
          {scrolled && (
            <li className="ml-1 border-l border-border pl-1.5">
              <a
                href="#top"
                onClick={(e) => goTo(e, 'top')}
                aria-label="Return to top"
                className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <ArrowUp aria-hidden className="size-3.5" />
              </a>
            </li>
          )}
        </ul>
      </nav>

      {/* Mobile floating return-to-top control */}
      <AnimatePresence>
        {scrolled && !open && (
          <motion.a
            href="#top"
            onClick={(e) => goTo(e, 'top')}
            aria-label="Return to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: duration.base, ease: ease.outExpo }}
            className="fixed bottom-5 right-5 z-header inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/80 text-muted-foreground shadow-sm backdrop-blur-xl transition-colors hover:border-border-strong hover:text-foreground lg:hidden"
          >
            <ArrowUp aria-hidden className="size-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
