'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { stack, stackCategories, type StackCategory } from '@/lib/data';
import { sceneController } from '@/lib/scene-controller';
import { duration, ease } from '@/lib/motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import { cn } from '@/lib/utils';
import { Section, Eyebrow } from '@/components/ui/layout';

/**
 * Scene 03 — The Toolbox (Interactive Spatial Index).
 *
 * Selecting or hovering any of the 7 technology categories couples directly
 * to `sceneController.setActiveCluster(index)`, illuminating the corresponding
 * region in the persistent background while keeping all technology names
 * crisp, readable, and free of invented proficiency scores.
 */
export default function Stack() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduce = useSafeReducedMotion();

  const activeIndex = hoveredIndex ?? selectedIndex;
  const activeCategory: StackCategory = stackCategories[activeIndex];
  const activeItems = stack.filter((t) => t.category === activeCategory);

  useEffect(() => {
    sceneController.setActiveCluster(activeIndex);
    return () => sceneController.setActiveCluster(null);
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIndex((index + 1) % stackCategories.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIndex((index - 1 + stackCategories.length) % stackCategories.length);
    }
  };

  return (
    <Section
      id="stack"
      title="Tools I build with"
      intro="Technologies and frameworks across AI, full-stack engineering, and infrastructure."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: 7-Category Spatial Index */}
        <div
          role="tablist"
          aria-label="Technology categories"
          className="lg:col-span-5"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Mobile / Tablet touch-friendly pill selector */}
          <div className="flex flex-wrap gap-2 lg:hidden">
            {stackCategories.map((cat, i) => {
              const isSelected = i === activeIndex;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(i)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-base',
                    isSelected
                      ? 'border-primary/60 bg-surface-2 text-foreground'
                      : 'border-border bg-background/60 text-muted-foreground hover:text-foreground'
                  )}
                >
                  <span className="font-mono text-[10px] text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop architectural index */}
          <ul className="hidden divide-y divide-border border-y border-border lg:block">
            {stackCategories.map((cat, i) => {
              const isSelected = i === activeIndex;
              const count = stack.filter((t) => t.category === cat).length;
              return (
                <li key={cat}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(i)}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onFocus={() => setSelectedIndex(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={cn(
                      'group relative flex w-full items-center justify-between py-4 text-left transition-colors duration-base',
                      isSelected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="stack-active-bar"
                        aria-hidden
                        className="absolute inset-y-2 -left-4 w-0.5 bg-primary"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-primary/80">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl font-medium tracking-[-0.025em]">
                        {cat}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-subtle-foreground">
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Active Category Spatial Readout */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-lg border border-border bg-background/75 p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <div>
                <Eyebrow>Region {String(activeIndex + 1).padStart(2, '0')} / 07</Eyebrow>
                <h3 className="mt-2 font-display text-title font-medium tracking-[-0.025em]">
                  {activeCategory}
                </h3>
              </div>
              <Eyebrow>{activeItems.length} items</Eyebrow>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={activeCategory}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduce ? 0 : duration.base, ease: ease.outExpo }}
                className="mt-6 divide-y divide-border/70"
              >
                {activeItems.map((t) => (
                  <li key={t.name} className="flex items-center gap-3 py-3.5 text-base">
                    <span aria-hidden className="size-1.5 rounded-full bg-primary/80" />
                    <span className="font-medium text-foreground">{t.name}</span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
