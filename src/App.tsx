import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SectionDrawer } from './components/SectionDrawer';
import {
  NAV_ITEMS,
  NavSectionKey,
  PORTRAIT_IMAGE_URL,
  RESUME_DATA,
  SOCIAL_ITEMS,
} from './data/resume';
import { useCutoutPortrait } from './hooks/useCutoutPortrait';

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionKey | null>(null);
  const portrait = useCutoutPortrait(PORTRAIT_IMAGE_URL);

  useEffect(() => {
    const locked = mobileOpen || activeSection !== null;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, activeSection]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleOpenSection = (key: NavSectionKey) => {
    setMobileOpen(false);
    setActiveSection(key);
  };

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#450c15] font-hn text-cream">
      {/* Layer 0: Full-bleed burgundy backdrop */}
      <div
        aria-hidden="true"
        className="anim-fade-in absolute inset-0 h-full w-full bg-[radial-gradient(circle_at_50%_38%,#5e1320_0%,#450c15_58%,#2b060c_100%)]"
      />

      {/* Layer 10: Marquee name behind portrait cutout */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
        style={{ animationDelay: '500ms' }}
      >
        <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
          <span className="pr-[6vw]">
            {RESUME_DATA.marqueeFirst} &mdash; {RESUME_DATA.marqueeSecond}&nbsp;
          </span>
          <span className="pr-[6vw]" aria-hidden="true">
            {RESUME_DATA.marqueeFirst} &mdash; {RESUME_DATA.marqueeSecond}&nbsp;
          </span>
        </div>
      </div>

      {/* Layer 20: Front portrait cutout over marquee */}
      <img
        src={portrait.src}
        alt="Portrait"
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-top ${
          portrait.ready ? 'anim-rise-in' : 'opacity-0'
        } ${portrait.ready && !portrait.isCutout ? 'mix-blend-lighten' : ''}`}
        style={{ animationDelay: '300ms' }}
      />

      {/* Layer 30: Header */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection(null);
            setMobileOpen(false);
          }}
          className="anim-fade-up font-hn text-lg tracking-wide text-cream transition-opacity duration-300 hover:opacity-60"
          style={{ animationDelay: '800ms' }}
        >
          {RESUME_DATA.brand}
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-start gap-16 sm:flex lg:gap-24">
          <span
            className="anim-fade-up text-sm tabular-nums text-cream"
            style={{ animationDelay: '900ms' }}
          >
            {RESUME_DATA.year}
          </span>

          <nav className="flex flex-col gap-0.5 text-sm" aria-label="Site Index">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.key}
                href={`#${item.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenSection(item.key);
                }}
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1000 + i * 80}ms` }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-0.5 text-sm" aria-label="Find Me">
            {SOCIAL_ITEMS.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1150 + i * 80}ms` }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="anim-fade-up relative z-50 flex h-10 w-10 cursor-pointer items-center justify-center sm:hidden"
          style={{ animationDelay: '900ms' }}
        >
          <span className="relative h-4 w-6">
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                mobileOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-cream transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                mobileOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
              }`}
            />
          </span>
        </button>
      </header>

      {/* Layer 10: Horizontal cream rule above footer */}
      <div
        className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28"
        style={{ animationDelay: '1200ms' }}
      />

      {/* Layer 30 (mobile) / Layer 10 (desktop): Footer */}
      <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
        <div
          className="anim-fade-up"
          style={{ animationDelay: '1400ms' }}
        >
          {RESUME_DATA.footerLeft.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div
          className="anim-fade-up text-right"
          style={{ animationDelay: '1550ms' }}
        >
          {RESUME_DATA.footerRight.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </footer>

      {/* Layer 40 + 50: Mobile drawer */}
      <div className="sm:hidden">
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden={!mobileOpen}
          className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />

        <aside
          aria-hidden={!mobileOpen}
          className={`fixed inset-y-0 right-0 z-40 flex w-[80%] max-w-sm flex-col justify-between bg-[#2b080e] px-8 py-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            mobileOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
          }`}
        >
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className={`absolute right-6 top-6 z-50 cursor-pointer text-cream transition-all duration-300 ${
              mobileOpen
                ? 'rotate-0 opacity-100 delay-300'
                : 'rotate-90 opacity-0'
            }`}
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          <div className="mt-14 space-y-6">
            <p
              className={`text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
                mobileOpen
                  ? 'translate-y-0 opacity-100 delay-[250ms]'
                  : 'translate-y-4 opacity-0'
              }`}
            >
              Site Index
            </p>

            <nav className="flex flex-col gap-3" aria-label="Mobile Site Index">
              {NAV_ITEMS.map((item, i) => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenSection(item.key);
                  }}
                  style={{
                    transitionDelay: mobileOpen ? `${300 + i * 80}ms` : '0ms',
                  }}
                  className={`font-hn text-4xl text-cream transition-all duration-500 ${
                    mobileOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <p
              className={`text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
                mobileOpen
                  ? 'translate-y-0 opacity-100 delay-[500ms]'
                  : 'translate-y-4 opacity-0'
              }`}
            >
              Find Me
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {SOCIAL_ITEMS.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    transitionDelay: mobileOpen ? `${550 + i * 60}ms` : '0ms',
                  }}
                  className={`text-cream transition-all duration-500 hover:opacity-60 ${
                    mobileOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Editorial resume detail drawer (only visible when Story / Jobs / Message is clicked) */}
      <SectionDrawer
        activeSection={activeSection}
        onClose={() => setActiveSection(null)}
        onSelectSection={setActiveSection}
      />
    </section>
  );
}
