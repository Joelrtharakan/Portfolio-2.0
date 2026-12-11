import { site } from '@/lib/site';
import { Container } from '@/components/ui/layout';

export default function Footer() {
  return (
    <footer id="footer" className="relative z-10 border-t border-border">
      <Container className="flex items-center justify-between py-8 text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {site.name}.
        </p>
      </Container>
    </footer>
  );
}
