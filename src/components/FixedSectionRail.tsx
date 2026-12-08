import React, { useEffect, useState } from 'react';
import type { Locale } from '../data/content';

interface FixedSectionRailProps {
  locale: Locale;
}

const SECTIONS = [
  { id: 'top', num: '01', dark: true, pt: 'Início', en: 'Home' },
  { id: 'problema', num: '02', dark: false, pt: 'O Gargalo', en: 'The Problem' },
  { id: 'servicos', num: '03', dark: false, pt: 'Soluções', en: 'Solutions' },
  { id: 'projetos', num: '04', dark: false, pt: 'Projetos', en: 'Cases' },
  { id: 'metodo', num: '05', dark: false, pt: 'Método', en: 'Process' },
  { id: 'sobre', num: '06', dark: true, pt: 'Sobre', en: 'About' },
  { id: 'contato', num: '07', dark: true, pt: 'Contato', en: 'Contact' },
];

/**
 * Minimal fixed vertical section index rail matching every screen (01 -> 07):
 * - Computes exact background polarity directly behind the rail's vertical center
 *   via getBoundingClientRect() so contrast NEVER breaks on dark or light sections.
 * - Red vertical progress bar directly below the active number tracks exact scroll
 *   progress (0% -> 100%) inside that section in real time.
 */
export const FixedSectionRail: React.FC<FixedSectionRailProps> = ({ locale }) => {
  const [activeId, setActiveId] = useState<string>('top');
  const [isDarkBg, setIsDarkBg] = useState<boolean>(true);
  const [sectionProgress, setSectionProgress] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const centerY = window.innerHeight * 0.5;
      let foundId = 'top';
      let foundDark = true;
      let progress = 0;

      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= centerY && rect.bottom >= centerY) {
          foundId = s.id;
          foundDark = s.dark;
          const height = Math.max(rect.height, 1);
          progress = Math.min(Math.max((centerY - rect.top) / height, 0), 1);
          break;
        }
      }

      // If at very bottom of page, pin to last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const last = SECTIONS[SECTIONS.length - 1];
        foundId = last.id;
        foundDark = last.dark;
        progress = 1;
      }

      setActiveId(foundId);
      setIsDarkBg(foundDark);
      setSectionProgress(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <aside
      aria-label={locale === 'pt' ? 'Índice de seções' : 'Section index'}
      className="fixed right-5 sm:right-7 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-2.5 font-mono text-[11px] select-none"
    >
      {SECTIONS.map((s) => {
        const isActive = activeId === s.id;
        return (
          <React.Fragment key={s.id}>
            <a
              href={`#${s.id}`}
              className={`group relative transition-colors duration-150 tabular-nums ${
                isActive
                  ? isDarkBg
                    ? 'text-white font-bold'
                    : 'text-[#09090C] font-bold'
                  : isDarkBg
                  ? 'text-white/45 hover:text-white'
                  : 'text-[#09090C]/40 hover:text-[#09090C]'
              }`}
            >
              {s.num}
              <span
                className={`pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md px-2.5 py-1 font-sans text-[11px] font-medium opacity-0 transition-opacity duration-150 group-hover:opacity-100 ${
                  isDarkBg
                    ? 'bg-[#09090C]/95 text-white border border-white/15'
                    : 'bg-white text-[#09090C] border border-black/10 shadow-sm'
                }`}
              >
                {locale === 'pt' ? s.pt : s.en}
              </span>
            </a>

            {/* Live scroll-tracking vertical red progress line beneath active index */}
            {isActive && (
              <div
                className={`relative h-14 w-[2px] rounded-full overflow-hidden ${
                  isDarkBg ? 'bg-white/20' : 'bg-black/15'
                }`}
              >
                <div
                  className="absolute top-0 left-0 right-0 rounded-full bg-[#E11D2E]"
                  style={{ height: `${Math.max(12, sectionProgress * 100)}%` }}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </aside>
  );
};
