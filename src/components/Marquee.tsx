import { MARQUEE_ITEMS } from '../data/portfolio';

function StarSeparator() {
  return (
    <span className="inline-flex items-center px-1" aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.85)]"
      >
        <path
          d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

function MarqueeSequence({ keyPrefix }: { keyPrefix: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center">
          <span
            className="whitespace-nowrap px-6 text-xl font-medium uppercase tracking-[0.06em] text-[#f5f5f4] sm:px-8 sm:text-2xl md:text-[1.7rem]"
            style={{ fontFamily: 'var(--font-condensed)' }}
          >
            {item}
          </span>
          <StarSeparator />
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div
      aria-label="Key value propositions"
      className="marquee-wrapper relative z-30 w-full overflow-hidden border-y border-orange-500/20 bg-[#0d0805]"
    >
      {/* Subtle warm ambient glow strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070504] via-orange-600/[0.08] to-[#070504]"
      />

      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070504] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070504] to-transparent sm:w-28"
      />

      <div className="marquee-track py-4 sm:py-5">
        <MarqueeSequence keyPrefix="a" />
        <MarqueeSequence keyPrefix="b" />
        <MarqueeSequence keyPrefix="c" />
        <MarqueeSequence keyPrefix="d" />
      </div>
    </div>
  );
}
