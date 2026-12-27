import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolio';

function renderFormattedQuote(quote: string) {
  const parts = quote.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#f5f5f4]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function Testimonials() {
  const gridColsClass =
    TESTIMONIALS.length === 1
      ? 'grid-cols-1 max-w-2xl'
      : TESTIMONIALS.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-3';

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#1f1f1f] bg-[#070504] py-20 sm:py-28 lg:py-32"
    >
      {/* Warm copper ambient glow behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 72%)',
          filter: 'blur(54px)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Header Column matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8a29e]">
              <span className="font-bold text-orange-500">+</span>
              <span>Testimonials</span>
            </div>
            <h2
              className="text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[#f5f5f4] sm:text-5xl"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              Trusted by <span className="text-orange-500">Clients</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a8a29e]">
              Real feedback from founders who wanted agency quality without
              agency pricing.
            </p>
          </motion.div>

          {/* Right Glassmorphic Dark Review Cards */}
          <div className={`grid gap-5 lg:col-span-8 ${gridColsClass}`}>
            {TESTIMONIALS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 sm:p-7"
              >
                {/* Warm internal burnt-orange wash on bottom edge like reference */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-orange-600/[0.14] via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10">
                  {/* Top: Client Info + Initials */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#f5f5f4]">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-[#a8a29e]">{item.role}</p>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/15 text-xs font-semibold text-orange-300">
                      {item.initials}
                    </div>
                  </div>

                  {/* Rating Row */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <span
                      className="text-3xl font-semibold leading-none text-[#f5f5f4]"
                      style={{ fontFamily: 'var(--font-condensed)' }}
                    >
                      {item.rating}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-orange-500"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-orange-500 text-orange-500 drop-shadow-[0_0_6px_rgba(249,115,22,0.55)]"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Formatted Quote (renders **bold** cleanly with no raw asterisks) */}
                  <p className="mt-4 text-sm leading-relaxed text-[#d6d3d1] sm:text-[15px]">
                    &ldquo;{renderFormattedQuote(item.quote)}&rdquo;
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
