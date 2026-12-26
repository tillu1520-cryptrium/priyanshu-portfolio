import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Download,
  FlaskConical,
  Globe,
  Info,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  GITHUB_PROFILE_URL,
  INNOVATIONS,
  MATHS_MASTER_APK_URL,
  MATHS_MASTER_REPO_URL,
  MATHS_MASTER_WEB_URL,
} from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../data/projects';
import { useLatestRelease } from '../hooks/useLatestRelease';
import { usePointerSheen } from '../hooks/usePointerSheen';
import { GitHubIcon } from './GitHubIcon';

type FilterKey = 'all' | ProjectCategory;

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'apps', label: 'Apps' },
  { key: 'ai-systems', label: 'AI & Systems' },
  { key: 'upcoming', label: 'Upcoming' },
];

function DeviceScreenshotShowcase({ project }: { project: ProjectItem }) {
  const hostLabel = (() => {
    const raw = project.links.web ?? project.links.github;
    if (!raw) return project.title.toLowerCase().replace(/\s+/g, '-');
    try {
      return new URL(raw).host;
    } catch {
      return raw;
    }
  })();

  return (
    <div
      className={`group relative ${
        project.desktopImage ? 'pr-8 pb-6 sm:pr-12 sm:pb-7 lg:pr-12 lg:pb-8' : ''
      }`}
    >
      {/* Desktop Browser Frame */}
      {project.desktopImage && (
        <div
          className="overflow-hidden rounded-[18px] bg-[#0B0B0F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:rounded-[22px] md:group-hover:-translate-x-1 md:group-hover:-translate-y-1.5"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow:
              'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 28px 70px -22px rgba(0, 0, 0, 0.88), 0 0 42px -18px rgba(253, 75, 22, 0.22)',
          }}
        >
          {/* Compact Crystal Browser Chrome */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121218]/90 px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FD4B16]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E8221C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFE4D6]/55" />
            </div>
            <div className="truncate rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#D7E2EA]/70 sm:text-[11px]">
              {hostLabel}
            </div>
            <span className="hidden rounded-full bg-[#FD4B16]/16 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#FFE4D6] uppercase sm:inline-flex">
              Desktop
            </span>
          </div>

          <img
            src={project.desktopImage}
            alt={project.desktopAlt ?? `${project.title} desktop interface`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] w-full object-cover object-top"
          />
        </div>
      )}

      {/* Overlapping Floating Mobile Phone Frame */}
      {project.mobileImage && (
        <div
          className={`z-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            project.desktopImage
              ? 'absolute right-0 bottom-0 w-[108px] sm:w-[144px] md:w-[152px] lg:w-[156px] md:group-hover:translate-x-1.5 md:group-hover:-translate-y-2.5'
              : 'relative mx-auto w-[min(72%,260px)]'
          }`}
        >
          <div
            className="relative overflow-hidden rounded-[22px] bg-[#0B0B0F] p-[4px] sm:rounded-[26px] sm:p-[5px] lg:rounded-[28px]"
            style={{
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow:
                'inset 0 1px 0 0 rgba(255, 255, 255, 0.34), 0 34px 72px -16px rgba(0, 0, 0, 0.94), 0 0 44px -14px rgba(253, 75, 22, 0.3)',
            }}
          >
            {/* Subtle top earpiece / dynamic island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[8px] left-1/2 z-10 h-[7px] w-[30px] -translate-x-1/2 rounded-full bg-black/85 ring-1 ring-white/10 sm:top-[10px] sm:h-[8px] sm:w-[36px]"
            />
            <img
              src={project.mobileImage}
              alt={project.mobileAlt ?? `${project.title} mobile interface`}
              width={540}
              height={1171}
              loading="lazy"
              decoding="async"
              className="block aspect-[9/19.5] w-full rounded-[18px] object-cover object-top sm:rounded-[21px] lg:rounded-[22px]"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function MathsMasterCollage() {
  return (
    <div className="mt-7 grid gap-4 md:grid-cols-12">
      {/* 40% Left Column: Mobile Bento + 3D Labs */}
      <div className="flex flex-col gap-4 md:col-span-5">
        <div className="lg-crystal flex flex-1 flex-col justify-between rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#FD4B16] uppercase">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Mobile Bento
            </span>
            <span className="rounded-full bg-[#FD4B16]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFE4D6]">
              APK
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-white/12 bg-white/5 p-3">
              <div className="text-xl font-black text-[#FFE4D6] tabular-nums">574+</div>
              <div className="text-[11px] text-[#D7E2EA]/70">4-Part Solutions</div>
            </div>
            <div className="rounded-2xl border border-white/12 bg-white/5 p-3">
              <div className="text-xl font-black text-[#FD4B16] tabular-nums">100+</div>
              <div className="text-[11px] text-[#D7E2EA]/70">Live Labs</div>
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-between rounded-3xl border border-[#FD4B16]/30 p-5"
          style={{
            background:
              'linear-gradient(135deg, rgba(42,0,4,0.85) 0%, rgba(176,23,33,0.4) 100%)',
          }}
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#FFE4D6] uppercase">
              <Zap className="h-3.5 w-3.5 text-[#FD4B16]" aria-hidden="true" />
              3D Labs &amp; CBT
            </div>
            <p className="mt-1 text-sm text-[#D7E2EA]/80">
              Spaced-Recall decks + timed test studio
            </p>
          </div>
          <Timer className="h-8 w-8 shrink-0 text-[#FD4B16]" aria-hidden="true" />
        </div>
      </div>

      {/* 60% Right Column: Desktop Liquid Glass Studio Frame */}
      <div
        className="lg-crystal lg-fresnel flex flex-col justify-between overflow-hidden rounded-3xl p-5 md:col-span-7 md:p-6"
        style={{
          background:
            'linear-gradient(145deg, rgba(22,22,26,0.72) 0%, rgba(12,12,14,0.88) 58%, rgba(176,23,33,0.22) 100%)',
        }}
      >
        <div className="flex items-center justify-between border-b border-white/12 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FD4B16]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8221C]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFE4D6]/60" aria-hidden="true" />
            <span className="ms-2 text-xs font-medium tracking-wider text-[#D7E2EA]/70 uppercase">
              Desktop Liquid Glass
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#D7E2EA]">
            <Cloud className="h-3 w-3 text-[#FD4B16]" aria-hidden="true" />
            Cloud Sync
          </span>
        </div>

        <svg
          viewBox="0 0 420 110"
          className="my-4 h-28 w-full"
          role="img"
          aria-label="Maths Master Studio interactive wave curve preview"
        >
          <line
            x1="0"
            y1="55"
            x2="420"
            y2="55"
            stroke="#D7E2EA"
            strokeOpacity="0.16"
            strokeDasharray="5 5"
          />
          <path
            d="M0 55 C 35 6, 75 6, 108 55 S 180 102, 215 55 S 285 12, 320 55 S 385 90, 420 55"
            fill="none"
            stroke="url(#mmsStackGrad)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="mmsStackGrad" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE4D6" />
              <stop offset="48%" stopColor="#FD4B16" />
              <stop offset="100%" stopColor="#B01721" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex flex-wrap gap-2">
          {['01 Concept', '02 Steps', '03 Visual', '04 Verify'].map((step) => (
            <span
              key={step}
              className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-[#D7E2EA]"
            >
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function JarvisCollage() {
  return (
    <div className="mt-7 grid gap-4 md:grid-cols-12">
      <div className="flex flex-col gap-4 md:col-span-5">
        <div className="lg-crystal rounded-3xl p-5">
          <div className="text-xs font-semibold tracking-widest text-[#FD4B16] uppercase">
            Hardware Node
          </div>
          <p className="mt-2 text-lg font-bold text-[#D7E2EA]">
            Arduino + iPhone Shortcuts
          </p>
          <p className="mt-1 text-sm text-[#D7E2EA]/70">
            Ambient desktop continuity with safe physical triggers.
          </p>
        </div>
        <div className="lg-crystal rounded-3xl p-5">
          <div className="text-xs font-semibold tracking-widest text-[#FFE4D6] uppercase">
            Unified Memory
          </div>
          <p className="mt-2 text-sm text-[#D7E2EA]/75">
            Searchable local PDF vault &amp; context-aware recall.
          </p>
        </div>
      </div>

      <div
        className="lg-crystal lg-fresnel flex flex-col justify-between rounded-3xl p-6 md:col-span-7"
        style={{
          background:
            'linear-gradient(135deg, rgba(42,0,4,0.82) 0%, rgba(12,12,14,0.92) 60%, rgba(232,34,28,0.22) 100%)',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#FFE4D6] uppercase">
            <Cpu className="h-4 w-4 text-[#FD4B16]" aria-hidden="true" />
            Streaming Voice Pipeline
          </span>
          <span className="rounded-full bg-[#FD4B16]/20 px-3 py-1 text-[11px] font-semibold text-[#FFE4D6]">
            Personal Build
          </span>
        </div>

        <div className="my-8 flex h-24 items-center justify-center gap-2.5" aria-hidden="true">
          {[24, 48, 72, 40, 88, 62, 96, 54, 78, 36, 66, 44, 28].map((h, i) => (
            <span
              key={i}
              className="w-2.5 rounded-full"
              style={{
                height: `${h}%`,
                background:
                  i % 2 === 0
                    ? 'linear-gradient(180deg, #FFE4D6 0%, #FD4B16 100%)'
                    : 'linear-gradient(180deg, #FD4B16 0%, #B01721 100%)',
              }}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['Hands-Free Voice', 'Local PDF Vault', 'Safe System Actions'].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-[#D7E2EA]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SubjectSuiteCollage() {
  const subjects = [
    { name: 'Chemistry', desc: 'Molecular visuals & reaction labs' },
    { name: 'ECLD', desc: 'Logic circuits & interactive gates' },
    { name: 'Physics', desc: 'Wave, field & motion simulations' },
  ];

  return (
    <div className="mt-7 grid gap-4 md:grid-cols-12">
      <div className="lg-crystal flex flex-col justify-between rounded-3xl p-5 md:col-span-5">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#FD4B16] uppercase">
          <Layers className="h-4 w-4" aria-hidden="true" />
          Shared Engine
        </span>
        <div className="mt-4">
          <div className="text-2xl font-black text-[#FFE4D6]">3 → 1 Hub</div>
          <p className="mt-1 text-sm leading-relaxed text-[#D7E2EA]/75">
            Each studio ships standalone first, then unites seamlessly on one
            crystal Liquid Glass engine.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 md:col-span-7">
        {subjects.map((sub, i) => (
          <div
            key={sub.name}
            className="lg-crystal lg-fresnel flex flex-col justify-between rounded-3xl p-5"
            style={{
              background:
                i === 1
                  ? 'linear-gradient(155deg, rgba(176,23,33,0.34) 0%, rgba(12,12,14,0.88) 100%)'
                  : undefined,
            }}
          >
            <FlaskConical
              className="h-6 w-6 text-[#FD4B16]"
              aria-hidden="true"
            />
            <div className="mt-6">
              <div className="text-xl font-bold text-[#FFE4D6]">{sub.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#D7E2EA]/70">
                {sub.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
}

function StickyProjectCard({ project, index, total }: StickyProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const handleSheen = usePointerSheen<HTMLDivElement>();
  const release = useLatestRelease();
  const [winTooltipOpen, setWinTooltipOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Gentle depth scaling as subsequent cards stack over earlier ones
  const targetScale = Math.max(0.94, 1 - (total - 1 - index) * 0.025);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, targetScale]);

  const isFlagship = project.id === 'maths-master-studio';
  const apkUrl = release.apkAsset?.downloadUrl ?? MATHS_MASTER_APK_URL;
  const apkSize = release.apkAsset?.sizeLabel;
  const windowsAsset = release.windowsAsset;

  const hasScreenshots = Boolean(project.desktopImage || project.mobileImage);

  return (
    <div
      ref={cardRef}
      data-testid={`project-card-${project.id}`}
      className="relative md:sticky md:top-20"
      style={{
        zIndex: index + 1,
        paddingTop: `${index * 16}px`,
      }}
    >
      <motion.article
        style={{ scale }}
        onPointerMove={handleSheen}
        className="liquid-sheen rounded-[36px] border-2 border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 shadow-[0_-20px_60px_rgba(0,0,0,0.85)] md:rounded-[52px] md:p-9"
      >
        {/* Top Row: Number, Badge & Release Tag */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl font-black text-[#FD4B16] tabular-nums md:text-4xl">
              {project.number}
            </span>
            <span className="lg-crystal inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FFE4D6] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FD4B16]" aria-hidden="true" />
              {project.badge}
            </span>
            {isFlagship && (
              <a
                href={release.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="release-tag-badge"
                className="lg-crystal inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#D7E2EA] transition-opacity hover:opacity-85"
              >
                <span>{release.isLive ? 'Latest' : 'Release'}</span>
                <span className="text-[#FD4B16]">{release.tagName}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {isFlagship && (
            <a
              href={MATHS_MASTER_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lg-crystal inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-transform hover:-translate-y-0.5"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FD4B16]" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Main Body: Side-by-side when real screenshots are present, else stacked */}
        {hasScreenshots ? (
          <div className="relative z-10 mt-6 grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left Column: Title, Copy & Direct Platform CTAs */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div>
                <h3 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl lg:text-[2.75rem] lg:leading-[0.98]">
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#D7E2EA]/80">
                  {project.description}
                </p>
              </div>

              {isFlagship && (
                <div className="relative z-20 grid gap-2.5">
                  {/* 1. Launch Web / PWA */}
                  <a
                    href={MATHS_MASTER_WEB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="mms-web-cta"
                    className="drako-cta flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-5 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Globe className="h-5 w-5 shrink-0 text-[#FFE4D6]" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold tracking-wide text-white uppercase">
                          Launch Web / PWA
                        </div>
                        <div className="truncate text-xs text-[#FFE4D6]/85">
                          Instant &middot; Desktop &amp; Mobile
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>

                  {/* 2. Android .apk */}
                  <a
                    href={apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="mms-apk-cta"
                    className="lg-crystal lg-fresnel flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-5 py-2.5 text-[#D7E2EA] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Smartphone className="h-5 w-5 shrink-0 text-[#FD4B16]" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold tracking-wide uppercase">
                          Android .apk
                        </div>
                        <div className="truncate text-xs text-[#D7E2EA]/75 tabular-nums">
                          {release.tagName}
                          {apkSize ? ` · ${apkSize}` : ' · Direct release'}
                        </div>
                      </div>
                    </div>
                    <Download className="h-5 w-5 shrink-0 text-[#FD4B16]" aria-hidden="true" />
                  </a>

                  {/* 3. Windows .exe (auto-detect or Coming Soon + PWA tooltip) */}
                  <div className="relative">
                    {windowsAsset ? (
                      <a
                        href={windowsAsset.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="mms-windows-cta"
                        className="lg-crystal lg-fresnel flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-5 py-2.5 text-[#D7E2EA] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Monitor className="h-5 w-5 shrink-0 text-[#FFE4D6]" aria-hidden="true" />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold tracking-wide uppercase">
                              Windows .exe
                            </div>
                            <div className="truncate text-xs text-[#D7E2EA]/75 tabular-nums">
                              {release.tagName}
                              {windowsAsset.sizeLabel ? ` · ${windowsAsset.sizeLabel}` : ''}
                            </div>
                          </div>
                        </div>
                        <Download className="h-5 w-5 shrink-0 text-[#FFE4D6]" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setWinTooltipOpen((prev) => !prev)}
                        aria-expanded={winTooltipOpen}
                        aria-controls="drako-win-tooltip"
                        data-testid="mms-windows-coming-soon"
                        className="lg-crystal lg-fresnel flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl px-5 py-2.5 text-start text-[#D7E2EA] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Monitor className="h-5 w-5 shrink-0 text-[#FFE4D6]/80" aria-hidden="true" />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold tracking-wide uppercase">
                              Windows Setup (.exe) &middot; Soon
                            </div>
                            <div className="truncate text-xs text-[#D7E2EA]/70">
                              Click for 1-click PWA install
                            </div>
                          </div>
                        </div>
                        <Info className="h-4 w-4 shrink-0 text-[#D7E2EA]/70" aria-hidden="true" />
                      </button>
                    )}

                    {windowsAsset ? (
                      <p className="mt-1.5 px-1 text-[11px] text-[#D7E2EA]/65">
                        SmartScreen? Click <strong className="text-[#FFE4D6]">More info &rarr; Run anyway</strong>.
                      </p>
                    ) : (
                      <AnimatePresence>
                        {winTooltipOpen && (
                          <motion.div
                            id="drako-win-tooltip"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="lg-crystal lg-fresnel mt-2 rounded-2xl bg-[#111114]/95 p-3.5 text-xs leading-relaxed text-[#D7E2EA] lg:absolute lg:inset-x-0 lg:top-full lg:z-30"
                          >
                            Install immediately on Windows via Edge/Chrome &ldquo;Install App&rdquo; on the Web PWA.
                            <a
                              href={MATHS_MASTER_WEB_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 font-bold text-[#FD4B16] hover:underline"
                            >
                              Open Web PWA <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Layered Desktop + Overlapping Mobile Showcase */}
            <div className="lg:col-span-7">
              <DeviceScreenshotShowcase project={project} />
            </div>
          </div>
        ) : (
          <>
            {/* Title & Copy */}
            <div className="relative z-10 mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <h3 className="text-3xl font-black tracking-tight text-white uppercase sm:text-4xl md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#D7E2EA]/80 md:text-lg">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Stylized Collage Fallback */}
            <div className="relative z-10">
              {project.id === 'maths-master-studio' && <MathsMasterCollage />}
              {project.id === 'jarvis-ai-assistant' && <JarvisCollage />}
              {project.id === 'multi-subject-studio-suite' && <SubjectSuiteCollage />}
            </div>
          </>
        )}

        {/* Highlights + Tags Footer Row */}
        <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 border-t border-[#D7E2EA]/15 pt-5 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#D7E2EA]/20 bg-white/5 px-3 py-1 text-xs font-medium text-[#D7E2EA]/85"
              >
                {tag}
              </span>
            ))}
          </div>

          {!isFlagship && (
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-wider text-[#FD4B16] uppercase hover:underline"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Follow updates on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filtered =
    filter === 'all'
      ? INNOVATIONS
      : INNOVATIONS.filter((item) => item.category === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 -mt-12 rounded-t-[40px] bg-[#0C0C0C] px-6 pt-20 pb-24 md:rounded-t-[60px] md:px-10 md:pt-28 md:pb-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading + Filter Pills */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <h2
            id="projects-heading"
            className="hero-heading font-black uppercase leading-[0.88] tracking-tight"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
            }}
          >
            Innovations
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="lg-crystal lg-fresnel flex flex-wrap items-center gap-1 rounded-full p-1.5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`filter-${opt.key}`}
                  onClick={() => setFilter(opt.key)}
                  className="relative min-h-[40px] rounded-full px-4 text-xs font-semibold tracking-wider uppercase transition-colors sm:px-5 sm:text-sm"
                  style={{ color: active ? '#FFF3EC' : '#D7E2EA' }}
                >
                  {active && (
                    <motion.span
                      layoutId="drako-filter-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          'linear-gradient(123deg, #2A0004 7%, #B01721 37%, #E8221C 72%, #FD4B16 100%)',
                        boxShadow: '0 6px 18px -6px rgba(253,75,22,0.65)',
                      }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky-Stacking Scaling Cards */}
        <div className="flex flex-col gap-10 md:gap-14">
          {filtered.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              total={filtered.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
