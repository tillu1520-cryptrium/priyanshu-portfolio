import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { GITHUB_PROFILE_URL } from '../data/projects';

const ABOUT_TEXT =
  "I'm Priyanshu Pal, a B.Tech CSE-AIML student crafting fast, tactile web apps, AI assistants, and cross-platform software. From crystal Liquid Glass interfaces to interactive 3D labs, I love building tools people genuinely enjoy using.";

interface AnimatedCharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function AnimatedChar({ char, range, progress }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

export function AboutSection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const chars = Array.from(ABOUT_TEXT);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0C0C0C] px-6 py-28 md:px-12 md:py-36"
    >
      {/* 4 Cropped 3D Dragon Corner Props with staggered FadeIn */}
      <motion.img
        src="/assets/prop-egg.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={420}
        height={520}
        initial={{ opacity: 0, y: 28, rotate: -10 }}
        whileInView={{ opacity: 1, y: 0, rotate: -6 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-10 left-4 w-24 opacity-90 sm:top-14 sm:left-8 sm:w-32 md:top-20 md:left-14 md:w-44"
        style={{ filter: 'drop-shadow(0 22px 34px rgba(176,23,33,0.4))' }}
      />

      <motion.img
        src="/assets/prop-flame.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={440}
        height={480}
        initial={{ opacity: 0, y: 28, rotate: 12 }}
        whileInView={{ opacity: 1, y: 0, rotate: 6 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-10 right-4 w-24 opacity-90 sm:top-14 sm:right-8 sm:w-32 md:top-20 md:right-14 md:w-44"
        style={{ filter: 'drop-shadow(0 22px 34px rgba(253,75,22,0.42))' }}
      />

      <motion.img
        src="/assets/prop-scale.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={400}
        height={460}
        initial={{ opacity: 0, y: 32, rotate: -14 }}
        whileInView={{ opacity: 1, y: 0, rotate: -8 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-10 left-4 w-24 opacity-90 sm:bottom-14 sm:left-8 sm:w-32 md:bottom-20 md:left-16 md:w-40"
        style={{ filter: 'drop-shadow(0 20px 30px rgba(176,23,33,0.36))' }}
      />

      <motion.img
        src="/assets/prop-cursor.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={420}
        height={460}
        initial={{ opacity: 0, y: 32, rotate: 14 }}
        whileInView={{ opacity: 1, y: 0, rotate: 8 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-4 bottom-10 w-24 opacity-90 sm:right-8 sm:bottom-14 sm:w-32 md:right-16 md:bottom-20 md:w-40"
        style={{ filter: 'drop-shadow(0 20px 30px rgba(253,75,22,0.42))' }}
      />

      {/* Centered Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h2
          id="about-heading"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hero-heading font-black uppercase leading-[0.88] tracking-tight"
          style={{
            fontSize: 'clamp(3.2rem, 8.8vw, 7.6rem)',
          }}
        >
          About me
        </motion.h2>

        <p
          ref={textRef}
          className="mx-auto mt-10 max-w-[30ch] text-2xl leading-[1.35] font-medium tracking-tight text-[#D7E2EA] sm:max-w-[36ch] sm:text-3xl md:mt-12 md:text-4xl"
        >
          {chars.map((char, idx) => {
            const start = idx / chars.length;
            const end = Math.min(1, start + 1 / Math.max(12, chars.length * 0.25));
            return (
              <AnimatedChar
                key={idx}
                char={char}
                range={[start * 0.85, Math.min(1, end * 0.85 + 0.12)]}
                progress={scrollYProgress}
              />
            );
          })}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12"
        >
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="drako-cta inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-bold tracking-wider uppercase"
          >
            <span>Visit GitHub</span>
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
