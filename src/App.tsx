import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { CtaMarquee } from './components/CtaMarquee';
import { Contact } from './components/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#070504] text-[#f5f5f4]">
        {/* Subtle full-page film grain texture */}
        <div
          aria-hidden="true"
          className="grain-overlay fixed inset-0 z-40 h-full w-full"
        />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <Marquee />
          <About />
          <SelectedWork />
          <Services />
          <Testimonials />
          <CtaMarquee />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
