/**
 * Site-wide identity, links and navigation.
 *
 * Anything marked `TODO(confirm)` is a placeholder awaiting Joel's
 * confirmation. Components hide features whose value is `null`, so a missing
 * asset never produces a broken button or link.
 */

export const site = {
  name: 'Joel R Tharakan',
  shortName: 'Joel',
  role: 'AI Engineer',
  roles: ['AI Engineer', 'Full-Stack Developer', 'Creative Technologist'],
  url: 'https://joeltharakanr.web.app',
  description:
    'Joel R Tharakan is an AI Engineer and full-stack developer building intelligent systems, LLM applications and research prototypes in computer vision and machine learning.',

  // TODO(confirm): repo READMEs use a different address; this is the one on the current live site.
  email: 'joelrtharakan@gmail.com',

  // TODO(confirm): no CV in the repo yet. Drop the PDF in /public and set e.g. '/Joel-R-Tharakan-CV.pdf'.
  resumeUrl: null as string | null,

  /**
   * Current professional status — verified (LQMS, Oct 2026 – present, onsite Dubai).
   * Deliberately says nothing about job-seeking availability, which is unconfirmed.
   */
  status: {
    label: 'AI Engineer Intern · LQMS Software Solutions',
    location: 'Dubai, UAE',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/Joelrtharakan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joel-r-tharakan/' },
    { label: 'Instagram', href: 'https://www.instagram.com/joelrtharakan' },
  ],
} as const;

export type SectionId = 'about' | 'work' | 'stack' | 'journey' | 'contact';

/**
 * Page sections in scroll order. The navigation and the numbered section
 * headers both derive from this list, so the two can never disagree.
 * Research (06) and Beyond Engineering (07) are added in Phase 4.
 */
export const sections: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

/** Two-digit index for a section, e.g. "02". The hero is 01. */
export const sectionIndex = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 2).padStart(2, '0');
