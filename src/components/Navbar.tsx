import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string>('#work');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);

      const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
      const scrollPos = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(`#${sectionIds[i]}`);
          return;
        }
      }
      setActiveHref('');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#070504]/85 backdrop-blur-md transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-4'
      }`}
    >

      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Left Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Tez Newar home"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.9)] transition-transform duration-300 group-hover:scale-125" />
          <span
            className="text-xl font-bold tracking-[0.06em] text-[#f5f5f4] sm:text-2xl"
            style={{ fontFamily: 'var(--font-condensed)' }}
          >
            TEZ NEWAR
          </span>
        </a>

        {/* Center Glassmorphic Pill Links */}
        <div
          onMouseLeave={() => setHoveredHref(null)}
          className="glass-surface hidden items-center gap-1 rounded-full p-1.5 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isHighlighted =
              hoveredHref === link.href ||
              (hoveredHref === null && activeHref === link.href);

            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                className={`relative rounded-full px-5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  isHighlighted
                    ? 'text-[#f5f5f4]'
                    : 'text-[#a8a29e] hover:text-[#f5f5f4]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-pill-highlight"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-orange-400/20 bg-white/[0.08]"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right Primary Orange CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="cta-glow hidden items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-[13px] font-semibold tracking-wide sm:inline-flex"
          >
            <span>Start a Project</span>
            <span className="cta-arrow-badge h-7 w-7">
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f5f5f4] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface mx-5 mt-3 rounded-3xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#f5f5f4]/90 transition-colors hover:bg-white/[0.06] hover:text-orange-400"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="cta-glow mt-2 inline-flex items-center justify-center gap-2.5 rounded-full py-2.5 pl-5 pr-2 text-sm font-semibold"
              >
                <span>Start a Project</span>
                <span className="cta-arrow-badge h-7 w-7">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
