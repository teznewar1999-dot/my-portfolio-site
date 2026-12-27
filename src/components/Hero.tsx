import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Rocket, Sparkles, Zap } from 'lucide-react';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle depth parallax on scroll
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full scroll-mt-24 flex-col justify-end overflow-hidden bg-[#070504] pt-20 lg:min-h-[100svh] lg:pt-28"
    >
      {/* Subtle vertical editorial hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] opacity-[0.045]"
      >
        <div className="h-full w-full grid grid-cols-4 border-x border-orange-100/40">
          <div className="border-r border-orange-100/40" />
          <div className="border-r border-orange-100/40" />
          <div className="border-r border-orange-100/40" />
          <div />
        </div>
      </div>

      {/* Sweeping burnt-orange copper haze matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 65% at 0% 42%, rgba(234, 88, 12, 0.34) 0%, rgba(7, 5, 4, 0) 68%), radial-gradient(50% 65% at 100% 46%, rgba(249, 115, 22, 0.28) 0%, rgba(7, 5, 4, 0) 68%), radial-gradient(60% 45% at 50% 0%, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 70%)',
        }}
      />

      {/* Main Centered Backlight Glow Behind Portrait */}
      <motion.div
        aria-hidden="true"
        style={{ scale: glowScale }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {/* Wide burnt-orange copper aura */}
        <div
          className="ember-pulse absolute left-1/2 top-[54%] h-[540px] w-[540px] rounded-full sm:h-[680px] sm:w-[680px] lg:h-[820px] lg:w-[820px]"
          style={{
            background:
              'radial-gradient(circle, rgba(249, 115, 22, 0.56) 0%, rgba(234, 88, 12, 0.3) 34%, rgba(154, 52, 18, 0.12) 58%, rgba(7, 5, 4, 0) 75%)',
            filter: 'blur(36px)',
          }}
        />
        {/* Tight hot-ember rim light right behind head & shoulders */}
        <div
          className="absolute left-1/2 top-[44%] h-[280px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[360px] sm:w-[440px] lg:h-[420px] lg:w-[540px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(251, 146, 60, 0.55) 0%, rgba(234, 88, 12, 0.28) 45%, rgba(7, 5, 4, 0) 75%)',
            filter: 'blur(44px)',
          }}
        />
      </motion.div>

      {/* Massive Background Display Text: "TEZ NEWAR" */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex select-none justify-center px-2 sm:top-[16%] lg:top-[18%]"
      >
        <h1
          className="hero-wordmark whitespace-nowrap text-center uppercase"
          style={{
            fontSize: 'clamp(3.6rem, 22.2vw, 22rem)',
          }}
        >
          TEZ NEWAR
          <span className="sr-only"> — AI-Powered Web Developer</span>
        </h1>
      </motion.div>

      {/* Subtle micro label near top-center below nav */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="pointer-events-none absolute inset-x-0 top-[76px] z-20 flex justify-center px-3 sm:top-[88px] lg:top-[92px]"
      >
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-orange-500/20 bg-[#120b07]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-orange-300/90 backdrop-blur-md sm:px-3.5 sm:text-[11px] sm:tracking-[0.22em]">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-orange-400" />
          <span className="truncate">Available for New Projects</span>
        </div>
      </motion.div>

      {/* Center Portrait Layered Over Massive Text */}
      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0, y: 42, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 mx-auto mt-auto flex w-full justify-center overflow-hidden pt-20 sm:pt-24 lg:overflow-visible lg:pt-10"
      >
        <div className="relative flex w-full max-w-[920px] justify-center">
          <img
            src="/images/tez-photo.png"
            alt="Tez Newar, AI-powered web developer seated at a desk with a laptop"
            className="h-[52svh] w-auto max-w-[96vw] select-none object-contain object-bottom sm:h-[66svh] sm:max-w-none lg:h-[90svh] xl:h-[96svh]"
            style={{
              filter:
                'drop-shadow(0 -14px 42px rgba(234, 88, 12, 0.28)) contrast(1.03) saturate(1.02)',
            }}
            draggable={false}
          />
          {/* Mobile-only smooth fade directly under portrait edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(7, 5, 4, 0) 0%, rgba(7, 5, 4, 0.85) 75%, #070504 100%)',
            }}
          />
        </div>
      </motion.div>

      {/* Desktop bottom dark vignette blending portrait desk smoothly into marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-36 lg:block"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 5, 4, 0) 0%, rgba(7, 5, 4, 0.58) 54%, rgba(7, 5, 4, 0.96) 90%, #070504 100%)',
        }}
      />

      {/* Side Overlay Content: normal flow below portrait on mobile, flanking overlay on desktop */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] bg-[#070504] px-5 pb-8 pt-4 sm:px-8 sm:pb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:px-10 lg:pb-10 lg:pt-0 xl:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          {/* Left Bottom Tagline & Primary Orange CTA */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.78, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[330px] sm:max-w-[360px] lg:max-w-[310px] xl:max-w-[350px]"
          >
            <div className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Web Developer</span>
            </div>

            <p className="text-[19px] font-medium leading-[1.28] tracking-[-0.015em] text-[#f5f5f4] sm:text-[22px] lg:text-[20px] xl:text-[23px]">
              Premium AI-Powered Websites.{' '}
              <span className="text-[#a8a29e]">Fraction of the Cost.</span>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="cta-glow inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-semibold tracking-wide"
              >
                <span>Explore Live Work</span>
                <span className="cta-arrow-badge h-7 w-7">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Bottom Floating Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.78, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="w-full sm:w-auto lg:self-end"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-surface group relative w-full overflow-hidden rounded-2xl border border-orange-400/20 px-4 py-3.5 transition-colors duration-300 hover:border-orange-400/40 sm:w-auto sm:px-5 sm:py-4"
            >
              {/* Subtle top orange gleam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-orange-400">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <div>
                    <p
                      className="text-lg font-semibold leading-none tracking-wide text-[#f5f5f4]"
                      style={{ fontFamily: 'var(--font-condensed)' }}
                    >
                      4+ Live Client Projects
                    </p>
                    <p className="mt-1 text-[11px] text-[#a8a29e]">
                      Production shipped &amp; live
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-8 w-px bg-gradient-to-b from-transparent via-orange-400/45 to-transparent sm:block"
                />

                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-400">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p
                      className="text-lg font-semibold leading-none tracking-wide text-orange-300"
                      style={{ fontFamily: 'var(--font-condensed)' }}
                    >
                      Fast Delivery
                    </p>
                    <p className="mt-1 text-[11px] text-[#a8a29e]">
                      AI-accelerated workflow
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
