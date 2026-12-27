import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  const togglePin = (idx: number) => {
    setPinnedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#1f1f1f] bg-[#070504] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 70%)',
          filter: 'blur(52px)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8a29e]">
              <span className="font-bold text-orange-500">+</span>
              <span>My Services</span>
            </div>
            <h2
              className="text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[#f5f5f4] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              How I Help You <span className="text-orange-500">Grow</span>
            </h2>
          </div>

          <a
            href="#contact"
            className="cta-glow inline-flex w-fit items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-semibold tracking-wide"
          >
            <span>Start a Project</span>
            <span className="cta-arrow-badge h-7 w-7">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>
        </div>

        {/* Clean horizontal rows separated by subtle #1f1f1f borders */}
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {SERVICES.map((service, idx) => {
            const isOpen = hoveredIndex === idx || pinnedIndex === idx;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group transition-colors duration-300 ${
                  isOpen ? 'bg-orange-500/[0.035]' : 'hover:bg-orange-500/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => togglePin(idx)}
                  aria-expanded={isOpen}
                  className="grid w-full cursor-pointer grid-cols-1 gap-4 py-7 text-left sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  {/* Left: Number + Divider Hairline */}
                  <div className="flex items-center gap-4 lg:col-span-3">
                    <span
                      className={`text-xs font-semibold tracking-[0.2em] transition-colors duration-300 ${
                        isOpen ? 'text-orange-400' : 'text-[#a8a29e]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`hidden h-px flex-1 transition-colors duration-300 lg:block ${
                        isOpen ? 'bg-orange-500/50' : 'bg-[#1f1f1f]'
                      }`}
                    />
                  </div>

                  {/* Center: Large Bold Title + Revealable Description & Tags */}
                  <div className="lg:col-span-7">
                    <h3
                      className={`break-words text-[2rem] font-medium leading-[1.04] tracking-[-0.01em] transition-colors duration-300 sm:text-5xl lg:text-[3.35rem] ${
                        isOpen ? 'text-orange-400' : 'text-[#f5f5f4]'
                      }`}
                      style={{ fontFamily: 'var(--font-condensed)' }}
                    >
                      {service.title}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="details"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a8a29e] sm:text-base">
                            {service.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 pb-1">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-orange-500/25 bg-orange-500/[0.08] px-3 py-1 text-[11px] font-medium text-orange-200/90"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right: Circular Orange Arrow Icon */}
                  <div className="flex items-center lg:col-span-2 lg:justify-end">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'scale-110 rotate-6 border-orange-400 bg-orange-500 text-white shadow-[0_0_28px_rgba(249,115,22,0.65)]'
                          : 'border-orange-500/40 bg-orange-500/15 text-orange-400 group-hover:bg-orange-500 group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
