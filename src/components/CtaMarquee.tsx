import { CTA_MARQUEE_ITEMS } from '../data/portfolio';

function GlowingStar() {
  return (
    <span className="inline-flex shrink-0 items-center px-3 sm:px-5" aria-hidden="true">
      <svg
        className="h-9 w-9 text-orange-500 drop-shadow-[0_0_22px_rgba(249,115,22,0.9)] sm:h-12 sm:w-12 lg:h-16 lg:w-16"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

function CtaSequence({ keyPrefix }: { keyPrefix: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {CTA_MARQUEE_ITEMS.map((item, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center">
          <span
            className="whitespace-nowrap px-4 uppercase leading-none tracking-[-0.015em] text-[#f5f5f4] transition-colors duration-300 group-hover:text-orange-100 sm:px-6"
            style={{
              fontFamily: 'var(--font-condensed)',
              fontWeight: 600,
              fontSize: 'clamp(2.5rem, 8.8vw, 7.2rem)',
            }}
          >
            {item}
          </span>
          <GlowingStar />
        </div>
      ))}
    </div>
  );
}

export function CtaMarquee() {
  return (
    <a
      href="#contact"
      aria-label="Let's work together — jump to contact form"
      className="marquee-wrapper group relative block w-full overflow-hidden border-y border-[#1f1f1f] bg-[#0a0604] py-6 transition-colors duration-300 hover:border-orange-500/35 sm:py-8 lg:py-10"
    >
      {/* Subtle burnt-orange horizontal wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070504] via-orange-600/[0.11] to-[#070504]"
      />

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070504] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070504] to-transparent sm:w-32"
      />

      <div className="marquee-track items-center" style={{ animationDuration: '24s' }}>
        <CtaSequence keyPrefix="cta-a" />
        <CtaSequence keyPrefix="cta-b" />
        <CtaSequence keyPrefix="cta-c" />
        <CtaSequence keyPrefix="cta-d" />
      </div>
    </a>
  );
}
