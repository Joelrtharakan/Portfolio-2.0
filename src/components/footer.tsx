import { site } from '@/lib/site';
import { Container } from '@/components/ui/layout';
import { ArrowLink } from '@/components/ui/primitives';

export default function Footer() {
  return (
    <footer id="footer" className="relative z-10 border-t border-border">
      <Container className="flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js, deployed on Firebase.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.socials.map((s) => (
            <li key={s.label}>
              <ArrowLink href={s.href} className="text-muted-foreground hover:text-foreground">
                {s.label}
              </ArrowLink>
            </li>
          ))}
          <li>
            <ArrowLink href="#top" plain className="text-muted-foreground hover:text-foreground">
              Back to top ↑
            </ArrowLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
