import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-[#FAFAFB] py-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
        <div>
          <span className="font-display font-semibold text-zinc-900">{PROFILE.name}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>B.Sc. Information Technology, University of Gondar</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">© {year}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-zinc-900 transition-colors">
            {PROFILE.email}
          </a>
          <a href={`tel:${PROFILE.phone}`} className="hover:text-zinc-900 transition-colors tabular-nums">
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            {PROFILE.telegram}
          </a>
          <a href="#top" className="hover:text-zinc-900 transition-colors">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
