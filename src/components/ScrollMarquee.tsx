import { motion, useScroll, useTransform } from 'framer-motion';
import { Cloud, Cpu, FlaskConical, Layers, Sparkles, Timer, Zap } from 'lucide-react';
import { useRef } from 'react';

interface MarqueeTile {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  theme: 'dark' | 'light' | 'ember';
  accent: string;
  kind: 'wave' | 'bento' | 'recall' | 'jarvis' | 'glass' | 'subjects' | 'cbt' | 'grid';
}

const ROW_ONE: MarqueeTile[] = [
  {
    id: 'mms-dark-lab',
    label: 'LIVE LAB',
    title: 'Wave Decay Studio',
    subtitle: 'Real-time 120fps visual parameter lab',
    theme: 'dark',
    accent: '#FD4B16',
    kind: 'wave',
  },
  {
    id: 'mms-light-glass',
    label: 'OPTICS',
    title: 'Crystal Liquid Glass',
    subtitle: 'Light mode specular Fresnel rims',
    theme: 'light',
    accent: '#973EE5',
    kind: 'glass',
  },
  {
    id: 'jarvis-voice',
    label: 'AI & HARDWARE',
    title: 'J.A.R.V.I.S. Voice Core',
    subtitle: 'Streaming assistant · Local vault',
    theme: 'ember',
    accent: '#FFE4D6',
    kind: 'jarvis',
  },
  {
    id: 'mms-recall',
    label: 'MEMORY',
    title: 'Spaced-Recall Cards',
    subtitle: 'Synced seamlessly web ↔ Android',
    theme: 'dark',
    accent: '#E8221C',
    kind: 'recall',
  },
];

const ROW_TWO: MarqueeTile[] = [
  {
    id: 'mms-cbt',
    label: 'ASSESSMENT',
    title: 'CBT Test Studio',
    subtitle: 'Timed sessions & instant review',
    theme: 'light',
    accent: '#973EE5',
    kind: 'cbt',
  },
  {
    id: 'suite-preview',
    label: 'ROADMAP',
    title: 'Chemistry · ECLD · Physics',
    subtitle: 'Standalone studios uniting into one hub',
    theme: 'dark',
    accent: '#FD4B16',
    kind: 'subjects',
  },
  {
    id: 'mms-solutions',
    label: 'VERIFIED',
    title: '574+ 4-Part Solutions',
    subtitle: 'Concept · Steps · Visual · Check',
    theme: 'ember',
    accent: '#FFE4D6',
    kind: 'bento',
  },
  {
    id: 'cloud-sync',
    label: 'ARCHITECTURE',
    title: 'Cross-Platform Sync',
    subtitle: 'PWA · Android APK · Desktop',
    theme: 'dark',
    accent: '#D7E2EA',
    kind: 'grid',
  },
];

function TileVisual({ tile }: { tile: MarqueeTile }) {
  const isLight = tile.theme === 'light';
  const isEmber = tile.theme === 'ember';

  const bgStyle = isLight
    ? {
        background:
          'linear-gradient(145deg, #EEE9FB 0%, #E5DCF9 60%, #DACBF7 100%)',
        color: '#1A0A2A',
      }
    : isEmber
      ? {
          background:
            'linear-gradient(135deg, #1E0507 0%, #730D17 48%, #FD4B16 100%)',
          color: '#FFF3EC',
        }
      : {
          background:
            'linear-gradient(145deg, #141416 0%, #0C0C0C 58%, #22080A 100%)',
          color: '#D7E2EA',
        };

  return (
    <div
      className="relative flex h-[270px] w-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-6"
      style={{
        ...bgStyle,
        borderColor: isLight
          ? 'rgba(26,10,42,0.16)'
          : 'rgba(215,226,234,0.18)',
      }}
    >
      {/* Top label row */}
      <div className="flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase"
          style={{
            background: isLight
              ? 'rgba(151,62,229,0.12)'
              : 'rgba(255,255,255,0.10)',
            color: isLight ? '#360D58' : tile.accent,
          }}
        >
          {tile.kind === 'wave' && <Zap className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'glass' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'jarvis' && <Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'recall' && <Layers className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'cbt' && <Timer className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'subjects' && <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'bento' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.kind === 'grid' && <Cloud className="h-3.5 w-3.5" aria-hidden="true" />}
          {tile.label}
        </span>

        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: tile.accent }}
          aria-hidden="true"
        />
      </div>

      {/* Middle bespoke mini-graphic */}
      {tile.kind === 'wave' && (
        <svg viewBox="0 0 360 72" className="h-16 w-full" aria-hidden="true">
          <path
            d="M0 36 Q 30 4, 60 36 T 120 36 T 180 36 T 240 36 T 300 36 T 360 36"
            fill="none"
            stroke="#FD4B16"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M0 40 Q 45 64, 90 36 T 180 36 T 270 36 T 360 36"
            fill="none"
            stroke="#FFE4D6"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
        </svg>
      )}
      {tile.kind === 'jarvis' && (
        <div className="flex h-16 items-center justify-center gap-2" aria-hidden="true">
          {[22, 42, 60, 38, 66, 48, 30, 56, 36, 20].map((h, i) => (
            <span
              key={i}
              className="w-2 rounded-full bg-[#FFE4D6]/85"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      )}
      {tile.kind === 'glass' && (
        <div className="grid grid-cols-3 gap-2.5" aria-hidden="true">
          {['blur(2px)', 'sat(200%)', '135° rim'].map((spec) => (
            <div
              key={spec}
              className="lg-crystal-light rounded-xl py-3.5 text-center text-xs font-semibold text-[#360D58]"
            >
              {spec}
            </div>
          ))}
        </div>
      )}
      {(tile.kind === 'recall' || tile.kind === 'bento' || tile.kind === 'grid') && (
        <div className="grid grid-cols-2 gap-2.5" aria-hidden="true">
          {['01 Concept', '02 Steps', '03 Visual', '04 Verify'].map((s) => (
            <div
              key={s}
              className="rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-xs font-medium"
            >
              {s}
            </div>
          ))}
        </div>
      )}
      {tile.kind === 'cbt' && (
        <div className="space-y-2.5" aria-hidden="true">
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#1A0A2A]/12">
            <div
              className="h-full w-4/5 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #360D58 0%, #973EE5 100%)',
              }}
            />
          </div>
          <div className="flex justify-between text-xs font-semibold text-[#1A0A2A]/70">
            <span>Timed Practice</span>
            <span>80% Accuracy</span>
          </div>
        </div>
      )}
      {tile.kind === 'subjects' && (
        <div className="flex gap-2" aria-hidden="true">
          {['Chemistry', 'ECLD', 'Physics'].map((sub) => (
            <span
              key={sub}
              className="flex-1 rounded-xl border border-[#FD4B16]/35 bg-[#FD4B16]/12 py-3 text-center text-xs font-semibold text-[#FFE4D6]"
            >
              {sub}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <div>
        <div className="text-2xl font-bold tracking-tight">{tile.title}</div>
        <div
          className="mt-0.5 text-sm font-normal"
          style={{
            color: isLight
              ? 'rgba(26,10,42,0.7)'
              : isEmber
                ? 'rgba(255,243,236,0.82)'
                : 'rgba(215,226,234,0.68)',
          }}
        >
          {tile.subtitle}
        </div>
      </div>
    </div>
  );
}

export function ScrollMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Opposite scroll-driven horizontal tracks
  const rowOneX = useTransform(scrollYProgress, [0, 1], ['-18%', '4%']);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ['4%', '-18%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Work preview showcase"
      className="relative z-0 overflow-hidden bg-[#0C0C0C] pt-24 pb-10 md:pt-36"
    >
      <div className="flex flex-col gap-5">
        <motion.div
          data-testid="marquee-row-1"
          style={{ x: rowOneX, willChange: 'transform' }}
          className="flex w-max gap-5"
        >
          {[...ROW_ONE, ...ROW_ONE].map((tile, idx) => (
            <TileVisual key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </motion.div>

        <motion.div
          data-testid="marquee-row-2"
          style={{ x: rowTwoX, willChange: 'transform' }}
          className="flex w-max gap-5"
        >
          {[...ROW_TWO, ...ROW_TWO].map((tile, idx) => (
            <TileVisual key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
