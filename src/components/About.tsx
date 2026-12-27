import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-b border-white/[0.08] bg-[#070504] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle burnt-orange ambient corner glow matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 70%)',
          filter: 'blur(48px)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Kicker + Bold Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8a29e]">
              <span className="font-bold text-orange-500">+</span>
              <span>About Me</span>
            </div>

            <div className="mb-7 h-px w-full bg-gradient-to-r from-white/15 via-orange-500/25 to-transparent" />

            <h2
              className="text-4xl font-semibold leading-[0.95] tracking-[-0.015em] text-[#f5f5f4] sm:text-6xl lg:text-[4.25rem]"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              Smart Tech.
              <br />
              <span className="text-orange-500">Zero Compromise.</span>
            </h2>
          </motion.div>

          {/* Right Column: Short Intro + Reference-style Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-8"
          >
            <p
              className="max-w-2xl text-2xl font-normal leading-[1.32] tracking-[-0.01em] text-[#f5f5f4]/95 sm:text-[1.75rem] lg:text-[2rem]"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              Hey there, I&apos;m Tez Newar — an AI-powered web developer who
              uses modern AI workflows to build agency-level, premium websites
              in record time at budget-friendly rates.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#a8a29e] sm:text-base">
              By pairing intelligent automation with sharp design taste, I cut
              out bloated agency timelines and overhead — so you get fast,
              high-converting websites crafted to turn visitors into clients.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="cta-glow inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-semibold tracking-wide"
              >
                <span>Start a Project</span>
                <span className="cta-arrow-badge h-7 w-7">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>

              <a
                href="#work"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#d6d3d1] transition-colors hover:text-orange-400"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4 text-orange-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
