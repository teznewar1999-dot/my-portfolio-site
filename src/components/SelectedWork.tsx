import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Lock,
  Maximize2,
  Monitor,
  RefreshCw,
  Smartphone,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type ViewportMode = 'desktop' | 'mobile';

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

interface InteractiveWindowCardProps {
  project: ProjectItem;
  index: number;
  onExpand: (project: ProjectItem, mode: ViewportMode) => void;
}

function InteractiveWindowCard({
  project,
  index,
  onExpand,
}: InteractiveWindowCardProps) {
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
  const [isInteractive, setIsInteractive] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [previewImgFailed, setPreviewImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Browser Window Mockup Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#100a07] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition-colors duration-300 group-hover:border-orange-500/40">
        {/* Browser Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#160f0b] px-3.5 py-2.5 sm:px-4">
          {/* Left: Traffic dots + domain bar */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            </div>

            <div className="hidden min-w-0 flex-1 items-center gap-2 rounded-full border border-white/[0.07] bg-[#0a0604]/85 px-3 py-1 sm:flex">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
              <span className="truncate text-[11px] font-medium text-[#a8a29e]">
                {getDisplayHost(project.url)}
              </span>
            </div>
          </div>

          {/* Right: Desktop / Mobile Toggle + Lock/Reload + Expand Fullscreen */}
          <div className="flex shrink-0 items-center gap-1.5">
            {isInteractive && (
              <button
                type="button"
                onClick={() => setIsInteractive(false)}
                title="Lock preview so page scrolls normally"
                className="inline-flex items-center gap-1 rounded-full border border-orange-500/35 bg-orange-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-orange-300 transition-colors hover:bg-orange-500/25"
              >
                <Lock className="h-3 w-3" />
                <span className="hidden sm:inline">Lock</span>
              </button>
            )}

            {/* Desktop / Mobile Switcher */}
            <div
              role="group"
              aria-label={`Viewport mode for ${project.name}`}
              className="flex items-center rounded-full border border-white/10 bg-[#0a0604]/90 p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                aria-label="Desktop view"
                aria-pressed={viewportMode === 'desktop'}
                title="Desktop view"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${viewportMode === 'desktop'
                  ? 'bg-orange-500 text-white shadow-[0_0_12px_rgba(249,115,22,0.5)]'
                  : 'text-[#a8a29e] hover:text-[#f5f5f4]'
                  }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                aria-label="Mobile view"
                aria-pressed={viewportMode === 'mobile'}
                title="Mobile view"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${viewportMode === 'mobile'
                  ? 'bg-orange-500 text-white shadow-[0_0_12px_rgba(249,115,22,0.5)]'
                  : 'text-[#a8a29e] hover:text-[#f5f5f4]'
                  }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              aria-label={`Reload ${project.name}`}
              title="Reload live preview"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#0a0604]/80 text-[#a8a29e] transition-colors hover:border-orange-500/40 hover:text-[#f5f5f4] sm:h-8 sm:w-8"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onExpand(project, viewportMode)}
              aria-label={`Expand ${project.name} fullscreen`}
              title="Expand Fullscreen"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0a0604]/80 px-2.5 py-1.5 text-[11px] font-medium text-[#d6d3d1] transition-colors hover:border-orange-500/50 hover:bg-orange-500/15 hover:text-orange-300"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Expand</span>
            </button>
          </div>
        </div>

        {/* Live Embedded Iframe Stage */}
        <div className="preview-stage-bg relative flex h-[280px] w-full items-stretch justify-center overflow-hidden sm:h-[360px]">
          <div
            className={`relative h-full overflow-hidden bg-[#14100d] transition-[width,border-radius,margin,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${viewportMode === 'mobile'
              ? 'my-3 h-[calc(100%-1.5rem)] w-[280px] max-w-[92%] rounded-[24px] border-[3px] border-white/15 shadow-[0_0_40px_rgba(0,0,0,0.7)] sm:w-[340px]'
              : 'w-full rounded-none border-0'
              }`}
          >
            {/* Subtle mobile notch bar */}
            {viewportMode === 'mobile' && (
              <div
                aria-hidden="true"
                className="flex h-5 items-center justify-center bg-[#090604]"
              >
                <span className="h-1.5 w-14 rounded-full bg-white/15" />
              </div>
            )}

            <iframe
              key={`${project.id}-${reloadKey}`}
              src={project.url}
              title={`${project.name} live preview`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer-when-downgrade"
              className={`w-full border-0 bg-[#120e0b] ${viewportMode === 'mobile' ? 'h-[calc(100%-1.25rem)]' : 'h-full'
                } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
            />
          </div>

          {/* Click to Interact Live Overlay (prevents scroll-trapping & frames blocked sites cleanly) */}
          <AnimatePresence>
            {!isInteractive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-[#070504] px-5 text-center"
              >
                {/* Faded Website Preview Screenshot Background */}
                {project.previewImage && !previewImgFailed && (
                  <img
                    src={project.previewImage}
                    alt={`${project.name} — ${project.category} website preview`}
                    loading="lazy"
                    onError={() => setPreviewImgFailed(true)}
                    className="pointer-events-none absolute inset-0 h-full w-full scale-100 object-cover object-top opacity-60 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-50"
                  />
                )}

                {/* Dark gradient overlay keeping title & buttons razor-sharp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070504] via-[#070504]/50 to-[#070504]/40"
                />

                {/* Warm copper radial spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/20 blur-3xl"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-300">
                    {project.highlight ?? project.category}
                  </span>

                  <p
                    className="mt-2.5 max-w-sm text-2xl font-semibold leading-tight text-[#f5f5f4] sm:text-3xl"
                    style={{ fontFamily: 'var(--font-condensed)' }}
                  >
                    {project.name}
                  </p>

                  <div className="mt-5 flex items-center justify-center">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-glow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Card Caption Below Window */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              className="break-words text-xl font-medium tracking-[-0.01em] text-[#f5f5f4] sm:text-[1.65rem]"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              {project.name}
            </h3>
            <span className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#d6d3d1]">
              {project.category}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#a8a29e]">{project.description}</p>
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-orange-400 transition-colors hover:text-orange-300"
        >
          <span>Open in New Tab</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}

interface FullscreenModalProps {
  project: ProjectItem | null;
  initialMode: ViewportMode;
  onClose: () => void;
}

function FullscreenPreviewModal({
  project,
  initialMode,
  onClose,
}: FullscreenModalProps) {
  const [mode, setMode] = useState<ViewportMode>(initialMode);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} fullscreen live preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070504]/88 p-3 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92dvh] w-full max-w-[1440px] flex-col overflow-hidden rounded-3xl border border-orange-500/30 bg-[#100a07] shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
          >
            {/* Modal Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#170f0a] px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <div className="min-w-0">
                  <p
                    className="truncate text-lg font-medium leading-none text-[#f5f5f4]"
                    style={{ fontFamily: 'var(--font-condensed)' }}
                  >
                    {project.name}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#a8a29e]">
                    {project.url}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-full border border-white/10 bg-[#0a0604] p-0.5">
                  <button
                    type="button"
                    onClick={() => setMode('desktop')}
                    aria-label="Desktop view"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${mode === 'desktop'
                      ? 'bg-orange-500 text-white'
                      : 'text-[#a8a29e] hover:text-[#f5f5f4]'
                      }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('mobile')}
                    aria-label="Mobile view"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${mode === 'mobile'
                      ? 'bg-orange-500 text-white'
                      : 'text-[#a8a29e] hover:text-[#f5f5f4]'
                      }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  aria-label="Reload preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0a0604] text-[#d6d3d1] transition-colors hover:border-orange-500/40 hover:text-orange-300"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-glow hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:inline-flex"
                >
                  <span>Open Live</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close fullscreen preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#f5f5f4] transition-colors hover:border-orange-500/50 hover:bg-orange-500/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Fullscreen Stage */}
            {project.blocksEmbed && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-500/20 bg-orange-500/[0.08] px-4 py-2 text-[11px] text-orange-200/90 sm:px-6">
                <span>
                  If this preview doesn&apos;t load inside the frame, open the
                  live website in a new tab.
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-orange-300 underline underline-offset-2 hover:text-white"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}

            <div className="preview-stage-bg relative flex flex-1 items-center justify-center overflow-hidden p-0 sm:p-4">
              <div
                className={`h-full overflow-hidden bg-[#120e0b] transition-[width,border-radius,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mode === 'mobile'
                  ? 'w-[390px] max-w-full rounded-[32px] border-[4px] border-white/20 shadow-[0_0_60px_rgba(0,0,0,0.85)]'
                  : 'w-full rounded-none sm:rounded-xl sm:border sm:border-white/10'
                  }`}
              >
                <iframe
                  key={`modal-${project.id}-${reloadKey}`}
                  src={project.url}
                  title={`${project.name} fullscreen live preview`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SelectedWork() {
  const [expanded, setExpanded] = useState<{
    project: ProjectItem;
    mode: ViewportMode;
  } | null>(null);

  return (
    <section
      id="work"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle burnt-orange ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 70%)',
          filter: 'blur(52px)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Reference-matched header */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8a29e]">
              <span className="font-bold text-orange-500">+</span>
              <span>Some Recent Projects</span>
            </div>
            <h2
              className="text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[#f5f5f4] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              Selected Work That{' '}
              <span className="text-orange-500">Delivers Results</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#a8a29e]">
            Click inside any window to browse the live site, switch between
            Desktop and Mobile views, or expand it fullscreen.
          </p>
        </div>

        {/* 2x2 Grid of Live Interactive Browser Windows */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-9 lg:gap-10">
          {PROJECTS.map((project, idx) => (
            <InteractiveWindowCard
              key={project.id}
              project={project}
              index={idx}
              onExpand={(proj, mode) => setExpanded({ project: proj, mode })}
            />
          ))}
        </div>

        {/* Bottom Reference-style Statement + CTA Row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
          <div>
            <p
              className="text-3xl font-medium leading-[1.08] text-[#f5f5f4] sm:text-4xl"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              I strive to pay attention
              <br />
              to the smallest details.
            </p>
          </div>

          <a
            href="#contact"
            className="cta-glow inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-semibold tracking-wide"
          >
            <span>Start Your Project</span>
            <span className="cta-arrow-badge h-7 w-7">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>
        </div>
      </div>

      {/* Fullscreen Interactive Modal */}
      <FullscreenPreviewModal
        project={expanded?.project ?? null}
        initialMode={expanded?.mode ?? 'desktop'}
        onClose={() => setExpanded(null)}
      />
    </section>
  );
}
