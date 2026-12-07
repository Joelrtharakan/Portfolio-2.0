import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Work from '@/components/sections/work';
import Stack from '@/components/sections/stack';
import Journey from '@/components/sections/journey';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Stack />
      <Journey />
      <Contact />
    </>
  );
}
