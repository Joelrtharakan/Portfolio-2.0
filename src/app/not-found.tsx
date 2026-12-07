import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Container, Eyebrow } from '@/components/ui/layout';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center">
      <Container>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-6 text-display-xl font-medium">
          Signal lost<span className="text-primary">.</span>
        </h1>
        <p className="mt-6 max-w-prose text-lead text-muted-foreground">
          The page you were looking for doesn’t exist or has moved.
        </p>
        <Button asChild size="lg" className="mt-10">
          <a href="/">Back to the homepage</a>
        </Button>
      </Container>
    </section>
  );
}
