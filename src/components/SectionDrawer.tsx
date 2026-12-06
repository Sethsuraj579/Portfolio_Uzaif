import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  NavSectionKey,
  RESUME_DATA,
  RESUME_PDF_URL,
  SOCIAL_ITEMS,
} from '../data/resume';

interface SectionDrawerProps {
  activeSection: NavSectionKey | null;
  onClose: () => void;
  onSelectSection: (section: NavSectionKey) => void;
}

const SECTION_TABS: { key: NavSectionKey; label: string }[] = [
  { key: 'story', label: 'Story' },
  { key: 'jobs', label: 'Jobs' },
  { key: 'message', label: 'Message' },
];

export function SectionDrawer({
  activeSection,
  onClose,
  onSelectSection,
}: SectionDrawerProps) {
  const isOpen = activeSection !== null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={activeSection ? `${activeSection} details` : 'Portfolio details'}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-[#2b080e] text-cream font-hn transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        {/* Top bar inside drawer */}
        <div className="flex items-center justify-between border-b border-cream/15 px-7 py-6 sm:px-10 sm:py-8">
          <nav className="flex items-center gap-6 text-sm" aria-label="Section switcher">
            {SECTION_TABS.map((tab) => {
              const active = activeSection === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectSection(tab.key)}
                  className={`cursor-pointer whitespace-nowrap transition-opacity duration-300 ${
                    active
                      ? 'text-cream underline underline-offset-8'
                      : 'text-cream/45 hover:text-cream/85'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-cream transition-opacity duration-300 hover:opacity-60"
          >
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable editorial content */}
        <div className="flex-1 overflow-y-auto px-7 py-8 sm:px-10 sm:py-10">
          {activeSection === 'story' && (
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Profile
                </p>
                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-cream">
                  {RESUME_DATA.fullName}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-cream/80">
                  {RESUME_DATA.summary}
                </p>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Education
                </p>
                <div className="space-y-6">
                  {RESUME_DATA.education.map((edu) => (
                    <div key={edu.degree} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-normal text-cream">
                          {edu.degree}
                        </h3>
                        <span className="text-xs tabular-nums text-cream/55">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-cream/70">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Technical Skills
                </p>
                <div className="space-y-4">
                  {RESUME_DATA.skills.map((skill) => (
                    <div
                      key={skill.group}
                      className="grid grid-cols-1 gap-1 sm:grid-cols-[180px_1fr] sm:gap-4"
                    >
                      <span className="text-xs text-cream/50">{skill.group}</span>
                      <span className="text-sm text-cream/85">{skill.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Certifications
                </p>
                <div className="space-y-4">
                  {RESUME_DATA.certifications.map((cert) => (
                    <div key={cert.title} className="space-y-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm text-cream">{cert.title}</span>
                        <span className="text-xs text-cream/55">{cert.date}</span>
                      </div>
                      <p className="text-xs text-cream/65">{cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'jobs' && (
            <div className="space-y-10">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Experience
                </p>
                <div className="space-y-8">
                  {RESUME_DATA.experience.map((exp) => (
                    <div key={exp.role} className="space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-xl font-normal text-cream">
                          {exp.role} — {exp.org}
                        </h3>
                        <span className="text-xs tabular-nums text-cream/55">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-2 text-sm leading-relaxed text-cream/75">
                        {exp.points.map((point) => (
                          <li key={point}>— {point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Selected Projects
                </p>
                <div className="space-y-8">
                  {RESUME_DATA.projects.map((project) => (
                    <div key={project.name} className="space-y-2.5">
                      <h3 className="text-lg font-normal text-cream">
                        {project.name}
                      </h3>
                      <p className="text-xs text-cream/55">{project.subtitle}</p>
                      <ul className="space-y-2 text-sm leading-relaxed text-cream/75">
                        {project.points.map((point) => (
                          <li key={point}>— {point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Research &amp; Publications
                </p>
                <p className="text-xs text-cream/60">
                  {RESUME_DATA.research.venue} · {RESUME_DATA.research.status}
                </p>
                <p className="text-base leading-relaxed text-cream">
                  &ldquo;{RESUME_DATA.research.title}&rdquo;
                </p>
              </div>
            </div>
          )}

          {activeSection === 'message' && (
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Get in Touch
                </p>
                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-cream">
                  Open to AI &amp; Software Engineering roles.
                </h2>
                <p className="text-sm leading-relaxed text-cream/75">
                  Based in {RESUME_DATA.contact.location}. Available for internships,
                  research collaborations, and full-stack React &amp; Python builds.
                </p>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Direct Channels
                </p>
                <div className="space-y-4 text-sm">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-cream/50">Email</span>
                    <a
                      href={`mailto:${RESUME_DATA.contact.email}`}
                      className="inline-flex w-fit items-center gap-1.5 text-base text-cream transition-opacity duration-300 hover:opacity-60"
                    >
                      {RESUME_DATA.contact.email}
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </a>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-cream/50">Phone</span>
                    <a
                      href={`tel:${RESUME_DATA.contact.rawPhone}`}
                      className="inline-flex w-fit items-center gap-1.5 text-base tabular-nums text-cream transition-opacity duration-300 hover:opacity-60"
                    >
                      {RESUME_DATA.contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-cream/15" />

              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                  Links &amp; Curriculum Vitae
                </p>
                <div className="flex flex-col gap-3 text-sm">
                  {SOCIAL_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 text-cream transition-opacity duration-300 hover:opacity-60"
                    >
                      {item.label}
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </a>
                  ))}
                  <a
                    href={RESUME_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-fit items-center gap-2 border-b border-cream pb-1 text-cream transition-opacity duration-300 hover:opacity-60"
                  >
                    Open Resume PDF
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
