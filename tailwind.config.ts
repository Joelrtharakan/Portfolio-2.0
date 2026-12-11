import type { Config } from 'tailwindcss';

/** Wraps an HSL-triple CSS variable so opacity modifiers (bg-primary/10) work. */
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-editorial)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // Fluid display scale — oversized, tightly tracked editorial headings.
        'display-2xl': ['clamp(2.5rem, 11.5vw, 12rem)', { lineHeight: '0.86', letterSpacing: '-0.055em' }],
        'display-xl': ['clamp(2.75rem, 8vw, 8rem)', { lineHeight: '0.9', letterSpacing: '-0.05em' }],
        'display-lg': ['clamp(2.25rem, 5.5vw, 5.25rem)', { lineHeight: '0.95', letterSpacing: '-0.045em' }],
        'display-md': ['clamp(1.75rem, 3.4vw, 3.25rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        title: ['clamp(1.375rem, 2vw, 1.875rem)', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        lead: ['clamp(1.0625rem, 1.35vw, 1.3125rem)', { lineHeight: '1.6', letterSpacing: '-0.011em' }],
        eyebrow: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
      },
      colors: {
        background: { DEFAULT: token('background'), 2: token('background-2') },
        surface: { DEFAULT: token('surface'), 2: token('surface-2') },
        foreground: token('foreground'),
        'muted-foreground': token('muted-foreground'),
        'subtle-foreground': token('subtle-foreground'),
        border: { DEFAULT: token('border'), strong: token('border-strong') },
        primary: { DEFAULT: token('primary'), foreground: token('primary-foreground') },
        accent: { DEFAULT: token('accent'), foreground: token('accent-foreground') },
        ring: token('ring'),
      },
      spacing: {
        gutter: 'var(--gutter)',
        section: 'var(--section-y)',
        header: 'var(--header-h)',
      },
      maxWidth: {
        container: 'var(--container)',
        prose: '62ch',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      transitionTimingFunction: {
        'out-expo': 'var(--ease-out-expo)',
        'in-out-quint': 'var(--ease-in-out)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '300ms',
        slow: '600ms',
      },
      // CSS-only entrance animations: run before hydration, so above-the-fold
      // content never waits on JavaScript to become visible (protects LCP).
      keyframes: {
        rise: { from: { transform: 'translateY(110%)' }, to: { transform: 'translateY(0)' } },
        'fade-up': { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        rise: 'rise 1.1s var(--ease-out-expo) both',
        'fade-up': 'fade-up 0.8s var(--ease-out-expo) both',
      },
      zIndex: {
        header: '50',
        overlay: '60',
        skip: '110',
      },
    },
  },
  plugins: [],
} satisfies Config;
