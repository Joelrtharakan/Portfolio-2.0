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
 * Scene 03 — The Toolbox (Horizontal Category Bar + Tactile Tech Tile Grid).
 * Selecting or hovering any category updates `sceneController.setActiveCluster`
 * and reveals its technologies in a clean multi-column bento grid.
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((index + 1) % stackCategories.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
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
      {/* 7-Category Horizontal Tab Bar */}
      <div
        role="tablist"
        aria-label="Technology categories"
        onMouseLeave={() => setHoveredIndex(null)}
        className="flex flex-wrap gap-2 border-b border-border pb-6"
      >
        {stackCategories.map((cat, i) => {
          const isSelected = i === activeIndex;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(i)}
              onMouseEnter={() => setHoveredIndex(i)}
              onFocus={() => setSelectedIndex(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={cn(
                'relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-base sm:text-sm',
                isSelected
                  ? 'border-primary/60 text-foreground'
                  : 'border-border bg-surface/40 text-muted-foreground hover:border-border-strong hover:text-foreground'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="stack-pill-active"
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="font-mono text-[10px] text-primary">{String(i + 1).padStart(2, '0')}</span>
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Header + Tile Grid */}
      <div className="mt-8">
        <div className="mb-6 flex items-baseline justify-between">
          <h3 className="font-display text-title font-semibold tracking-[-0.02em]">{activeCategory}</h3>
          <Eyebrow>{activeItems.length} technologies</Eyebrow>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={activeCategory}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: ease.outExpo }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
          >
            {activeItems.map((t, idx) => (
              <li
                key={t.name}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/45 p-4 backdrop-blur-sm transition-colors duration-base hover:border-primary/50"
              >
                <span className="font-mono text-[10px] text-subtle-foreground">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base font-medium text-foreground">{t.name}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </Section>
  );
}
