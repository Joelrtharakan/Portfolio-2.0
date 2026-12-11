'use client';

import { motion } from 'framer-motion';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';

/**
 * Bespoke, animated architectural visuals for the three featured projects.
 * Each visual directly represents the project's actual AI pipeline (from data.ts)
 * using crisp vector geometry, travelling data pulses, and theme-aware tokens,
 * rather than generic stock imagery or fabricated UI screenshots.
 */

export function ProjectAnimatedVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'autoscreenx':
      return <AutoScreenXVisual />;
    case 'smartbill-ai':
      return <SmartBillVisual />;
    case 'boredom-breaker':
      return <BoredomBreakerVisual />;
    default:
      return null;
  }
}

/* ── 01. AutoScreenX: Multimodal Explainable ML (SHAP + Grad-CAM Fusion) ── */
function AutoScreenXVisual() {
  const reduce = useSafeReducedMotion();
  const shapBars = [0.78, 0.54, 0.9, 0.42, 0.66];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      {/* Subtle architectural grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Multimodal Fusion · SHAP + Grad-CAM
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Explainable Pipeline
          </span>
        </div>

        <div className="grid grid-cols-12 items-center gap-4 py-2">
          {/* Branch A: Tabular AutoML + SHAP */}
          <div className="col-span-5 space-y-2.5 rounded-md border border-border bg-surface/70 p-3 sm:p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              TPOT / FLAML · SHAP
            </p>
            <div className="space-y-2">
              {shapBars.map((w, i) => (
                <div key={i} className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: `${w * 100}%` }}
                    animate={
                      reduce
                        ? undefined
                        : {
                            width: [`${w * 100}%`, `${Math.min(0.98, w + 0.12) * 100}%`, `${w * 100}%`],
                            opacity: [0.7, 1, 0.7],
                          }
                    }
                    transition={{
                      duration: 3.2 + i * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Center: Late-Fusion Signal */}
          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <svg viewBox="0 0 80 48" className="w-full overflow-visible" aria-hidden>
              <path
                d="M 0 12 C 30 12, 30 24, 40 24 C 50 24, 50 12, 80 12"
                fill="none"
                stroke="hsl(var(--border-strong))"
                strokeWidth="1.2"
              />
              <path
                d="M 0 36 C 30 36, 30 24, 40 24 C 50 24, 50 36, 80 36"
                fill="none"
                stroke="hsl(var(--border-strong))"
                strokeWidth="1.2"
              />
              {!reduce && (
                <>
                  <motion.circle
                    r="2.8"
                    fill="hsl(var(--primary))"
                    animate={{ cx: [0, 40, 80], cy: [12, 24, 12] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.circle
                    r="2.8"
                    fill="hsl(var(--accent))"
                    animate={{ cx: [80, 40, 0], cy: [36, 24, 36] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              )}
              <circle cx="40" cy="24" r="5" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            </svg>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-subtle-foreground">
              Fusion
            </span>
          </div>

          {/* Branch B: MobileNetV2 + Grad-CAM Heatmap */}
          <div className="col-span-5 relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md border border-border bg-surface/70 p-3">
            <p className="absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              MTCNN · Grad-CAM
            </p>
            {/* Geometric detection frame */}
            <div className="relative flex size-20 items-center justify-center rounded-full border border-border-strong sm:size-24">
              <motion.div
                aria-hidden
                className="absolute inset-1 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, hsl(var(--primary) / 0.55), hsl(var(--accent) / 0.25) 55%, transparent 75%)',
                }}
                animate={
                  reduce
                    ? undefined
                    : {
                        scale: [0.92, 1.08, 0.92],
                        opacity: [0.65, 1, 0.65],
                      }
                }
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Scanning reticle line */}
              {!reduce && (
                <motion.div
                  aria-hidden
                  className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                  animate={{ top: ['15%', '85%', '15%'] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <span className="relative size-2 rounded-full border border-primary bg-background" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>Score + Reliability Estimate</span>
          <span>Research &amp; Educational Framework</span>
        </div>
      </div>
    </div>
  );
}

/* ── 02. SmartBill AI: Conversational NLU → SQL Server Pipeline ── */
function SmartBillVisual() {
  const reduce = useSafeReducedMotion();
  const rows = [
    { label: 'Intent', value: 'TF-IDF Classifier' },
    { label: 'Temporal', value: 'Date Entity Parser' },
    { label: 'Storage', value: 'SQL Server · VAT' },
  ];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--border-strong)) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Conversational NLU · Flask + SQL Server
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            Intent → Query
          </span>
        </div>

        <div className="grid grid-cols-12 items-center gap-4 py-2">
          {/* Left: Signal Waveform / Utterance Stream */}
          <div className="col-span-5 flex flex-col justify-center gap-3 rounded-md border border-border bg-surface/70 p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              Natural Language Input
            </span>
            <div className="flex h-12 items-end gap-1.5">
              {[0.4, 0.85, 0.55, 1.0, 0.7, 0.9, 0.45, 0.75, 0.6, 0.88].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-full rounded-sm bg-primary/80"
                  style={{ height: `${h * 100}%` }}
                  animate={
                    reduce
                      ? undefined
                      : {
                          scaleY: [0.55, 1, 0.55],
                          opacity: [0.5, 1, 0.5],
                        }
                  }
                  transition={{
                    duration: 1.8,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Middle: Optical Routing */}
          <div className="col-span-2 flex items-center justify-center">
            <div className="relative h-px w-full bg-border-strong">
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="absolute -top-1 size-2 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
                  animate={{ left: ['0%', '90%'], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </div>
          </div>

          {/* Right: Structured Invoice Resolution */}
          <div className="col-span-5 space-y-2">
            {rows.map((r, i) => (
              <motion.div
                key={r.label}
                className="flex items-center justify-between rounded-md border border-border bg-surface/70 px-3 py-2.5"
                animate={
                  reduce
                    ? undefined
                    : {
                        borderColor: [
                          'hsl(var(--border))',
                          'hsl(var(--primary) / 0.55)',
                          'hsl(var(--border))',
                        ],
                      }
                }
                transition={{
                  duration: 2.8,
                  delay: i * 0.7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  {r.label}
                </span>
                <span className="text-xs font-medium text-foreground">{r.value}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>Invoice Creation &amp; Search</span>
          <span>Automated VAT Reporting</span>
        </div>
      </div>
    </div>
  );
}

/* ── 03. AI-Powered Boredom Breaker: RoBERTa + Contextual Bandit Orbit ── */
function BoredomBreakerVisual() {
  const reduce = useSafeReducedMotion();
  const nodes = ['Activities', 'Music', 'Micro-tasks'];

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background-2/80 p-5 backdrop-blur-sm sm:p-7">
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            RoBERTa Emotion State · ChromaDB Memory
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            Contextual Bandit
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-2">
          {/* Concentric Adaptive Orbitals */}
          <div className="relative flex size-44 items-center justify-center sm:size-52">
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full border border-dashed border-border-strong"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-6 rounded-full border border-primary/40"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-12 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, hsl(var(--primary) / 0.25), hsl(var(--accent) / 0.12) 60%, transparent 75%)',
              }}
              animate={reduce ? undefined : { scale: [0.9, 1.12, 0.9] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Center Core */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                RoBERTa
              </span>
              <span className="mt-0.5 text-xs font-medium text-foreground">Mood Vector</span>
            </div>

            {/* Three Intervention Nodes */}
            {nodes.map((label, i) => {
              const positions = [
                'left-1/2 -top-2 -translate-x-1/2',
                '-bottom-1 -left-4',
                '-bottom-1 -right-4',
              ];
              return (
                <motion.div
                  key={label}
                  className={`absolute ${positions[i]} rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-[10px] text-foreground shadow-sm`}
                  animate={
                    reduce
                      ? undefined
                      : {
                          borderColor: [
                            'hsl(var(--border))',
                            'hsl(var(--primary))',
                            'hsl(var(--border))',
                          ],
                        }
                  }
                  transition={{
                    duration: 3,
                    delay: i * 1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {label}
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle-foreground">
          <span>FastAPI + PyTorch</span>
          <span>Adaptive Personalisation</span>
        </div>
      </div>
    </div>
  );
}
