import { ArrowUpRight } from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/projects';
import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  return (
    <footer className="relative z-10 bg-[#0C0C0C] px-6 pt-6 pb-14 md:px-10 md:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-[#D7E2EA]/18 pt-10 sm:flex-row">
        <p className="text-sm font-semibold tracking-[0.16em] text-[#D7E2EA] uppercase md:text-base">
          &copy; 2026 Priyanshu Pal
        </p>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="drako-cta inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-2.5 text-sm font-bold tracking-wider uppercase"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>GitHub</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
