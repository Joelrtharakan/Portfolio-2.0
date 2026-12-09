import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Stack from '@/components/sections/stack';
import Work from '@/components/sections/work';
import Journey from '@/components/sections/journey';
import Beyond from '@/components/sections/beyond';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stack />
      <Work />
      <Journey />
      <Beyond />
      <Contact />
    </>
  );
}
