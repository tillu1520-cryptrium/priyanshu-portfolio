import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { GITHUB_PROFILE_URL } from '../data/projects';
import { SquishyDragonCanvas } from './SquishyDragonCanvas';

const NAV_LINKS = [
  { href: '#about', label: 'About', external: false },
  { href: '#capabilities', label: 'Capabilities', external: false },
  { href: '#projects', label: 'Projects', external: false },
  { href: GITHUB_PROFILE_URL, label: 'GitHub', external: true },
];

export function HeroSection() {
  const [dragonInteracted, setDragonInteracted] = useState(false);

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col justify-between bg-[#0C0C0C] md:h-[100dvh]"
      style={{ overflowX: 'clip', overflowY: 'visible' }}
    >
      {/* Clipped ambient glow layer so hero glow stays bounded while WebGL dragon bleeds cleanly */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-[56%] left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[62rem] md:w-[62rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(253,75,22,0.2) 0%, rgba(176,23,33,0.1) 38%, rgba(12,12,12,0) 68%)',
            filter: 'blur(64px)',
          }}
        />
      </div>

      {/* Full-width edge-to-edge top navbar (~90% viewport span) */}
      <header className="relative z-30 w-full px-[5vw] pt-6 md:pt-7">
        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center justify-between gap-1.5 sm:gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="lg-crystal lg-fresnel inline-flex min-h-[38px] shrink-0 items-center gap-0.5 rounded-full px-2.5 text-[11px] font-medium tracking-[0.04em] text-[#D7E2EA] uppercase whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[40px] sm:gap-1 sm:px-4 sm:text-sm sm:tracking-wider md:text-lg lg:px-5 lg:text-[1.2rem]"
            >
              <span>{item.label}</span>
              {item.external && (
                <ArrowUpRight className="h-3 w-3 shrink-0 text-[#FD4B16] sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>
      </header>

      {/* Edge-to-edge Hero Headline right beneath the navbar (~8%–24% vertical zone) */}
      <div className="relative z-10 mt-6 flex w-full justify-center px-[4vw] md:mt-3 md:flex-1 md:items-start">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="hero-heading pointer-events-none w-full text-center font-black uppercase leading-[0.88] tracking-[-0.03em] md:whitespace-nowrap"
          style={{
            fontSize: 'clamp(2.8rem, 11.1vw, 11.5rem)',
          }}
        >
          Hi, i&apos;m priyanshu
        </motion.h1>
      </div>

      {/* Bottom-anchored Squishy 3D Red Dragon (kisses/bleeds -4% into bottom edge on desktop) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        data-testid="hero-dragon-anchor"
        className="relative z-10 mt-4 aspect-[8/9] w-[min(82vw,420px)] self-center md:pointer-events-none md:absolute md:bottom-[-2%] md:left-1/2 md:mt-0 md:h-[clamp(480px,68vh,720px)] md:w-auto md:-translate-x-1/2"
      >
        <SquishyDragonCanvas onInteract={() => setDragonInteracted(true)} />
      </motion.div>

      {/* Subtle tactile drag hint — fades out smoothly after first grab/poke */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: dragonInteracted ? 0 : 1,
          y: dragonInteracted ? 6 : 0,
        }}
        transition={{
          duration: dragonInteracted ? 0.45 : 0.6,
          delay: dragonInteracted ? 0 : 0.85,
        }}
        aria-hidden="true"
        data-testid="dragon-hint-pill"
        className="lg-crystal pointer-events-none relative z-20 mt-4 inline-flex items-center gap-2 self-center rounded-full px-3.5 py-1 text-[11px] font-medium tracking-widest text-[#D7E2EA]/80 uppercase whitespace-nowrap md:absolute md:right-[5vw] md:bottom-[calc(5vh+62px)] md:mt-0 md:text-xs"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FD4B16]" />
        <span>Drag &middot; Pull &middot; Poke</span>
      </motion.p>

      {/* Bottom-Corner Lockup flanking the dragon's lower sides (stacked below dragon on mobile) */}
      <div className="relative z-20 flex w-full flex-col items-start gap-5 px-[5vw] pt-4 pb-8 md:pointer-events-none md:static md:block md:p-0">
        <p className="max-w-[24ch] text-xs font-medium leading-[1.35] tracking-[0.14em] text-[#D7E2EA] uppercase sm:text-sm md:pointer-events-auto md:absolute md:bottom-[5vh] md:left-[5vw] md:text-[0.95rem]">
          BUILDING TACTILE APPS, AI SYSTEMS &amp; INTERACTIVE SOFTWARE
        </p>

        <a
          href="#projects"
          data-testid="hero-explore-cta"
          className="drako-cta inline-flex min-h-[50px] shrink-0 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-bold tracking-wider uppercase md:pointer-events-auto md:absolute md:right-[5vw] md:bottom-[5vh] md:px-8 md:text-base"
        >
          <span>Explore Work</span>
          <ArrowDown className="h-4 w-4 shrink-0 md:h-5 md:w-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
