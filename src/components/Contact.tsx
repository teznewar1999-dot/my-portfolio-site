import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/portfolio';

const WEBSITE_TYPES = [
  'Web Design & UI',
  'AI-Powered Development',
  'High-Converting Landing Page',
  'Ecommerce Store',
  'Website Redesign & Speed Upgrade',
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [websiteType, setWebsiteType] = useState(WEBSITE_TYPES[1]);
  const [message, setMessage] = useState('');

  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(CONTACT_INFO.whatsappMessage)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#070504] pt-20 sm:pt-28 lg:pt-32"
    >
      {/* Subtle burnt-orange radial glow behind split section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[460px] w-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, rgba(7, 5, 4, 0) 70%)',
          filter: 'blur(52px)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Split Contact Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Heading, Email, WhatsApp Glowing Button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wide text-[#a8a29e]">
              <span className="font-bold text-orange-500">+</span>
              <span>Contact Me</span>
            </div>

            <h2
              className="text-5xl font-semibold leading-[0.94] tracking-[-0.015em] text-[#f5f5f4] sm:text-6xl lg:text-[4.2rem]"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              Start Your <span className="text-orange-500">Project</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a8a29e] sm:text-base">
              I&apos;ll help you plan and build a fast, high-converting website
              that looks premium without blowing your budget.
            </p>

            {/* Email Link */}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group mt-7 flex w-fit max-w-full items-center gap-3 text-sm font-medium text-[#f5f5f4] transition-colors hover:text-orange-400"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-orange-400 transition-colors group-hover:border-orange-500/50 group-hover:bg-orange-500/15">
                <Mail className="h-4 w-4" />
              </span>
              <span className="break-all sm:break-normal">{CONTACT_INFO.email}</span>
            </a>

            {/* Direct Glowing WhatsApp Button */}
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-glow inline-flex items-center gap-3 rounded-full py-2.5 pl-5 pr-2.5 text-sm font-semibold tracking-wide"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
                <span className="cta-arrow-badge h-7 w-7">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Minimal Dark Underline Form (matching reference) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="glass-surface flex flex-col items-center rounded-3xl px-6 py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/15 text-orange-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3
                  className="mt-5 text-3xl font-semibold text-[#f5f5f4]"
                  style={{ fontFamily: 'var(--font-condensed)' }}
                >
                  Request Received
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#a8a29e]">
                  Thanks{name ? `, ${name}` : ''}! Your request for{' '}
                  <span className="text-orange-300">{websiteType}</span> has
                  been received. I&apos;ll get back to you shortly at{' '}
                  <span className="text-[#f5f5f4]">{email}</span> or on
                  WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#f5f5f4] transition-colors hover:border-orange-500/45 hover:text-orange-300"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-wide text-[#a8a29e]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-sm text-[#f5f5f4] placeholder:text-[#78716c] transition-colors focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-wide text-[#a8a29e]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-sm text-[#f5f5f4] placeholder:text-[#78716c] transition-colors focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="website-type"
                    className="block text-xs font-medium tracking-wide text-[#a8a29e]"
                  >
                    Website Type
                  </label>
                  <select
                    id="website-type"
                    value={websiteType}
                    onChange={(e) => setWebsiteType(e.target.value)}
                    className="mt-2 w-full cursor-pointer border-b border-white/20 bg-[#070504] pb-3 text-sm text-[#f5f5f4] transition-colors focus:border-orange-500 focus:outline-none"
                  >
                    {WEBSITE_TYPES.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="bg-[#0e0906] text-[#f5f5f4]"
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-wide text-[#a8a29e]"
                  >
                    Budget &amp; Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your approximate budget, timeline, and what you'd like to build..."
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent pb-3 text-sm text-[#f5f5f4] placeholder:text-[#78716c] transition-colors focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="cta-glow inline-flex items-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 text-sm font-semibold tracking-wide"
                  >
                    <span>Send Request</span>
                    <span className="cta-arrow-badge h-7 w-7">
                      <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer Upper Row matching reference */}
        <footer className="mt-24 border-t border-[#1f1f1f] pt-12 sm:mt-28">
          <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
            <div>
              <p
                className="text-2xl font-medium leading-[1.08] text-[#f5f5f4] sm:text-3xl"
                style={{ fontFamily: 'var(--font-condensed)' }}
              >
                Not just a website,
                <br />
                real business results.
              </p>
              <a
                href="#contact"
                className="cta-glow mt-5 inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-xs font-semibold tracking-wide"
              >
                <span>Start a Project</span>
                <span className="cta-arrow-badge h-6 w-6">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-12 text-xs">
              <div>
                <p className="mb-3 font-semibold uppercase tracking-[0.16em] text-[#f5f5f4]">
                  Quick Links
                </p>
                <ul className="space-y-2 text-[#a8a29e]">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-orange-400"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3 font-semibold uppercase tracking-[0.16em] text-[#f5f5f4]">
                  Contact
                </p>
                <ul className="space-y-2 text-[#a8a29e]">
                  <li>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="transition-colors hover:text-orange-400"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-orange-400"
                    >
                      WhatsApp Direct
                    </a>
                  </li>
                  <li>
                    <a
                      href="#top"
                      className="inline-flex items-center gap-1 text-orange-400 transition-colors hover:text-orange-300"
                    >
                      <span>Back to Top</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Massive Bottom Watermark "TEZ NEWAR" Fading into Burnt-Orange Glow */}
      <div className="relative mt-10 w-full overflow-hidden pt-6 sm:mt-14">
        {/* Bottom burnt-orange rising glow matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%]"
          style={{
            background:
              'radial-gradient(60% 100% at 50% 100%, rgba(234, 88, 12, 0.58) 0%, rgba(194, 65, 12, 0.24) 45%, rgba(7, 5, 4, 0) 80%)',
          }}
        />

        <div className="relative z-10 flex select-none justify-center px-2">
          <p
            aria-hidden="true"
            className="whitespace-nowrap text-center uppercase leading-[0.82] tracking-[-0.025em]"
            style={{
              fontFamily: 'var(--font-condensed)',
              fontWeight: 600,
              fontSize: 'clamp(3.6rem, 22.2vw, 22rem)',
              background:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(245, 245, 244, 0.42) 48%, rgba(234, 88, 12, 0.08) 92%, rgba(234, 88, 12, 0) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            TEZ NEWAR
          </p>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="relative z-20 mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 pb-6 pt-3 text-[11px] text-[#f5f5f4]/75 sm:flex-row sm:px-8 lg:px-12">
          <span>AI-Powered Web Developer</span>
          <span>© {new Date().getFullYear()} TEZ NEWAR — All rights reserved.</span>
        </div>
      </div>
    </section>
  );
}
